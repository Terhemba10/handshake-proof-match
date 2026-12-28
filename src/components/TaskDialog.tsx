import { useEffect, useRef, useState, type FormEvent } from 'react'
import { expiresOn, formatDate, toDateString } from '../logic/expiry'
import { jobsNeeding } from '../logic/matching'
import type { Job, TaskWork } from '../types'
import { Modal } from './Modal'
import type { TaskDefinition } from './tasks/types'
import { proofLabel } from '../logic/proofLabel'
import { ProofBadge } from './ProofBadge'

interface Props {
  task: TaskDefinition<any>
  jobs: Job[]
  onPass: (work: TaskWork) => void
  onClose: () => void
}

type Stage = 'intro' | 'work' | 'failed' | 'note' | 'saved'
const NOTE_QUESTION = 'Did you use AI? What did you check or change yourself?'

/** Intro, work, result, retry and note: the same steps for every practical task. */
export function TaskDialog({ task, jobs, onPass, onClose }: Props) {
  const [stage, setStage] = useState<Stage>('intro')
  const [answers, setAnswers] = useState(task.initial)
  const [result, setResult] = useState<ReturnType<typeof task.grade> | null>(null)
  const [problem, setProblem] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const body = useRef<HTMLDivElement>(null)
  const needing = jobsNeeding(jobs, task.skill)
  const needPermission = needing.filter((job) => job.hiring === 'permission').length

  // Each new step starts at the top, with focus there for keyboard and screen reader users.
  useEffect(() => {
    if (stage === 'intro') return
    body.current?.scrollTo(0, 0)
    body.current?.focus()
  }, [stage])

  const go = (next: Stage) => {
    setProblem(null)
    setStage(next)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (stage === 'work') {
      const missing = task.incomplete(answers)
      if (missing) return setProblem(missing)
      const graded = task.grade(answers)
      setResult(graded)
      go(graded.passed ? 'note' : 'failed')
    } else if (stage === 'note') {
      if (!note.trim()) return setProblem('Write a short note to save your pass.')
      onPass({ answers: result!.record, note: note.trim() })
      go('saved')
    }
  }

  return (
    <Modal title={`${task.skill} practical task`} onClose={onClose}>
      <form className="task-form" noValidate onSubmit={submit}>
        <div className="dialog-body" ref={body} tabIndex={-1}>
          {stage === 'intro' && (
            <>
              <p className="muted">About 10 minutes. Nobody supervises it, and employers are told that.</p>
              {task.intro}
              <p>
                <strong>To pass:</strong> {task.passRule}
              </p>
              {task.caution && <p className="rule">{task.caution}</p>}
              <p className="small muted">If you close before saving, your answers are not kept.</p>
            </>
          )}
          {stage === 'work' && <task.Work answers={answers} onChange={setAnswers} />}
          {stage === 'failed' && (
            <>
              <h3>Not yet</h3>
              <ul className="feedback">
                {result!.feedback.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="muted">
                Nothing was added to your profile, and employers do not see this attempt. Your answers are
                still there.
              </p>
            </>
          )}
          {stage === 'note' && (
            <>
              <h3>You passed. One more step to save it.</h3>
              <label className="field">
                <span>{NOTE_QUESTION}</span>
                <textarea rows={4} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />
              </label>
              <p className="small muted">
                Employers see this note and your answers with your application. Closing now does not save
                the pass.
              </p>
            </>
          )}
          {stage === 'saved' && (
            <>
              <h3>Passed. Counts for {needing.length} jobs</h3>
              {needPermission > 0 && (
                <p>
                  {needing.length - needPermission} of them are remote or visa-sponsoring, and{' '}
                  {needPermission} {needPermission === 1 ? 'needs' : 'need'} existing work permission.
                </p>
              )}
              <p className="muted">
                Your matches are updated. This pass counts until{' '}
                {formatDate(expiresOn(toDateString(new Date())))}. The task was not supervised.
              </p>
              <section className="preview" aria-labelledby="preview-title">
                <h3 id="preview-title">What employers will see</h3>
                <p className="small muted">Sent only when you apply to a job that asks for this skill.</p>
                <div className="preview-head">
                  <strong>{task.skill} practical task</strong>
                  <ProofBadge verifiedBy="task" />
                </div>
                <p className="small muted">{proofLabel('task').tooltip}</p>
                <h4>Your work</h4>
                <ul className="feedback">
                  {result!.record.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
                <h4>Your note</h4>
                <p className="quote">{note.trim()}</p>
              </section>
            </>
          )}
          {problem && (
            <p className="error" role="alert">
              {problem}
            </p>
          )}
        </div>
        {/* Keyed so a button is never reused with a different job on the next step. */}
        <div className="dialog-foot" key={stage}>
          {stage === 'saved' ? (
            <button type="button" className="btn" onClick={onClose}>
              See my match
            </button>
          ) : (
            <button type="button" className="btn secondary" onClick={onClose}>
              {stage === 'failed' ? 'Close' : 'Cancel'}
            </button>
          )}
          {stage === 'intro' && (
            <button type="button" className="btn" onClick={() => go('work')}>
              Start task
            </button>
          )}
          {stage === 'work' && (
            <button type="submit" className="btn">
              Submit
            </button>
          )}
          {stage === 'failed' && (
            <button type="button" className="btn" onClick={() => go('work')}>
              Try again
            </button>
          )}
          {stage === 'note' && (
            <button type="submit" className="btn">
              Save proof
            </button>
          )}
        </div>
      </form>
    </Modal>
  )
}
