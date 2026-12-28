import { describe, expect, it } from 'vitest'
import { proofLabel } from './proofLabel'
import { challengeProof } from './matching'

describe('proofLabel', () => {
  it('names how each item was verified', () => {
    expect(proofLabel('account').label).toBe('Account connected')
    expect(proofLabel('challenge').label).toBe('Challenge passed')
    expect(proofLabel(null).label).toBe('Self-added')
  })

  it('does not claim a connected account shows skill level', () => {
    expect(proofLabel('account').tooltip).toContain('not how good it is')
  })

  it('labels a passed challenge as such', () => {
    expect(proofLabel(challengeProof('SQL').checkedBy).label).toBe('Challenge passed')
  })
})
