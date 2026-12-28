import type { Challenge, Job, Proof } from '../types'

export interface SkillResult {
  skill: string
  matched: boolean
  checked: boolean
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
  checkedProofCount: number
  topMatch: boolean
}

export const TOP_MATCH_CHECKED_SKILLS = 3

export function matchJob(job: Job, proof: Proof[]): JobMatch {
  const skills = job.skills.map((skill): SkillResult => {
    const support = proof.filter((item) => item.skills.includes(skill))
    return {
      skill,
      matched: support.length > 0,
      checked: support.some((item) => item.checkedBy !== null),
      proof: support,
    }
  })
  const matchedCount = skills.filter((s) => s.matched).length
  const checkedSkillCount = skills.filter((s) => s.checked).length
  const checkedIds = new Set(
    skills.flatMap((s) => s.proof.filter((p) => p.checkedBy !== null).map((p) => p.id)),
  )
  const total = job.skills.length

  return {
    job,
    skills,
    matchedCount,
    total,
    share: total === 0 ? 0 : matchedCount / total,
    checkedProofCount: checkedIds.size,
    topMatch: total > 0 && matchedCount === total && checkedSkillCount >= TOP_MATCH_CHECKED_SKILLS,
  }
}

/** Share of skills matched, then verified proof items, then newest posting. */
export function compareMatches(a: JobMatch, b: JobMatch): number {
  return (
    b.share - a.share ||
    b.checkedProofCount - a.checkedProofCount ||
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

export function challengeProof(skill: string): Proof {
  return {
    id: `challenge:${skill}`,
    kind: 'challenge',
    title: `${skill} challenge`,
    detail: 'Passed the short skill challenge in Proof Match.',
    skills: [skill],
    checkedBy: 'challenge',
  }
}

export function withChallengeProof(proof: Proof[], passedSkills: string[]): Proof[] {
  return [...proof, ...passedSkills.map(challengeProof)]
}
