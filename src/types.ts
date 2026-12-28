export type ProofKind = 'github' | 'live' | 'linkedin' | 'mission' | 'certificate' | 'badge' | 'challenge' | 'project'

/** How an item was verified. `null` means the student added it themselves. */
export type VerifiedBy = 'account' | 'challenge' | 'badge' | null

export interface Proof {
  id: string
  kind: ProofKind
  title: string
  detail: string
  /** Shown as text only: every address in this prototype is made up. */
  address?: string
  skills: string[]
  verifiedBy: VerifiedBy
}

export interface AddedProject {
  skill: string
  title: string
  link: string
}

export interface ChallengePass {
  skill: string
  /** Calendar date, YYYY-MM-DD. */
  passedOn: string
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

export interface Question {
  id: string
  prompt: string
  code?: string
  options: string[]
  answer: number
}

export interface Challenge {
  skill: string
  passMark: number
  questions: Question[]
}
