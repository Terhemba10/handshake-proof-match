import type { CheckedBy } from '../types'

/** Says how an item was verified, without claiming more than that. */
export function proofLabel(checkedBy: CheckedBy) {
  if (checkedBy === 'account') {
    return {
      label: 'Account connected',
      tooltip: 'It comes from a connected account. This shows the work is yours, not how good it is.',
    }
  }
  if (checkedBy === 'challenge') {
    return {
      label: 'Challenge passed',
      tooltip: 'You passed a short multiple-choice challenge for this skill.',
    }
  }
  return { label: 'Self-added', tooltip: 'You added this yourself. Nobody has verified it.' }
}
