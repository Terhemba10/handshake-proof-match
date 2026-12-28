import { describe, expect, it } from 'vitest'
import { listings } from '../data/jobs'
import { student } from '../data/student'
import { emptyProgress, recordProject } from './demoState'
import { matchJob } from './matching'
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

  it('shows under the skill it was added to, and is never verified', () => {
    const react = matchJob(listings[0].job, proof).skills.find((s) => s.skill === 'React')!
    const added = react.proof.find((p) => p.title === 'Seat planner')!
    expect(added.verifiedBy).toBeNull()
  })

  it('is not saved twice for the same skill and link', () => {
    const state = recordProject(recordProject(emptyProgress, project), { ...project, title: 'New name' })
    expect(state.projects).toEqual([{ ...project, title: 'New name' }])
  })
})
