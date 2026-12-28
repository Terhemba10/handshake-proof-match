import { useId, useState } from 'react'
import { proofLabel } from '../logic/proofLabel'
import type { VerifiedBy } from '../types'

export function ProofBadge({ verifiedBy }: { verifiedBy: VerifiedBy }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const { label, tooltip } = proofLabel(verifiedBy)

  return (
    <span
      className="badge-wrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={verifiedBy ? 'badge verified' : 'badge'}
        aria-describedby={id}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      >
        {label}
      </button>
      <span id={id} role="tooltip" className="tooltip" hidden={!open}>
        {tooltip}
      </span>
    </span>
  )
}
