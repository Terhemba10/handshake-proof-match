import { useEffect, useState } from 'react'
import { emptyState, loadState, recordApplication, recordPass, recordProject, saveState } from '../logic/demoState'
import { toDateString } from '../logic/expiry'
import type { AddedProject } from '../types'

const store = () => window.localStorage

export function useDemoState() {
  const [state, setState] = useState(() => loadState(store))

  useEffect(() => saveState(store, state), [state])

  return {
    ...state,
    pass: (skill: string) =>
      setState((s) => recordPass(s, { skill, passedOn: toDateString(new Date()) })),
    addProject: (project: AddedProject) => setState((s) => recordProject(s, project)),
    apply: (jobId: string, visibleToEmployers: boolean) =>
      setState((s) => recordApplication(s, jobId, visibleToEmployers)),
    reset: () => setState(emptyState),
  }
}
