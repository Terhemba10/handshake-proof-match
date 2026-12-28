import { useEffect, useRef } from 'react'
import { challenge } from '../data/challenge'
import { student } from '../data/student'
import type { JobMatch } from '../logic/matching'
import type { ProofKind } from '../types'
import { ProofBadge } from './ProofBadge'
import { HiringTag } from './Tags'

const kindLabels: Record<ProofKind, string> = {
  github: 'GitHub repo',
  live: 'Live link',
  linkedin: 'LinkedIn experience',
  mission: 'Completed mission',
  certificate: 'Certificate',
  challenge: 'Skill challenge',
}

interface Props {
  match: JobMatch
  applied: boolean
  onBack: () => void
  onChallenge: () => void
  onApply: () => void
}

export function JobDetail({ match, applied, onBack, onChallenge, onApply }: Props) {
  const { job } = match
  const heading = useRef<HTMLHeadingElement>(null)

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
        <h2 id="detail-title" ref={heading} tabIndex={-1}>
          {job.title}
        </h2>
        <p>
          {job.pay} · {job.jobType} · {job.dates}
        </p>
        <p className="muted">{job.about}</p>
      </header>

      <div className="row">
        <button type="button" className="btn" onClick={onApply} disabled={applied}>
          {applied ? 'Applied' : 'Apply'}
        </button>
        {match.topMatch && <span className="tag top">Top match</span>}
      </div>

      <section className="hire" aria-labelledby="hire-title">
        <h3 id="hire-title">Can they hire me from here?</h3>
        <p>
          <HiringTag status={job.hiring} />
        </p>
        <p className="small muted">{job.hiringNote}</p>
        <p className="small muted">
          Proof Match does not change work permission law. You are viewing from {student.country}.
        </p>
      </section>

      <section aria-labelledby="skills-title">
        <h3 id="skills-title" role="status">
          You match {match.matchedCount} of {match.total} skills
        </h3>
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
                <ul className="proof">
                  {result.proof.map((item) => (
                    <li key={item.id}>
                      <div className="proof-head">
                        <p className="small">
                          <span className="muted">{kindLabels[item.kind]}: </span>
                          <strong>{item.title}</strong>
                        </p>
                        <ProofBadge checkedBy={item.checkedBy} />
                      </div>
                      <p className="small muted">{item.detail}</p>
                      {item.address && <p className="small address">{item.address}</p>}
                    </li>
                  ))}
                </ul>
              ) : result.skill === challenge.skill ? (
                <button type="button" className="btn secondary" onClick={onChallenge}>
                  Take the {challenge.questions.length}-question challenge
                </button>
              ) : (
                <p className="small muted">No proof yet. This prototype has no challenge for this skill.</p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
