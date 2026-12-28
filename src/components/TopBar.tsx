import type { Student } from '../types'

interface Props {
  /** The student of the job on screen, if one is. */
  student?: Student
  query: string
  onQuery: (q: string) => void
}

export function TopBar({ student, query, onQuery }: Props) {
  return (
    <header className="topbar">
      <span className="mark" aria-hidden="true">h</span>
      <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="sr-only" htmlFor="job-search">Search jobs</label>
        <input
          id="job-search"
          type="search"
          placeholder="Search jobs"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
        />
      </form>
      <span className="avatar" role="img" aria-label={student ? `Profile: ${student.name}` : 'Profile'}>
        {student?.initials}
      </span>
    </header>
  )
}
