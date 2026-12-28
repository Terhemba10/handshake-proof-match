import { useEffect, useRef, useState } from 'react'
import { zip } from '../check/zip'
import type { Listing } from '../data/jobs'
import { tasks } from '../data/tasks'
import { expiresOn, formatDate } from '../logic/expiry'
import { packs } from '../packs'
import type { Submission } from '../types'
import { DoneMock } from './DoneMock'
import { SubmissionCard } from './SubmissionCard'
import { SubmitWork } from './SubmitWork'

interface Props {
  listing: Listing
  submission?: Submission
  onSave: (submission: Submission) => void
  onBack: () => void
}

function download(check: keyof typeof packs) {
  const { folder, files } = packs[check]
  const data = zip(
    files.map((f) => ({ name: `${folder}/${f.name}`, text: f.text.replace(/\r\n/g, '\n') })),
  )
  const url = URL.createObjectURL(new Blob([data], { type: 'application/zip' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `${folder}.zip`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function TaskPage({ listing: { job, student }, submission, onSave, onBack }: Props) {
  const task = tasks[job.id]
  const heading = useRef<HTMLHeadingElement>(null)
  const result = useRef<HTMLHeadingElement>(null)
  const [redo, setRedo] = useState(false)
  const [justSaved, setJustSaved] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (!justSaved) return
    result.current?.scrollIntoView()
    result.current?.focus({ preventScroll: true })
  }, [justSaved])

  return (
    <article className="task-page">
      <button type="button" className="link-btn" onClick={onBack}>
        ← Back to the job
      </button>
      <header>
        <p className="muted">
          {job.company} · {job.title}
        </p>
        <h2 ref={heading} tabIndex={-1}>
          Practical task: {job.taskSkill}
        </h2>
        <p className="small muted">
          Student: {student.name} (invented), {student.city}, {student.country}. Nobody supervises this task.
        </p>
      </header>
      {task.needsComputer && (
        <p className="notice phone-only">This task needs a computer. You can read it here, then open this page on a computer.</p>
      )}

      <section>
        <h3>The situation at work</h3>
        <p>{task.situation}</p>
      </section>
      <section>
        <h3>What you have to do</h3>
        <ol>
          {task.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <section>
        <h3>What you need</h3>
        <ul className="bullets">
          {task.needs.map((need) => (
            <li key={need}>{need}</li>
          ))}
        </ul>
      </section>
      <section>
        <h3>How it is checked, and what counts as done</h3>
        <p>{task.checked}</p>
      </section>
      <section>
        <h3>What to submit</h3>
        <p>{task.submit}</p>
        <p className="notice">
          You can use AI, such as Claude Code, ChatGPT, Codex or Gemini. Say how you used it and what you
          checked yourself.
        </p>
      </section>
      <section>
        <h3>What done looks like</h3>
        <DoneMock check={task.check} />
        <p className="small muted">The card employers see:</p>
        <SubmissionCard example submission={{ ...task.example, files: task.uploads, passedOn: '2027-01-01' }} />
      </section>

      <section>
        <h3>Starter pack</h3>
        <p className="small">A zip with START-HERE, every file you need and a sample AI draft that contains a mistake.</p>
        <button type="button" className="btn" onClick={() => download(task.check)}>
          Download starter pack
        </button>
      </section>

      <section>
        <h3>Submit your work</h3>
        {submission && !redo ? (
          <>
            <p className="small muted">You have already submitted. Your result is below.</p>
            <button type="button" className="btn secondary" onClick={() => setRedo(true)}>
              Submit again
            </button>
          </>
        ) : (
          <SubmitWork
            task={task}
            onSave={(next) => {
              onSave(next)
              setRedo(false)
              setJustSaved(true)
            }}
          />
        )}
      </section>

      {submission && !redo && (
        <section>
          <h3 ref={result} tabIndex={-1}>
            What employers will see
          </h3>
          <p className="small muted">
            Sent only when you apply. It counts until {formatDate(expiresOn(submission.passedOn))}.
          </p>
          <SubmissionCard submission={submission} />
          <button type="button" className="btn" onClick={onBack}>
            Back to the job
          </button>
        </section>
      )}
    </article>
  )
}
