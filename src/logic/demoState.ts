import type { ChallengePass } from '../types'

export interface DemoState {
  passes: ChallengePass[]
  appliedJobIds: string[]
  visibleToEmployers: boolean
}

export const STORAGE_KEY = 'proof-match-demo'
export const emptyState: DemoState = { passes: [], appliedJobIds: [], visibleToEmployers: false }

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

const isPass = (value: unknown): value is ChallengePass => {
  const pass = value as ChallengePass | null
  return typeof pass?.skill === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(pass.passedOn)
}

/** Anything missing, broken or blocked in storage falls back to the empty state. */
export function loadState(store: () => Store): DemoState {
  try {
    const saved = JSON.parse(store().getItem(STORAGE_KEY) ?? '{}')
    return {
      passes: Array.isArray(saved?.passes) ? saved.passes.filter(isPass) : [],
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
