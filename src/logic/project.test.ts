import { describe, expect, it } from 'vitest'
import { jobs } from '../data/jobs'
import { student } from '../data/student'
import { emptyProgress, recordProject } from './demoState'
import { jobsNeeding, matchJob } from './matching'
import { projectProof, validateProject } from './project'

const project = { skill: 'React', title: 'Seat planner', link: 'https://seat-planner.example' }

describe('validateProject', () => {
  it('needs both fields', () => {
    expect(Object.keys(validateProject(' ', ''))).toEqual(['title', 'link'])
    expect(validateProject(project.title, project.link)).toEqual({})
  })

  it('rejects links that are not web addresses', () => {
    for (const link of ['seat planner', 'example.com', 'https://nodot', 'javascript:alert(1)', 'ftp://a.example']) {
      expect(validateProject('T', link).link, link).toBeDefined()
    }
  })
})

describe('an added project', () => {
  const proof = [...student.proof, projectProof(project)]

  it('shows on every job that needs the skill', () => {
    const needing = jobsNeeding(jobs, 'React')
    expect(needing.length).toBeGreaterThan(1)
    for (const job of needing) {
      const react = matchJob(job, proof).skills.find((s) => s.skill === 'React')!
      expect(react.proof.map((p) => p.title)).toContain('Seat planner')
    }
  })

  it('never counts as verified or towards Top match', () => {
    const job = { ...jobs[0], skills: ['A', 'B', 'C'] }
    const added = job.skills.map((skill) => projectProof({ ...project, skill }))
    const m = matchJob(job, added)
    expect(m.matchedCount).toBe(3)
    expect(m.verifiedProofCount).toBe(0)
    expect(m.topMatch).toBe(false)
  })

  it('does not change any job score or badge', () => {
    for (const job of jobs) {
      const before = matchJob(job, student.proof)
      const after = matchJob(job, proof)
      expect([after.verifiedProofCount, after.topMatch]).toEqual([before.verifiedProofCount, before.topMatch])
    }
  })

  it('is not saved twice for the same skill and link', () => {
    const state = recordProject(recordProject(emptyProgress, project), { ...project, title: 'New name' })
    expect(state.projects).toEqual([{ ...project, title: 'New name' }])
  })
})
