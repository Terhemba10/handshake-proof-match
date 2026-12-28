import { useEffect, useState } from 'react'
import { listings } from '../data/jobs'
import { progressFor } from '../logic/demoState'
import { toDateString } from '../logic/expiry'
import { matchJob, withTaskProof } from '../logic/matching'
import { projectProof } from '../logic/project'
import type { useDemoState } from '../state/useDemoState'
import { useMediaQuery } from '../state/useMediaQuery'
import type { useRoute } from '../state/useRoute'
import type { Student } from '../types'
import { ApplyDialog } from './ApplyDialog'
import { JobCard } from './JobCard'
import { JobDetail } from './JobDetail'
import { Loading, Message } from './States'
import { TaskPage } from './TaskPage'

// Hidden preview switches for reviewers: add ?state=error, ?state=empty or ?state=loading.
const preview = new URLSearchParams(window.location.search).get('state')

interface Props {
  demo: ReturnType<typeof useDemoState>
  route: ReturnType<typeof useRoute>
  query: string
  onClearQuery: () => void
  onStudent: (student: Student | undefined) => void
}

export function ProofMatch({ demo, route, query, onClearQuery, onStudent }: Props) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [retried, setRetried] = useState(false)
  const [applying, setApplying] = useState(false)

  // There is no backend. A short delay stands in for the request.
  useEffect(() => {
    if (status !== 'loading' || preview === 'loading') return
    const timer = setTimeout(() => setStatus(preview === 'error' && !retried ? 'error' : 'ready'), 400)
    return () => clearTimeout(timer)
  }, [status, retried])

  const today = toDateString(new Date())
  const all = (preview === 'empty' ? [] : listings).map((listing) => {
    const { job, student } = listing
    const progress = progressFor(demo.state, job.id)
    const proof = [
      ...withTaskProof(student.proof, job.taskSkill, progress.submission, today),
      ...progress.projects.map(projectProof),
    ]
    return { listing, progress, match: matchJob(job, proof) }
  })
  const needle = query.trim().toLowerCase()
  const visible = all.filter(({ listing: { job } }) =>
    [job.title, job.company, ...job.skills].some((text) => text.toLowerCase().includes(needle)),
  )

  // The open job stays open even if search hides its card.
  const open = all.find((entry) => entry.listing.job.id === route.jobId)
  const wide = useMediaQuery('(min-width: 1060px)')
  const selected = open ?? (wide ? visible[0] : undefined)
  const onTask = route.task && open !== undefined
  const fullScreen = status === 'ready' && (onTask || (!wide && selected !== undefined))

  useEffect(() => {
    document.body.classList.toggle('has-selection', fullScreen)
    document.body.classList.toggle('on-task', onTask)
    return () => document.body.classList.remove('has-selection', 'on-task')
  }, [fullScreen, onTask])

  const student = selected?.listing.student
  useEffect(() => onStudent(student), [student, onStudent])

  if (status === 'loading') return <Loading />
  if (status === 'error') {
    return (
      <Message
        alert
        title="We couldn't load your jobs"
        body="Your proof and applications are safe. Try again."
        action={{
          label: 'Try again',
          run: () => {
            setRetried(true)
            setStatus('loading')
          },
        }}
      />
    )
  }

  if (onTask) {
    return (
      <TaskPage
        key={open.listing.job.id}
        listing={open.listing}
        submission={open.progress.submission}
        onSave={(submission) => demo.submit(open.listing.job.id, submission)}
        onBack={route.closeTask}
      />
    )
  }

  return (
    <>
      <p className="tagline list-only">Show what you can do, wherever you are.</p>
      <div className="toolbar list-only">
        <p className="small muted" role="status">
          {visible.length} {visible.length === 1 ? 'job' : 'jobs'}
        </p>
        <button
          type="button"
          className="link-btn"
          onClick={() => {
            demo.reset()
            setApplying(false)
            onClearQuery()
            route.home()
          }}
        >
          Reset demo
        </button>
      </div>

      {visible.length === 0 && !open ? (
        <Message
          title="No jobs to show"
          body={needle ? `Nothing matches “${query.trim()}”.` : 'New jobs will appear here.'}
          action={needle ? { label: 'Clear search', run: onClearQuery } : undefined}
        />
      ) : (
        <div className="split">
          <ul className="cards list-only">
            {visible.map(({ listing, match, progress }) => (
              <JobCard
                key={listing.job.id}
                match={match}
                student={listing.student}
                selected={selected?.listing.job.id === listing.job.id}
                applied={progress.applied}
                onOpen={() => route.open(listing.job.id)}
              />
            ))}
          </ul>
          {selected && (
            <JobDetail
              key={selected.listing.job.id}
              match={selected.match}
              listing={selected.listing}
              submission={selected.progress.submission}
              today={today}
              onAddProject={(project) => demo.addProject(selected.listing.job.id, project)}
              applied={selected.progress.applied}
              onBack={route.close}
              onStartTask={() => {
                route.open(selected.listing.job.id)
                route.openTask(selected.listing.job.id)
              }}
              onApply={() => {
                route.open(selected.listing.job.id)
                setApplying(true)
              }}
            />
          )}
        </div>
      )}

      {applying && selected && (
        <ApplyDialog
          student={selected.listing.student}
          match={selected.match}
          savedVisibility={selected.progress.visibleToEmployers}
          onSubmit={(visibleToEmployers) => demo.apply(selected.listing.job.id, visibleToEmployers)}
          onClose={() => setApplying(false)}
        />
      )}
    </>
  )
}
