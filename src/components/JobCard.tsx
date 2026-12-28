import type { JobMatch } from '../logic/matching'
import { HiringTag } from './Tags'

interface Props {
  match: JobMatch
  selected: boolean
  applied: boolean
  onOpen: () => void
}

export function JobCard({ match, selected, applied, onOpen }: Props) {
  const { job, matchedCount, total } = match
  return (
    <li className={selected ? 'card selected' : 'card'}>
      <p className="small muted">{job.company}</p>
      <h3>
        <button
          type="button"
          className="card-title"
          aria-current={selected ? 'true' : undefined}
          onClick={onOpen}
        >
          {job.title}
        </button>
      </h3>
      <p className="small">
        {job.pay} · {job.jobType}
      </p>
      <p className="small muted">
        {job.dates} · Posted {formatPosted(job.posted)}
      </p>
      <div className="row">
        <HiringTag status={job.hiring} />
        {match.topMatch && <span className="tag top">Top match</span>}
        {applied && <span className="tag applied">Applied</span>}
      </div>
      <p className="score">
        You match {matchedCount} of {total} skills
      </p>
      <div className="meter" aria-hidden="true">
        <span style={{ width: `${match.share * 100}%` }} />
      </div>
    </li>
  )
}

function formatPosted(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
