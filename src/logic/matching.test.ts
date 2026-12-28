import { describe, expect, it } from 'vitest'
import { challenge } from '../data/challenge'
import { jobs } from '../data/jobs'
import { student } from '../data/student'
import type { Job, Proof } from '../types'
import { gradeChallenge, matchJob, rankJobs, withChallengeProof } from './matching'

const job = (over: Partial<Job> = {}): Job => ({
  id: 'j', company: 'C', title: 'T', pay: '', jobType: '', dates: '', posted: '2026-12-01',
  location: '', hiring: 'anywhere', hiringNote: '', about: '', skills: ['A', 'B', 'C'], ...over,
})
const proof = (id: string, skills: string[], checked = false): Proof => ({
  id, kind: 'github', title: id, detail: '', skills, checkedBy: checked ? 'account' : null,
})

describe('matchJob', () => {
  it('matches a skill with at least one proof item', () => {
    const m = matchJob(job(), [proof('p', ['A'])])
    expect(m.skills.map((s) => s.matched)).toEqual([true, false, false])
    expect(m.matchedCount).toBe(1)
  })

  it('counts each verified proof item once, and only if it supports the job', () => {
    const m = matchJob(job(), [proof('p', ['A', 'B'], true), proof('q', ['Z'], true)])
    expect(m.checkedProofCount).toBe(1)
  })

  it('needs every skill and 3 verified skills for Top match', () => {
    expect(matchJob(job(), [proof('p', ['A', 'B', 'C'], true)]).topMatch).toBe(true)
    expect(matchJob(job(), [proof('p', ['A', 'B'], true), proof('q', ['C'])]).topMatch).toBe(false)
    const four = job({ skills: ['A', 'B', 'C', 'D'] })
    expect(matchJob(four, [proof('p', ['A', 'B', 'C'], true)]).topMatch).toBe(false)
  })
})

describe('rankJobs', () => {
  it('orders by share, then verified items, then newest', () => {
    const list = [
      job({ id: 'half', skills: ['A', 'Z'] }),
      job({ id: 'old', skills: ['B'], posted: '2026-11-01' }),
      job({ id: 'new', skills: ['B'], posted: '2026-12-09' }),
      job({ id: 'checked', skills: ['A'] }),
    ]
    const ranked = rankJobs(list, [proof('p', ['A'], true), proof('q', ['B'])], false)
    expect(ranked.map((m) => m.job.id)).toEqual(['checked', 'new', 'old', 'half'])
  })

  it('uses location only to hide jobs, never to score them', () => {
    const near = job({ id: 'a', hiring: 'anywhere' })
    const far = job({ id: 'b', hiring: 'permission' })
    expect(rankJobs([near, far], [], false).map((m) => m.job.id)).toEqual(['a'])
    const [x, y] = rankJobs([near, far], [proof('p', ['A'])], true)
    expect(x.share).toBe(y.share)
  })
})

describe('demo data', () => {
  const lumenfold = jobs.find((j) => j.id === 'lumenfold-frontend')!

  it('starts the top software job at 5 of 6 without a badge', () => {
    const m = matchJob(lumenfold, student.proof)
    expect([m.matchedCount, m.total, m.topMatch]).toEqual([5, 6, false])
  })

  it('moves it to 6 of 6, Top match and first place after the challenge', () => {
    const after = withChallengeProof(student.proof, [challenge.skill])
    const [first] = rankJobs(jobs, after, false)
    expect(first.job.id).toBe(lumenfold.id)
    expect([first.matchedCount, first.topMatch]).toEqual([6, true])
  })

  it('has at least 8 jobs and all three hiring labels', () => {
    expect(jobs.length).toBeGreaterThanOrEqual(8)
    expect(new Set(jobs.map((j) => j.hiring)).size).toBe(3)
  })
})

describe('gradeChallenge', () => {
  const right = Object.fromEntries(challenge.questions.map((q) => [q.id, q.answer]))

  it('passes at the pass mark and fails below it', () => {
    expect(gradeChallenge(challenge, { ...right, q1: 0 }).passed).toBe(true)
    expect(gradeChallenge(challenge, { ...right, q1: 0, q2: 0 }).passed).toBe(false)
    expect(gradeChallenge(challenge, {}).correct).toBe(0)
  })
})
