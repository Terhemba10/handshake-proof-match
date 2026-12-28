import type { Job, Student } from '../types'
import { jobs } from './jobs'
import { nursingJobs, nursingStudent } from './nursing'
import { securityJobs, securityStudent } from './security'
import { student } from './student'

export type ProfileId = 'software' | 'security' | 'nursing'

export interface Profile {
  id: ProfileId
  field: string
  student: Student
  jobs: Job[]
  /** The one skill this student can prove with a practical task. */
  taskSkill: string
}

export const profiles: Profile[] = [
  { id: 'software', field: 'Software', student, jobs, taskSkill: 'Automated testing' },
  { id: 'security', field: 'Cybersecurity', student: securityStudent, jobs: securityJobs, taskSkill: 'Access control' },
  { id: 'nursing', field: 'Nursing', student: nursingStudent, jobs: nursingJobs, taskSkill: 'Handover accuracy' },
]
