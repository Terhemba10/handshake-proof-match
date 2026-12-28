/** Calendar dates are YYYY-MM-DD strings, so they compare correctly as text. */
export function toDateString(date: Date): string {
  const two = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}

/** 12 months after the pass. 29 February rolls over to 1 March. */
export function expiresOn(passedOn: string): string {
  const [year, month, day] = passedOn.split('-').map(Number)
  return new Date(Date.UTC(year + 1, month - 1, day)).toISOString().slice(0, 10)
}

export function isExpired(passedOn: string, today: string): boolean {
  return today >= expiresOn(passedOn)
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
