import { describe, expect, it } from 'vitest'
import { listings } from '../data/jobs'
import { tasks } from '../data/tasks'
import { matchJob, withTaskProof } from './matching'

const submission = {
  projectName: 'P', description: 'A description that is long enough to pass.', link: '',
  files: ['a.js'], passedOn: '2026-12-28',
}

describe('the three jobs', () => {
  it('are the three in the brief, each with its own student and a task', () => {
    expect(listings.map((l) => l.job.title)).toEqual([
      'Junior Frontend Engineer', 'Junior Application Security Analyst', 'Staff Nurse',
    ])
    expect(new Set(listings.map((l) => l.student.name)).size).toBe(3)
    for (const { job } of listings) {
      expect(tasks[job.id]).toBeDefined()
      expect(job.skills).toContain(job.taskSkill)
    }
  })

  it('shows the licence on the nursing job', () => {
    expect(listings[2].job.licence).toContain('NMBI')
  })

  it.each(listings)('$job.title: the task closes the one gap, then expires', ({ job, student }) => {
    const count = (today: string, passed = true) =>
      matchJob(job, withTaskProof(student.proof, job.taskSkill, passed ? submission : undefined, today)).matchedCount
    expect(count('2026-12-28', false)).toBe(job.skills.length - 1)
    expect(count('2027-12-27')).toBe(job.skills.length)
    expect(count('2027-12-28')).toBe(job.skills.length - 1)
  })

  it('does not let location change the match', () => {
    const [{ job, student }] = listings
    const a = matchJob(job, student.proof)
    const b = matchJob({ ...job, hiring: 'permission', location: 'Elsewhere' }, student.proof)
    expect(b.skills).toEqual(a.skills)
  })
})
