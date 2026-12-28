import type { Student } from '../types'

// Invented person, employers and roles. The regulators named are real bodies.
export const nursingStudent: Student = {
  name: 'Joy Dela Cruz',
  initials: 'JD',
  city: 'Iloilo',
  country: 'Philippines',
  headline: 'BSc Nursing graduate',
  proof: [
    { id: 'placement', kind: 'linkedin', title: 'Student nurse placement, district hospital', detail: 'LinkedIn experience, 2025–2026. Medical and surgical wards.', skills: ['Patient communication', 'Vital signs observation', 'Infection control', 'Teamwork'], verifiedBy: 'account' },
    { id: 'ipc-cert', kind: 'certificate', title: 'Infection prevention course', detail: 'Short course, 2026. Uploaded by the student.', skills: ['Infection control'], verifiedBy: null },
    { id: 'leaflet-mission', kind: 'mission', title: 'Patient information leaflet mission', detail: 'Completed mission: rewrote a discharge leaflet in plain language.', skills: ['Patient communication'], verifiedBy: 'account' },
    { id: 'ehr-cert', kind: 'certificate', title: 'Electronic health records course', detail: 'Online course, 2026. Uploaded by the student.', skills: ['Electronic health records'], verifiedBy: null },
    { id: 'team-badge', kind: 'badge', title: 'Workplace communication', detail: 'Made-up badge for this prototype.', skills: ['Patient communication', 'Teamwork'], verifiedBy: 'badge' },
  ],
}
