import { profiles, type ProfileId } from '../data/profiles'
import type { AddedProject, TaskPass } from '../types'
import { validateProject } from './project'

/** One student's progress. */
export interface Progress {
  passes: TaskPass[]
  projects: AddedProject[]
  appliedJobIds: string[]
  visibleToEmployers: boolean
}

export interface DemoState {
  studentId: ProfileId
  progress: Record<ProfileId, Progress>
}

export const STORAGE_KEY = 'proof-match-demo'
export const emptyProgress: Progress = { passes: [], projects: [], appliedJobIds: [], visibleToEmployers: false }
export const emptyState: DemoState = {
  studentId: 'software',
  progress: { software: emptyProgress, security: emptyProgress, nursing: emptyProgress },
}

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

const isText = (value: unknown): value is string => typeof value === 'string'
const list = <T>(value: unknown, keep: (item: unknown) => item is T): T[] =>
  Array.isArray(value) ? value.filter(keep) : []

const isPass = (value: unknown): value is TaskPass => {
  const p = value as TaskPass | null
  return (
    isText(p?.skill) && /^\d{4}-\d{2}-\d{2}$/.test(p.passedOn) &&
    Array.isArray(p.answers) && p.answers.every(isText) && isText(p.note) && p.note.trim() !== ''
  )
}

const isProject = (value: unknown): value is AddedProject => {
  const p = value as AddedProject | null
  return (
    isText(p?.skill) && isText(p.title) && isText(p.link) &&
    Object.keys(validateProject(p.title, p.link)).length === 0
  )
}

function loadProgress(saved: any): Progress {
  return {
    passes: list(saved?.passes, isPass),
    projects: list(saved?.projects, isProject),
    appliedJobIds: list(saved?.appliedJobIds, isText),
    visibleToEmployers: saved?.visibleToEmployers === true,
  }
}

/** Anything missing, broken or blocked in storage falls back to the empty state. */
export function loadState(store: () => Store): DemoState {
  try {
    const saved = JSON.parse(store().getItem(STORAGE_KEY) ?? '{}')
    // Before there were three students, the software student's progress was saved on its own.
    const byStudent = saved?.progress ?? { software: saved }
    return {
      studentId: profiles.find((p) => p.id === saved?.studentId)?.id ?? 'software',
      progress: {
        software: loadProgress(byStudent.software),
        security: loadProgress(byStudent.security),
        nursing: loadProgress(byStudent.nursing),
      },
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

export function switchStudent(state: DemoState, studentId: ProfileId): DemoState {
  return { ...state, studentId }
}

/** Changes only the student who is showing. */
export function updateCurrent(state: DemoState, change: (p: Progress) => Progress): DemoState {
  const id = state.studentId
  return { ...state, progress: { ...state.progress, [id]: change(state.progress[id]) } }
}

/** A retake replaces the earlier pass, which restarts the 12 months. */
export function recordPass(progress: Progress, pass: TaskPass): Progress {
  return { ...progress, passes: [...progress.passes.filter((p) => p.skill !== pass.skill), pass] }
}

/** One entry per skill and link: saving it again updates the title. */
export function recordProject(progress: Progress, project: AddedProject): Progress {
  const others = progress.projects.filter((p) => p.skill !== project.skill || p.link !== project.link)
  return { ...progress, projects: [...others, project] }
}

export function recordApplication(progress: Progress, jobId: string, visibleToEmployers: boolean): Progress {
  return { ...progress, visibleToEmployers, appliedJobIds: [...new Set([...progress.appliedJobIds, jobId])] }
}
