export type ProofKind =
  | 'github' | 'live' | 'linkedin' | 'mission' | 'certificate' | 'badge' | 'task' | 'project'

/** How an item was verified. `null` means the student added it themselves. */
export type VerifiedBy = 'account' | 'task' | 'badge' | null

/** What a student did in a practical task, kept so an employer can read it. */
export interface TaskWork {
  answers: string[]
  note: string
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
  work?: TaskWork
}

export type HiringStatus = 'anywhere' | 'sponsors' | 'permission'

export interface Job {
  id: string
  company: string
  title: string
  pay: string
  jobType: string
  dates: string
  /** ISO date. */
  posted: string
  location: string
  hiring: HiringStatus
  hiringNote: string
  /** A professional licence the job legally needs. */
  licence?: string
  about: string
  skills: string[]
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

export interface TaskPass extends TaskWork {
  skill: string
  /** Calendar date, YYYY-MM-DD. */
  passedOn: string
}
