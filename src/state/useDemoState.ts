import { useEffect, useState } from 'react'
import type { ProfileId } from '../data/profiles'
import {
  emptyState, loadState, recordApplication, recordPass, recordProject, saveState, switchStudent,
  updateCurrent,
} from '../logic/demoState'
import { toDateString } from '../logic/expiry'
import type { AddedProject, TaskWork } from '../types'

const store = () => window.localStorage

export function useDemoState() {
  const [state, setState] = useState(() => loadState(store))

  useEffect(() => saveState(store, state), [state])

  return {
    studentId: state.studentId,
    ...state.progress[state.studentId],
    switchStudent: (id: ProfileId) => setState((s) => switchStudent(s, id)),
    pass: (skill: string, work: TaskWork) =>
      setState((s) =>
        updateCurrent(s, (p) => recordPass(p, { skill, passedOn: toDateString(new Date()), ...work })),
      ),
    addProject: (project: AddedProject) =>
      setState((s) => updateCurrent(s, (p) => recordProject(p, project))),
    apply: (jobId: string, visibleToEmployers: boolean) =>
      setState((s) => updateCurrent(s, (p) => recordApplication(p, jobId, visibleToEmployers))),
    reset: () => setState(emptyState),
  }
}

export type Demo = ReturnType<typeof useDemoState>
