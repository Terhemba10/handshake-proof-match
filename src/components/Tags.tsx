import type { HiringStatus } from '../types'

export const hiringLabels: Record<HiringStatus, string> = {
  anywhere: 'Remote from anywhere',
  sponsors: 'Sponsors a visa',
  permission: 'Needs existing work permission',
}

export function HiringTag({ status }: { status: HiringStatus }) {
  return <span className={`tag ${status}`}>{hiringLabels[status]}</span>
}
