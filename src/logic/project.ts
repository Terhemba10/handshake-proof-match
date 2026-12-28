import type { AddedProject, Proof } from '../types'

export function isWebLink(value: string): boolean {
  try {
    const url = new URL(value.trim())
    return (url.protocol === 'https:' || url.protocol === 'http:') && /[^.]\.[^.]/.test(url.hostname)
  } catch {
    return false
  }
}

/** Returns a message per bad field. An empty object means the project can be saved. */
export function validateProject(title: string, link: string): { title?: string; link?: string } {
  const errors: { title?: string; link?: string } = {}
  if (!title.trim()) errors.title = 'Enter a project title.'
  if (!link.trim()) errors.link = 'Enter a link.'
  else if (!isWebLink(link)) errors.link = 'Enter a full web link, like https://example.com/project.'
  return errors
}

/** A project the student typed in. `verifiedBy` is always null: nobody has checked it. */
export function projectProof({ skill, title, link }: AddedProject): Proof {
  return {
    id: `added:${skill}:${link}`,
    kind: 'project',
    title,
    detail: 'Added by you in Proof Match.',
    address: link,
    skills: [skill],
    verifiedBy: null,
  }
}
