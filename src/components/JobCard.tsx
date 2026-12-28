import type { JobMatch } from '../logic/matching'
import type { Student } from '../types'
import { HiringTag } from './Tags'

interface Props {
  match: JobMatch
  student: Student
  selected: boolean
  applied: boolean
  onOpen: () => void
}

export function JobCard({ match, student, selected, applied, onOpen }: Props) {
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
      <div className="row">
        <HiringTag status={job.hiring} />
        {applied && <span className="tag applied">Applied</span>}
      </div>
      <p className="score">
        You match {matchedCount} of {total} skills
      </p>
      <div className="meter" aria-hidden="true">
        <span style={{ width: `${(matchedCount / total) * 100}%` }} />
      </div>
      <p className="small">
        {job.pay} · {job.jobType}
      </p>
      <p className="small muted">{job.dates}</p>
      <p className="small muted">
        Student: {student.name} (invented), {student.city}, {student.country}
      </p>
    </li>
  )
}
