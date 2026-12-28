import { accessTask } from './access'
import { bookingTask } from './booking'
import { handoverTask } from './handover'
import type { TaskDefinition } from './types'

// Each task has its own answer type. TaskDialog only passes answers back to the same task.
export const tasks: TaskDefinition<any>[] = [bookingTask, accessTask, handoverTask]

export const taskFor = (skill: string) => tasks.find((task) => task.skill === skill)!
