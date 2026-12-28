import type { VerifiedBy } from '../types'

/** Says how an item was verified, without claiming more than that. */
export function proofLabel(verifiedBy: VerifiedBy) {
  if (verifiedBy === 'account') {
    return {
      label: 'Account connected',
      tooltip: 'It comes from a connected account. This shows the work is yours, not how good you are.',
    }
  }
  if (verifiedBy === 'task') {
    return {
      label: 'Practical task passed',
      tooltip: 'You passed a practical task for this skill. It was not supervised.',
    }
  }
  if (verifiedBy === 'badge') {
    return { label: 'Handshake badge', tooltip: 'A skill badge. The badges in this prototype are made up.' }
  }
  return { label: 'Self-added', tooltip: 'You added this yourself. Nobody has verified it.' }
}
