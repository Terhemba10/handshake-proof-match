import { describe, expect, it } from 'vitest'
import { challenge } from '../data/challenge'
import { jobs } from '../data/jobs'
import { student } from '../data/student'
import type { Job, Proof } from '../types'
import { gradeChallenge, jobsNeeding, matchJob, rankJobs, withChallengeProof } from './matching'

const job = (over: Partial<Job> = {}): Job => ({
  id: 'j', company: 'C', title: 'T', pay: '', jobType: '', dates: '', posted: '2026-12-01',
  location: '', hiring: 'anywhere', hiringNote: '', about: '', skills: ['A', 'B', 'C'], ...over,
})
const proof = (id: string, skills: string[], verified = false): Proof => ({
  id, kind: 'github', title: id, detail: '', skills, verifiedBy: verified ? 'account' : null,
})

describe('matchJob', () => {
  it('matches a skill with at least one proof item', () => {
    const m = matchJob(job(), [proof('p', ['A'])])
    expect(m.skills.map((s) => s.matched)).toEqual([true, false, false])
    expect(m.matchedCount).toBe(1)
  })

  it('counts each verified proof item once, and only if it supports the job', () => {
    const m = matchJob(job(), [proof('p', ['A', 'B'], true), proof('q', ['Z'], true)])
    expect(m.verifiedProofCount).toBe(1)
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
  const today = '2026-12-28'
  const lumenfold = jobs.find((j) => j.id === 'lumenfold-frontend')!

  it('starts the top software job at 5 of 6 without a badge', () => {
    const m = matchJob(lumenfold, student.proof)
    expect([m.matchedCount, m.total, m.topMatch]).toEqual([5, 6, false])
  })

  it('moves it to 6 of 6, Top match and first place after the challenge', () => {
    const after = withChallengeProof(student.proof, [{ skill: challenge.skill, passedOn: today }], today)
    const [first] = rankJobs(jobs, after, false)
    expect(first.job.id).toBe(lumenfold.id)
    expect([first.matchedCount, first.topMatch]).toEqual([6, true])
  })

  it('has at least 8 jobs and all three hiring labels', () => {
    expect(jobs.length).toBeGreaterThanOrEqual(8)
    expect(new Set(jobs.map((j) => j.hiring)).size).toBe(3)
  })
})

describe('reusing a passed challenge', () => {
  const passes = [{ skill: challenge.skill, passedOn: '2026-12-28' }]
  const needing = jobsNeeding(jobs, challenge.skill)
  const score = (id: string, today: string, list = passes) =>
    matchJob(jobs.find((j) => j.id === id)!, withChallengeProof(student.proof, list, today)).matchedCount

  it('raises the match on every job that needs the skill', () => {
    expect(needing.length).toBeGreaterThanOrEqual(3)
    for (const job of needing) {
      expect(score(job.id, '2026-12-28')).toBe(score(job.id, '2026-12-28', []) + 1)
    }
  })

  it('counts the jobs from the data', () => {
    expect(needing.map((j) => j.id).sort()).toEqual(
      ['harborfinch-web', 'lumenfold-frontend', 'orrery-swe', 'pallas-data'],
    )
    expect(jobsNeeding(jobs, 'No such skill')).toEqual([])
  })

  it('stops counting after 12 months, and ranking follows', () => {
    expect(score('lumenfold-frontend', '2027-12-27')).toBe(6)
    expect(score('lumenfold-frontend', '2027-12-28')).toBe(5)
    const later = withChallengeProof(student.proof, passes, '2027-12-28')
    expect(rankJobs(jobs, later, false)[0].job.id).not.toBe('lumenfold-frontend')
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
