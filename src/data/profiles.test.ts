import { describe, expect, it } from 'vitest'
import { jobsNeeding, matchJob, rankJobs, withTaskProof } from '../logic/matching'
import { profiles } from './profiles'

const today = '2026-12-28'

describe.each(profiles)('$field demo student', ({ student, jobs, taskSkill, id }) => {
  const pass = { skill: taskSkill, passedOn: today, answers: ['a'], note: 'n' }
  const after = withTaskProof(student.proof, [pass], today)

  it('has at least 4 jobs, and at least 3 share the task skill', () => {
    expect(jobs.length).toBeGreaterThanOrEqual(4)
    expect(jobsNeeding(jobs, taskSkill).length).toBeGreaterThanOrEqual(3)
  })

  it('cannot match the task skill before passing', () => {
    expect(jobsNeeding(jobs, taskSkill).every((j) => !matchJob(j, student.proof).skills.find((s) => s.skill === taskSkill)!.matched)).toBe(true)
  })

  it('gets a new Top match in first place after passing', () => {
    const [first] = rankJobs(jobs, after, false)
    expect(first.topMatch).toBe(true)
    expect(first.skills.some((s) => s.skill === taskSkill)).toBe(true)
  })

  it('states a licence on every nursing job', () => {
    if (id === 'nursing') expect(jobs.every((j) => j.licence)).toBe(true)
  })
})

it('uses a different job id for every job', () => {
  const ids = profiles.flatMap((p) => p.jobs.map((j) => j.id))
  expect(new Set(ids).size).toBe(ids.length)
})
