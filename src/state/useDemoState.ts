import { useEffect, useState } from 'react'
import { emptyState, loadState, recordProject, saveState, updateJob } from '../logic/demoState'
import type { AddedProject, Submission } from '../types'

const store = () => window.localStorage

export function useDemoState() {
  const [state, setState] = useState(() => loadState(store))

  useEffect(() => saveState(store, state), [state])

  return {
    state,
    submit: (jobId: string, submission: Submission) =>
      setState((s) => updateJob(s, jobId, (p) => ({ ...p, submission }))),
    addProject: (jobId: string, project: AddedProject) =>
      setState((s) => updateJob(s, jobId, (p) => recordProject(p, project))),
    apply: (jobId: string, visibleToEmployers: boolean) =>
      setState((s) => updateJob(s, jobId, (p) => ({ ...p, applied: true, visibleToEmployers }))),
    reset: () => setState(emptyState),
  }
}
