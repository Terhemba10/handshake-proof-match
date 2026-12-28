import type { Job, Proof, Submission } from '../types'
import { expiresOn, formatDate, isExpired } from './expiry'

export interface SkillResult {
  skill: string
  matched: boolean
  proof: Proof[]
}

export interface JobMatch {
  job: Job
  skills: SkillResult[]
  matchedCount: number
  total: number
}

/** A skill is matched if at least one proof item supports it. Location plays no part. */
export function matchJob(job: Job, proof: Proof[]): JobMatch {
  const skills = job.skills.map((skill) => {
    const supporting = proof.filter((p) => p.skills.includes(skill))
    return { skill, matched: supporting.length > 0, proof: supporting }
  })
  return { job, skills, matchedCount: skills.filter((s) => s.matched).length, total: skills.length }
}

export function taskProof(skill: string, submission: Submission): Proof {
  return {
    id: `task:${skill}`,
    kind: 'task',
    title: submission.projectName,
    detail: `Passed ${formatDate(submission.passedOn)}. Counts until ${formatDate(expiresOn(submission.passedOn))}. Not supervised.`,
    skills: [skill],
    verifiedBy: 'task',
    submission,
  }
}

/** Adds the passed task as proof, unless it has expired. */
export function withTaskProof(proof: Proof[], skill: string, submission: Submission | undefined, today: string): Proof[] {
  return submission && !isExpired(submission.passedOn, today) ? [...proof, taskProof(skill, submission)] : proof
}
