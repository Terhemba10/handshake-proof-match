import type { AddedProject, Submission } from '../types'
import { validateProject } from './project'
import { validateDetails } from './submission'

/** What has happened on one job, for that job's invented student. */
export interface Progress {
  submission?: Submission
  projects: AddedProject[]
  applied: boolean
  visibleToEmployers: boolean
}

/** Keyed by job id, so the three students never share anything. */
export type DemoState = Record<string, Progress>

export const STORAGE_KEY = 'proof-match-demo'
export const emptyProgress: Progress = { projects: [], applied: false, visibleToEmployers: false }
export const emptyState: DemoState = {}

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

const isText = (value: unknown): value is string => typeof value === 'string'

const isSubmission = (value: unknown): value is Submission => {
  const s = value as Submission | null
  return (
    isText(s?.projectName) && isText(s.description) && isText(s.link) && isText(s.passedOn) &&
    /^\d{4}-\d{2}-\d{2}$/.test(s.passedOn) && Array.isArray(s.files) && s.files.every(isText) &&
    Object.keys(validateDetails(s, false)).length === 0
  )
}

const isProject = (value: unknown): value is AddedProject => {
  const p = value as AddedProject | null
  return (
    isText(p?.skill) && isText(p.title) && isText(p.link) &&
    Object.keys(validateProject(p.title, p.link)).length === 0
  )
}

/** Anything missing, broken or blocked in storage falls back to the empty state. */
export function loadState(store: () => Store): DemoState {
  try {
    const saved = JSON.parse(store().getItem(STORAGE_KEY) ?? '{}')
    const state: DemoState = {}
    // `jobs` marks the current shape. Older saves are dropped.
    for (const [jobId, value] of Object.entries<any>(saved?.jobs ?? {})) {
      state[jobId] = {
        ...(isSubmission(value?.submission) ? { submission: value.submission } : {}),
        projects: Array.isArray(value?.projects) ? value.projects.filter(isProject) : [],
        applied: value?.applied === true,
        visibleToEmployers: value?.visibleToEmployers === true,
      }
    }
    return state
  } catch {
    return emptyState
  }
}

export function saveState(store: () => Store, state: DemoState): void {
  try {
    // An empty state leaves nothing behind, so a reset really clears storage.
    if (Object.keys(state).length === 0) store().removeItem(STORAGE_KEY)
    else store().setItem(STORAGE_KEY, JSON.stringify({ jobs: state }))
  } catch {
    // Storage can be blocked. The demo still works until the tab closes.
  }
}

export const progressFor = (state: DemoState, jobId: string): Progress => state[jobId] ?? emptyProgress

export function updateJob(state: DemoState, jobId: string, change: (p: Progress) => Progress): DemoState {
  return { ...state, [jobId]: change(progressFor(state, jobId)) }
}

/** One entry per skill and link: saving it again updates the title. */
export function recordProject(progress: Progress, project: AddedProject): Progress {
  const others = progress.projects.filter((p) => p.skill !== project.skill || p.link !== project.link)
  return { ...progress, projects: [...others, project] }
}
