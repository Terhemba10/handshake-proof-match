import { useEffect, useState } from 'react'
import { profiles, type Profile, type ProfileId } from '../data/profiles'
import { toDateString } from '../logic/expiry'
import { matchJob, rankJobs, withTaskProof } from '../logic/matching'
import { projectProof } from '../logic/project'
import type { Demo } from '../state/useDemoState'
import { useMediaQuery } from '../state/useMediaQuery'
import { useRoute } from '../state/useRoute'
import { ApplyDialog } from './ApplyDialog'
import { JobCard } from './JobCard'
import { JobDetail } from './JobDetail'
import { Loading, Message } from './States'
import { TaskDialog } from './TaskDialog'
import { taskFor } from './tasks'

// Hidden preview switches for reviewers: add ?state=error, ?state=empty or ?state=loading.
const preview = new URLSearchParams(window.location.search).get('state')

interface Props {
  demo: Demo
  profile: Profile
  query: string
  onClearQuery: () => void
}

export function ProofMatch({ demo, profile, query, onClearQuery }: Props) {
  const { student, jobs, taskSkill } = profile
  const route = useRoute()
  const [showPermission, setShowPermission] = useState(false)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [retried, setRetried] = useState(false)
  const [dialog, setDialog] = useState<'task' | 'apply' | null>(null)

  // There is no backend. A short delay stands in for the request.
  useEffect(() => {
    if (status !== 'loading' || preview === 'loading') return
    const timer = setTimeout(() => setStatus(preview === 'error' && !retried ? 'error' : 'ready'), 400)
    return () => clearTimeout(timer)
  }, [status, retried])

  const today = toDateString(new Date())
  const proof = [
    ...withTaskProof(student.proof, demo.passes, today),
    ...demo.projects.map(projectProof),
  ]
  const ranked = preview === 'empty' ? [] : rankJobs(jobs, proof, showPermission)
  const needle = query.trim().toLowerCase()
  const visible = ranked.filter(({ job }) =>
    [job.title, job.company, ...job.skills].some((text) => text.toLowerCase().includes(needle)),
  )

  // The open job stays open even if search or the switch hides its card.
  const openJob = jobs.find((job) => job.id === route.jobId)
  const wide = useMediaQuery('(min-width: 1060px)')
  const selected = openJob ? matchJob(openJob, proof) : wide ? visible[0] : undefined
  const fullScreen = status === 'ready' && !wide && selected !== undefined

  useEffect(() => {
    document.body.classList.toggle('has-selection', fullScreen)
    return () => document.body.classList.remove('has-selection')
  }, [fullScreen])

  /** Closes anything that belongs to the job or student being left. */
  const clearView = () => {
    setShowPermission(false)
    setDialog(null)
    onClearQuery()
    route.close()
  }

  if (status === 'loading') return <Loading />
  if (status === 'error') {
    return (
      <Message
        alert
        title="We couldn't load your matches"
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

  return (
    <>
      <div className="prototype-control list-only">
        <label htmlFor="demo-student">Demo student</label>
        <select
          id="demo-student"
          value={profile.id}
          onChange={(e) => {
            clearView()
            demo.switchStudent(e.target.value as ProfileId)
          }}
        >
          {profiles.map((p) => (
            <option key={p.id} value={p.id}>
              {p.student.name} · {p.field}
            </option>
          ))}
        </select>
        <span className="small muted">Prototype control, not part of the product.</span>
      </div>
      <p className="tagline list-only">Show what you can do, wherever you are.</p>
      <div className="toolbar list-only">
        <p className="muted">
          Ranked by what you can prove, for {student.name} in {student.city}, {student.country}.
        </p>
        <button
          type="button"
          className="link-btn"
          onClick={() => {
            demo.reset()
            clearView()
          }}
        >
          Reset demo
        </button>
      </div>
      <div className="toolbar list-only">
        <label className="switch">
          <input
            type="checkbox"
            role="switch"
            checked={showPermission}
            onChange={(e) => setShowPermission(e.target.checked)}
          />
          Also show jobs that need existing work permission
        </label>
        <p className="small muted" role="status">
          {visible.length} {visible.length === 1 ? 'job' : 'jobs'}
        </p>
      </div>

      {visible.length === 0 && !openJob ? (
        <Message
          title="No jobs to show"
          body={needle ? `Nothing matches “${query.trim()}”.` : 'New remote and visa-sponsoring jobs will appear here.'}
          action={needle ? { label: 'Clear search', run: onClearQuery } : undefined}
        />
      ) : (
        <div className="split">
          <ul className="cards list-only">
            {visible.map((match) => (
              <JobCard
                key={match.job.id}
                match={match}
                selected={selected?.job.id === match.job.id}
                applied={demo.appliedJobIds.includes(match.job.id)}
                onOpen={() => route.open(match.job.id)}
              />
            ))}
          </ul>
          {selected && (
            <JobDetail
              key={selected.job.id}
              match={selected}
              profile={profile}
              passes={demo.passes}
              today={today}
              onAddProject={demo.addProject}
              applied={demo.appliedJobIds.includes(selected.job.id)}
              onBack={route.close}
              onStartTask={() => {
                // Pin the job: passing re-ranks the list.
                route.open(selected.job.id)
                setDialog('task')
              }}
              onApply={() => {
                route.open(selected.job.id)
                setDialog('apply')
              }}
            />
          )}
        </div>
      )}

      {dialog === 'task' && (
        <TaskDialog
          task={taskFor(taskSkill)}
          jobs={jobs}
          onPass={(work) => demo.pass(taskSkill, work)}
          onClose={() => setDialog(null)}
        />
      )}
      {dialog === 'apply' && selected && (
        <ApplyDialog
          student={student}
          match={selected}
          savedVisibility={demo.visibleToEmployers}
          onSubmit={(visible) => demo.apply(selected.job.id, visible)}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  )
}
