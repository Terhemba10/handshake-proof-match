import { useEffect, useRef } from 'react'
import type { Profile } from '../data/profiles'
import { expiresOn, formatDate, isExpired } from '../logic/expiry'
import { jobsNeeding, type JobMatch } from '../logic/matching'
import type { AddedProject, ProofKind, TaskPass } from '../types'
import { ProofBadge } from './ProofBadge'
import { Strengthen } from './Strengthen'
import { TaskWorkDetails } from './TaskWorkDetails'
import { HiringTag } from './Tags'

const kindLabels: Record<ProofKind, string> = {
  github: 'GitHub repo',
  live: 'Live link',
  linkedin: 'LinkedIn experience',
  mission: 'Completed mission',
  certificate: 'Certificate',
  badge: 'Skill badge',
  task: 'Practical task',
  project: 'Project',
}

interface Props {
  match: JobMatch
  profile: Profile
  passes: TaskPass[]
  today: string
  onAddProject: (project: AddedProject) => void
  applied: boolean
  onBack: () => void
  onStartTask: () => void
  onApply: () => void
}

export function JobDetail({ match, profile, passes, today, onAddProject, applied, onBack, onStartTask, onApply }: Props) {
  const { job } = match
  const { student, jobs, taskSkill } = profile
  const heading = useRef<HTMLHeadingElement>(null)
  const gapHeading = useRef<HTMLHeadingElement>(null)
  const gaps = match.skills.filter((s) => !s.matched)
  const reach = jobsNeeding(jobs, taskSkill).length
  const lapsed = passes.find((p) => p.skill === taskSkill && isExpired(p.passedOn, today))

  useEffect(() => {
    // One-column layout: the detail replaces the list, so move to its top.
    if (window.matchMedia('(max-width: 1059px)').matches) {
      window.scrollTo(0, 0)
      heading.current?.focus()
    }
  }, [job.id])

  return (
    <article className="detail" aria-labelledby="detail-title">
      <button type="button" className="link-btn back" onClick={onBack}>
        ← Back to jobs
      </button>

      <header>
        <p className="muted">
          {job.company} · {job.location}
        </p>
        <div className="title-row">
          <h2 id="detail-title" ref={heading} tabIndex={-1}>
            {job.title}
          </h2>
          <button type="button" className="btn" onClick={onApply} disabled={applied}>
            {applied ? 'Applied' : 'Apply'}
          </button>
        </div>
        <p className="small">
          {job.pay} · {job.jobType} · {job.dates}
        </p>
      </header>

      <section className="hire" aria-labelledby="hire-title">
        <h3 id="hire-title">Can they hire me from here?</h3>
        <p>
          <HiringTag status={job.hiring} />
        </p>
        <p className="small">{job.hiringNote}</p>
        {job.licence && (
          <p className="small licence">
            <strong>Licence needed:</strong> {job.licence} A practical task here does not replace it.
          </p>
        )}
        <p className="small muted">
          You are in {student.city}, {student.country}. Proof Match does not change work permission law.
        </p>
      </section>

      <section aria-labelledby="proof-title">
        <div className="section-head">
          <h3 id="proof-title">My proof for each skill</h3>
          {match.topMatch && <span className="tag top">Top match</span>}
        </div>
        <div className="section-head">
          <p className="score" role="status">
            You match {match.matchedCount} of {match.total} skills
          </p>
          {gaps.length > 0 && (
            <button
              type="button"
              className="link-btn"
              onClick={() => {
                gapHeading.current?.scrollIntoView()
                gapHeading.current?.focus({ preventScroll: true })
              }}
            >
              See your {gaps.length === 1 ? 'gap' : `${gaps.length} gaps`}
            </button>
          )}
        </div>
        <ul>
          {match.skills.map((result) => (
            <li key={result.skill} className="skill">
              <div className="skill-head">
                <h4>{result.skill}</h4>
                <span className={result.matched ? 'state yes' : 'state no'}>
                  {result.matched ? 'Matched' : 'Missing'}
                </span>
              </div>
              {result.matched ? (
                <>
                  <ul className="proof">
                    {result.proof.map((item) => (
                      <li key={item.id}>
                        <div className="proof-head">
                          <p className="small">
                            <span className="muted">{kindLabels[item.kind]}: </span>
                            <strong>{item.title}</strong>
                          </p>
                          <ProofBadge verifiedBy={item.verifiedBy} />
                        </div>
                        <p className="small muted">{item.detail}</p>
                        {item.address && <p className="small address">{item.address}</p>}
                        {item.work && <TaskWorkDetails work={item.work} />}
                      </li>
                    ))}
                  </ul>
                  <Strengthen skill={result.skill} onSave={onAddProject} />
                </>
              ) : (
                <p className="small muted">No proof yet.</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="gap-title">
        <h3 id="gap-title" ref={gapHeading} tabIndex={-1}>
          My gap and how to close it
        </h3>
        {gaps.length === 0 && <p className="muted">No gap. You have proof for every skill.</p>}
        {gaps.map(({ skill }) => (
          <div key={skill} className="gap">
            <h4>{skill}</h4>
            {skill === taskSkill ? (
              <>
                {lapsed && (
                  <p className="small error">
                    You passed this on {formatDate(lapsed.passedOn)}. It expired on{' '}
                    {formatDate(expiresOn(lapsed.passedOn))}.
                  </p>
                )}
                <p className="small">
                  Pass a practical task of about 10 minutes. It then counts for {reach} jobs that ask
                  for {skill}, for 12 months. It is not supervised.
                </p>
                <button type="button" className="btn secondary" onClick={onStartTask}>
                  Start the practical task
                </button>
              </>
            ) : (
              <p className="small">
                Add a project, experience or certificate that shows {skill}. This prototype has no
                practical task for it.
              </p>
            )}
          </div>
        ))}
      </section>

      <section aria-labelledby="about-title">
        <h3 id="about-title">About the job</h3>
        <p>{job.about}</p>
      </section>
    </article>
  )
}
