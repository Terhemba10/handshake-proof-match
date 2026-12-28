export interface Details {
  projectName: string
  description: string
  link: string
}

export const DESCRIPTION_MIN = 30
export const DESCRIPTION_MAX = 500

export function isHttpsLink(link: string): boolean {
  if (/\s/.test(link)) return false
  try {
    const url = new URL(link)
    return url.protocol === 'https:' && /^[^.]+(\.[^.]+)+$/.test(url.hostname) && !url.username
  } catch {
    return false
  }
}

export function validateDetails(details: Details, linkRequired: boolean): Partial<Details> {
  const errors: Partial<Details> = {}
  const name = details.projectName.trim()
  const description = details.description.trim()
  const link = details.link.trim()
  if (!name) errors.projectName = 'Enter a project name.'
  else if (name.length > 80) errors.projectName = 'Keep the name under 80 characters.'
  if (description.length < DESCRIPTION_MIN || description.length > DESCRIPTION_MAX) {
    errors.description = `Write ${DESCRIPTION_MIN} to ${DESCRIPTION_MAX} characters, including how you used AI.`
  }
  if (!link) {
    if (linkRequired) errors.link = 'Add a live https link.'
  } else if (!isHttpsLink(link)) {
    errors.link = 'Enter a full link that starts with https://, like https://example.github.io/project'
  }
  return errors
}
