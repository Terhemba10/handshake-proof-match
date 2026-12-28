import { useId, useState } from 'react'
import { proofLabel } from '../logic/proofLabel'
import type { CheckedBy } from '../types'

export function ProofBadge({ checkedBy }: { checkedBy: CheckedBy }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const { label, tooltip } = proofLabel(checkedBy)

  return (
    <span
      className="badge-wrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={checkedBy ? 'badge checked' : 'badge'}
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
