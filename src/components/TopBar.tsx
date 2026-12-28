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
        {student?.initials ?? (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6z" />
          </svg>
        )}
      </span>
    </header>
  )
}
