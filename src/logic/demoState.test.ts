import { describe, expect, it } from 'vitest'
import {
  emptyState, loadState, recordApplication, recordPass, recordProject, saveState, STORAGE_KEY,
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

const pass = { skill: 'Automated testing', passedOn: '2026-12-28' }
const project = { skill: 'React', title: 'Seat planner', link: 'https://seat-planner.example' }
const used = recordApplication(recordProject(recordPass(emptyState, pass), project), 'job-1', true)

describe('demo state', () => {
  it('saves and loads passes, projects, applications and visibility', () => {
    const { store } = memory()
    saveState(store, used)
    expect(loadState(store)).toEqual(used)
  })

  it('clears everything on reset', () => {
    const { store, items } = memory()
    saveState(store, used)
    saveState(store, emptyState)
    expect(items.has(STORAGE_KEY)).toBe(false)
    expect(loadState(store)).toEqual({ passes: [], projects: [], appliedJobIds: [], visibleToEmployers: false })
  })

  it('keeps one pass per skill, the latest', () => {
    const again = recordPass(used, { ...pass, passedOn: '2028-01-02' })
    expect(again.passes).toEqual([{ ...pass, passedOn: '2028-01-02' }])
  })

  it('ignores broken or old-format data', () => {
    const { store, items } = memory()
    items.set(STORAGE_KEY, 'not json')
    expect(loadState(store)).toEqual(emptyState)
    items.set(STORAGE_KEY, JSON.stringify({ passes: [null, { skill: 'x' }, pass] }))
    expect(loadState(store).passes).toEqual([pass])
    items.set(STORAGE_KEY, JSON.stringify({ projects: [{ ...project, link: 'nope' }, project] }))
    expect(loadState(store).projects).toEqual([project])
  })
})
