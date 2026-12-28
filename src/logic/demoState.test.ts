import { describe, expect, it } from 'vitest'
import {
  emptyProgress, emptyState, loadState, recordApplication, recordPass, recordProject,
  saveState, STORAGE_KEY, switchStudent, updateCurrent,
} from './demoState'

function memory() {
  const items = new Map<string, string>()
  return {
    items,
    store: () => ({
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => void items.set(key, value),
      removeItem: (key: string) => void items.delete(key),
    }),
  }
}

const pass = { skill: 'Automated testing', passedOn: '2026-12-28', answers: ['4 tests'], note: 'Checked by hand' }
const project = { skill: 'React', title: 'Seat planner', link: 'https://seat-planner.example' }
const used = updateCurrent(emptyState, (p) =>
  recordApplication(recordProject(recordPass(p, pass), project), 'job-1', true))

describe('demo state', () => {
  it('saves and loads the passes, projects and applications', () => {
    const { store } = memory()
    saveState(store, used)
    expect(loadState(store)).toEqual(used)
  })

  it('keeps each student’s progress separate', () => {
    const nurse = updateCurrent(switchStudent(used, 'nursing'), (p) => recordApplication(p, 'job-2', false))
    expect(nurse.progress.nursing.appliedJobIds).toEqual(['job-2'])
    expect(nurse.progress.nursing.passes).toEqual([])
    expect(nurse.progress.software).toEqual(used.progress.software)
    expect(nurse.progress.security).toEqual(emptyProgress)
  })

  it('clears every student on reset', () => {
    const { store, items } = memory()
    saveState(store, updateCurrent(switchStudent(used, 'security'), (p) => recordPass(p, pass)))
    saveState(store, emptyState)
    expect(items.has(STORAGE_KEY)).toBe(false)
    expect(loadState(store)).toEqual(emptyState)
  })

  it('keeps one pass per skill, the latest', () => {
    const again = recordPass(used.progress.software, { ...pass, passedOn: '2028-01-02' })
    expect(again.passes).toHaveLength(1)
    expect(again.passes[0].passedOn).toBe('2028-01-02')
  })

  it('carries over older saves but drops old quiz passes', () => {
    const { store, items } = memory()
    items.set(STORAGE_KEY, JSON.stringify({
      passes: [{ skill: 'Automated testing', passedOn: '2026-12-28' }],
      projects: [project],
      appliedJobIds: ['job-1'],
    }))
    expect(loadState(store).progress.software).toMatchObject({ passes: [], projects: [project], appliedJobIds: ['job-1'] })
  })

  it('ignores broken data', () => {
    const { store, items } = memory()
    items.set(STORAGE_KEY, 'not json')
    expect(loadState(store)).toEqual(emptyState)
    items.set(STORAGE_KEY, JSON.stringify({ studentId: 'pilot', progress: { software: { projects: [{ ...project, link: 'nope' }] } } }))
    expect(loadState(store)).toEqual(emptyState)
  })
})
