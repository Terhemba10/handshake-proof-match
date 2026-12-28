import { describe, expect, it } from 'vitest'
import { emptyState, loadState, progressFor, recordProject, saveState, STORAGE_KEY, updateJob } from './demoState'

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

const submission = {
  projectName: 'Booking fixes', description: 'Fixed the rules and wrote tests; checked by hand.',
  link: 'https://example.github.io/x', files: ['booking.js'], passedOn: '2026-12-28',
}
const project = { skill: 'React', title: 'Seat planner', link: 'https://seat-planner.example' }
const used = updateJob(emptyState, 'a', (p) => ({ ...recordProject(p, project), submission, applied: true }))

describe('demo state', () => {
  it('saves and loads', () => {
    const { store } = memory()
    saveState(store, used)
    expect(loadState(store)).toEqual(used)
  })

  it('keeps jobs separate', () => {
    const two = updateJob(used, 'b', (p) => ({ ...p, applied: true }))
    expect(two.a).toBe(used.a)
    expect(progressFor(two, 'b').submission).toBeUndefined()
  })

  it('leaves nothing behind after a reset', () => {
    const { store, items } = memory()
    saveState(store, used)
    saveState(store, {})
    expect(items.has(STORAGE_KEY)).toBe(false)
  })

  it('ignores broken or older data', () => {
    const { store, items } = memory()
    for (const bad of ['not json', '{"passes":[{"skill":"x"}]}']) {
      items.set(STORAGE_KEY, bad)
      expect(loadState(store)).toEqual({})
    }
    items.set(STORAGE_KEY, JSON.stringify({ jobs: { a: { submission: { ...submission, link: 'javascript:alert(1)' } } } }))
    expect(loadState(store).a.submission).toBeUndefined()
  })
})
