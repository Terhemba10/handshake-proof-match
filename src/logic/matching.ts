import type { Challenge, ChallengePass, Job, Proof } from '../types'
import { expiresOn, formatDate, isExpired } from './expiry'

export interface SkillResult {
  skill: string
  matched: boolean
  verified: boolean
  proof: Proof[]
}

export interface JobMatch {
  job: Job
  skills: SkillResult[]
  matchedCount: number
  total: number
  /** matchedCount / total, from 0 to 1. */
  share: number
  /** Distinct verified proof items that support a required skill. */
  verifiedProofCount: number
  topMatch: boolean
}

export const TOP_MATCH_VERIFIED_SKILLS = 3

export function matchJob(job: Job, proof: Proof[]): JobMatch {
  const skills = job.skills.map((skill): SkillResult => {
    const support = proof.filter((item) => item.skills.includes(skill))
    return {
      skill,
      matched: support.length > 0,
      verified: support.some((item) => item.verifiedBy !== null),
      proof: support,
    }
  })
  const matchedCount = skills.filter((s) => s.matched).length
  const verifiedSkillCount = skills.filter((s) => s.verified).length
  const verifiedIds = new Set(
    skills.flatMap((s) => s.proof.filter((p) => p.verifiedBy !== null).map((p) => p.id)),
  )
  const total = job.skills.length

  return {
    job,
    skills,
    matchedCount,
    total,
    share: total === 0 ? 0 : matchedCount / total,
    verifiedProofCount: verifiedIds.size,
    topMatch: total > 0 && matchedCount === total && verifiedSkillCount >= TOP_MATCH_VERIFIED_SKILLS,
  }
}

/** Share of skills matched, then verified proof items, then newest posting. */
export function compareMatches(a: JobMatch, b: JobMatch): number {
  return (
    b.share - a.share ||
    b.verifiedProofCount - a.verifiedProofCount ||
    b.job.posted.localeCompare(a.job.posted)
  )
}

/** Location never touches the score: it only decides whether a job is listed. */
export function rankJobs(jobs: Job[], proof: Proof[], includeNeedsPermission: boolean): JobMatch[] {
  return jobs
    .filter((job) => includeNeedsPermission || job.hiring !== 'permission')
    .map((job) => matchJob(job, proof))
    .sort(compareMatches)
}

export function gradeChallenge(challenge: Challenge, answers: Record<string, number>) {
  const correct = challenge.questions.filter((q) => answers[q.id] === q.answer).length
  return { correct, total: challenge.questions.length, passed: correct >= challenge.passMark }
}

export function challengeProof({ skill, passedOn }: ChallengePass): Proof {
  return {
    id: `challenge:${skill}`,
    kind: 'challenge',
    title: `${skill} challenge`,
    detail: `Passed ${formatDate(passedOn)}. Counts until ${formatDate(expiresOn(passedOn))}.`,
    skills: [skill],
    verifiedBy: 'challenge',
  }
}

/** Adds proof for each passed challenge that has not expired. */
export function withChallengeProof(proof: Proof[], passes: ChallengePass[], today: string): Proof[] {
  return [...proof, ...passes.filter((p) => !isExpired(p.passedOn, today)).map(challengeProof)]
}

export function jobsNeeding(jobs: Job[], skill: string): Job[] {
  return jobs.filter((job) => job.skills.includes(skill))
}
