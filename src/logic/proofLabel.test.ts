import { describe, expect, it } from 'vitest'
import { proofLabel } from './proofLabel'
import { taskProof } from './matching'

describe('proofLabel', () => {
  it('names how each item was verified', () => {
    expect(proofLabel('account').label).toBe('Account connected')
    expect(proofLabel('task').label).toBe('Practical task passed')
    expect(proofLabel('badge').label).toBe('Handshake badge')
    expect(proofLabel(null).label).toBe('Self-added')
  })

  it('does not claim a connected account shows skill level', () => {
    expect(proofLabel('account').tooltip).toContain('not how good you are')
  })

  it('says a passed task was not supervised', () => {
    const proof = taskProof('SQL', {
      projectName: 'P', description: 'd', link: '', files: ['a.js'], passedOn: '2026-12-28',
    })
    expect(proofLabel(proof.verifiedBy).label).toBe('Practical task passed')
    expect(proofLabel(proof.verifiedBy).tooltip).toContain('not supervised')
  })
})
