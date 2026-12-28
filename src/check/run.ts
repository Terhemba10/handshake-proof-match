import { checkAccess } from './access'
import { checkBooking } from './booking'
import { checkHandover } from './handover'

export type CheckId = 'booking' | 'access' | 'handover'

/** `files` are the file texts, in the order the task asks for them. */
export function runCheck(id: CheckId, files: string[]): string[] {
  if (id === 'booking') return checkBooking(files[0], files[1])
  if (id === 'access') return checkAccess(files[0])
  return checkHandover(files[0])
}
