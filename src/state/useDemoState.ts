import { useEffect, useState } from 'react'

export interface DemoState {
  passedSkills: string[]
  appliedJobIds: string[]
  visibleToEmployers: boolean
}

const KEY = 'proof-match-demo'
const empty: DemoState = { passedSkills: [], appliedJobIds: [], visibleToEmployers: false }

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []

function load(): DemoState {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return {
      passedSkills: strings(saved?.passedSkills),
      appliedJobIds: strings(saved?.appliedJobIds),
      visibleToEmployers: saved?.visibleToEmployers === true,
    }
  } catch {
    return empty
  }
}

export function useDemoState() {
  const [state, setState] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // Storage can be blocked. The demo still works until the tab closes.
    }
  }, [state])

  return {
    ...state,
    pass: (skill: string) =>
      setState((s) =>
        s.passedSkills.includes(skill) ? s : { ...s, passedSkills: [...s.passedSkills, skill] },
      ),
    apply: (jobId: string, visibleToEmployers: boolean) =>
      setState((s) => ({
        ...s,
        visibleToEmployers,
        appliedJobIds: [...new Set([...s.appliedJobIds, jobId])],
      })),
    reset: () => setState(empty),
  }
}
