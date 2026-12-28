import type { AddedProject, ChallengePass } from '../types'
import { validateProject } from './project'

export interface DemoState {
  passes: ChallengePass[]
  projects: AddedProject[]
  appliedJobIds: string[]
  visibleToEmployers: boolean
}

export const STORAGE_KEY = 'proof-match-demo'
export const emptyState: DemoState = { passes: [], projects: [], appliedJobIds: [], visibleToEmployers: false }

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

const isPass = (value: unknown): value is ChallengePass => {
  const pass = value as ChallengePass | null
  return typeof pass?.skill === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(pass.passedOn)
}

const isProject = (value: unknown): value is AddedProject => {
  const p = value as AddedProject | null
  return (
    typeof p?.skill === 'string' &&
    typeof p.title === 'string' &&
    typeof p.link === 'string' &&
    Object.keys(validateProject(p.title, p.link)).length === 0
  )
}

/** Anything missing, broken or blocked in storage falls back to the empty state. */
export function loadState(store: () => Store): DemoState {
  try {
    const saved = JSON.parse(store().getItem(STORAGE_KEY) ?? '{}')
    return {
      passes: Array.isArray(saved?.passes) ? saved.passes.filter(isPass) : [],
      projects: Array.isArray(saved?.projects) ? saved.projects.filter(isProject) : [],
      appliedJobIds: Array.isArray(saved?.appliedJobIds)
        ? saved.appliedJobIds.filter((id: unknown) => typeof id === 'string')
        : [],
      visibleToEmployers: saved?.visibleToEmployers === true,
    }
  } catch {
    return emptyState
  }
}

export function saveState(store: () => Store, state: DemoState): void {
  try {
    // An empty state leaves nothing behind, so a reset really clears storage.
    if (state === emptyState) store().removeItem(STORAGE_KEY)
    else store().setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage can be blocked. The demo still works until the tab closes.
  }
}

/** A retake replaces the earlier pass, which restarts the 12 months. */
export function recordPass(state: DemoState, pass: ChallengePass): DemoState {
  return { ...state, passes: [...state.passes.filter((p) => p.skill !== pass.skill), pass] }
}

/** One entry per skill and link: saving it again updates the title. */
export function recordProject(state: DemoState, project: AddedProject): DemoState {
  const others = state.projects.filter((p) => p.skill !== project.skill || p.link !== project.link)
  return { ...state, projects: [...others, project] }
}

export function recordApplication(
  state: DemoState,
  jobId: string,
  visibleToEmployers: boolean,
): DemoState {
  return {
    ...state,
    visibleToEmployers,
    appliedJobIds: [...new Set([...state.appliedJobIds, jobId])],
  }
}
