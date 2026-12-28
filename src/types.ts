export type ProofKind =
  | 'github' | 'live' | 'linkedin' | 'mission' | 'certificate' | 'badge' | 'task' | 'project'

/** How an item was verified. `null` means the student added it themselves. */
export type VerifiedBy = 'account' | 'task' | 'badge' | null

/** A passed task, as the student submitted it. */
export interface Submission {
  projectName: string
  description: string
  /** Empty only when the task does not require a link. */
  link: string
  files: string[]
  /** Calendar date, YYYY-MM-DD. */
  passedOn: string
}

export interface Proof {
  id: string
  kind: ProofKind
  title: string
  detail: string
  /** Shown as text only: every address in this prototype is made up. */
  address?: string
  skills: string[]
  verifiedBy: VerifiedBy
  submission?: Submission
}

export type HiringStatus = 'anywhere' | 'sponsors' | 'permission'

export interface Job {
  id: string
  company: string
  title: string
  pay: string
  jobType: string
  dates: string
  location: string
  hiring: HiringStatus
  hiringNote: string
  /** A professional licence the job legally needs. */
  licence?: string
  about: string
  skills: string[]
  /** The skill this job's practical task proves. */
  taskSkill: string
}

export interface Student {
  name: string
  initials: string
  city: string
  country: string
  headline: string
  proof: Proof[]
}

export interface AddedProject {
  skill: string
  title: string
  link: string
}
