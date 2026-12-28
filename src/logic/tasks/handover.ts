/** Task 3. Attention to records only: no diagnosis, treatment or medicines. */
export const record = [
  { id: 'who', label: 'Patient', text: 'Rosa Alvarez (invented), bed 12' },
  { id: 'admitted', label: 'Admission', text: 'Admitted on Monday after a fall at home' },
  { id: 'allergy', label: 'Allergy', text: 'Penicillin' },
  { id: 'dressing', label: 'Dressing', text: 'On the left forearm' },
  { id: 'obs', label: 'Observations', text: 'Last taken at 06:00' },
  { id: 'mobility', label: 'Mobility', text: 'Walks with a frame' },
  { id: 'name', label: 'Preferred name', text: 'Likes to be called Rosie' },
  { id: 'call', label: 'Follow-up', text: 'Phone her daughter at 14:00 with an update' },
]

/** The sample AI draft. Three lines are wrong and the follow-up is missing. */
export const summary = [
  { id: 's-who', text: 'Rosa Alvarez, bed 12.' },
  { id: 's-admitted', text: 'Admitted on Monday after a fall at home.' },
  { id: 's-allergy', text: 'Allergies: none.' },
  { id: 's-dressing', text: 'Dressing on the right forearm.' },
  { id: 's-obs', text: 'Observations last taken at 08:00.' },
  { id: 's-mobility', text: 'Walks with a frame.' },
  { id: 's-name', text: 'Likes to be called Rosie.' },
]

const mistakes = ['s-allergy', 's-dressing', 's-obs', 'call']

export function gradeHandover(flags: string[]) {
  const found = flags.filter((f) => mistakes.includes(f)).length
  const falseFlags = flags.length - found
  return { found, total: mistakes.length, falseFlags, passed: found === mistakes.length && falseFlags === 0 }
}
