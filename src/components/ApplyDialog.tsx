import { useEffect, useRef, useState } from 'react'
import type { JobMatch } from '../logic/matching'
import { proofLabel } from '../logic/proofLabel'
import type { Student } from '../types'
import { Modal } from './Modal'
import { SubmissionCard } from './SubmissionCard'

interface Props {
  student: Student
  match: JobMatch
  savedVisibility: boolean
  onSubmit: (visibleToEmployers: boolean) => void
  onClose: () => void
}

export function ApplyDialog({ student, match, savedVisibility, onSubmit, onClose }: Props) {
  const { job } = match
  const [visible, setVisible] = useState(savedVisibility)
  const [sent, setSent] = useState(false)
  const confirmation = useRef<HTMLDivElement>(null)
  // One proof item can support several skills: list it once.
  const items = [...new Map(match.skills.flatMap((s) => s.proof).map((p) => [p.id, p])).values()]
  const missing = match.skills.filter((s) => !s.matched).map((s) => s.skill)

  useEffect(() => {
    if (sent) confirmation.current?.focus()
  }, [sent])

  if (sent) {
    return (
      <Modal title="Application sent" onClose={onClose}>
        <div className="dialog-body" ref={confirmation} tabIndex={-1}>
          <p>
            {job.company} has your application for {job.title}, with {items.length} proof{' '}
            {items.length === 1 ? 'item' : 'items'}.
          </p>
          <p className="muted">
            {visible
              ? 'Other employers can also find your proof on your profile.'
              : 'Only this employer can see the proof you sent.'}
          </p>
          <p className="small muted">This is a prototype. Nothing was actually sent.</p>
        </div>
        <div className="dialog-foot">
          <button type="button" className="btn" onClick={onClose}>
            Done
          </button>
        </div>
      </Modal>
    )
  }

  return (
    <Modal title={`Apply to ${job.company}`} onClose={onClose}>
      <div className="dialog-body">
        <p>
          <strong>{job.title}</strong>
          <br />
          <span className="muted">
            From {student.name}, {student.city}, {student.country}
          </span>
        </p>
        <section aria-labelledby="sending-title">
          <h3 id="sending-title">Proof {job.company} will receive</h3>
          {items.length === 0 ? (
            <p className="muted">You have no proof for this job’s skills yet. You can still apply.</p>
          ) : (
            <ul className="proof">
              {items.map((item) => (
                <li key={item.id} className="proof-head">
                  {item.submission ? (
                    <div className="full">
                      <SubmissionCard submission={item.submission} />
                    </div>
                  ) : (
                    <>
                      <span className="small">
                        <strong>{item.title}</strong>
                        <br />
                        <span className="muted">{item.skills.filter((s) => job.skills.includes(s)).join(', ')}</span>
                      </span>
                      <span className="small muted">{proofLabel(item.verifiedBy).label}</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
          {missing.length > 0 && <p className="small muted">No proof for: {missing.join(', ')}.</p>}
        </section>
        {job.hiring === 'permission' && (
          <p className="error">{job.hiringNote}</p>
        )}
        <div>
          <label className="switch">
            <input
              type="checkbox"
              role="switch"
              checked={visible}
              onChange={(e) => setVisible(e.target.checked)}
              aria-describedby="visible-help"
            />
            Visible to employers
          </label>
          <p id="visible-help" className="small muted">
            Lets other employers find your proof. {job.company} receives the list above either way.
          </p>
        </div>
      </div>
      <div className="dialog-foot">
        <button type="button" className="btn secondary" onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => {
            onSubmit(visible)
            setSent(true)
          }}
        >
          Submit application
        </button>
      </div>
    </Modal>
  )
}
