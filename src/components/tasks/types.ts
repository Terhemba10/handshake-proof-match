import type { ReactNode } from 'react'

/** What each task supplies. The intro, result, retry and note live in TaskDialog. */
export interface TaskDefinition<A> {
  skill: string
  /** What the student will do, shown before they start. */
  intro: ReactNode
  passRule: string
  /** Anything the student must understand about what the task does not show. */
  caution?: string
  initial: A
  Work: (props: { answers: A; onChange: (answers: A) => void }) => ReactNode
  /** A message if something still needs filling in, otherwise null. */
  incomplete: (answers: A) => string | null
  grade: (answers: A) => {
    passed: boolean
    /** Shown on a fail. Must not give the answers away. */
    feedback: string[]
    /** Saved with the proof item on a pass. */
    record: string[]
  }
}
