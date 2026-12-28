import type { Job, Student } from '../types'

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

const sponsors = 'The employer sponsors eligible hires. A visa still has to be approved.'

export const nursingJobs: Job[] = [
  { id: 'ashgrove-ward', company: 'Ashgrove Hospital', title: 'Staff Nurse, Medical Ward', pay: '€34,000–38,000/yr', jobType: 'Job · Full-time', dates: 'Starts Sep 6, 2027', posted: '2026-12-24', location: 'Cork, Ireland', hiring: 'sponsors', hiringNote: sponsors, licence: 'Registration with the Nursing and Midwifery Board of Ireland (NMBI).', about: 'Join a medical ward with a six-week supported start.', skills: ['Handover accuracy', 'Patient communication', 'Infection control', 'Vital signs observation', 'Teamwork'] },
  { id: 'linden-care', company: 'Linden House', title: 'Registered Nurse, Care Home', pay: '£31,000/yr', jobType: 'Job · Full-time', dates: 'Starts Jun 1, 2027', posted: '2026-12-18', location: 'Leeds, United Kingdom', hiring: 'sponsors', hiringNote: sponsors, licence: 'Registration with the Nursing and Midwifery Council (NMC).', about: 'Lead shifts in a small home for older residents.', skills: ['Handover accuracy', 'Patient communication', 'Infection control', 'Dementia care'] },
  { id: 'nordlicht-clinic', company: 'Nordlicht Klinik', title: 'Registered Nurse', pay: '€3,200/mo', jobType: 'Job · Full-time', dates: 'Starts Oct 4, 2027', posted: '2026-12-14', location: 'Bremen, Germany', hiring: 'sponsors', hiringNote: sponsors, licence: 'German state recognition of your nursing qualification.', about: 'Ward nursing, with paid language classes.', skills: ['German B2', 'Infection control', 'Vital signs observation', 'Teamwork'] },
  { id: 'caraway-records', company: 'Caraway Health', title: 'Nurse Records Coordinator', pay: '$14–17/hr', jobType: 'Job · Part-time', dates: 'Starts Feb 15, 2027', posted: '2026-12-23', location: 'Remote', hiring: 'anywhere', hiringNote: 'Hires contractors in any country. Your local tax and work rules still apply.', licence: 'A current registered nurse licence from any country.', about: 'Check that discharge records are complete before they are filed.', skills: ['Handover accuracy', 'Electronic health records', 'Patient communication'] },
  { id: 'maplecrest-grad', company: 'Maplecrest Health', title: 'New Graduate Nurse', pay: 'C$36–40/hr', jobType: 'Job · Full-time', dates: 'Starts Jul 5, 2027', posted: '2026-12-10', location: 'Halifax, Canada', hiring: 'permission', hiringNote: 'You must already be allowed to work in Canada. No sponsorship.', licence: 'Registration with the Nova Scotia College of Nursing.', about: 'Graduate programme across two medical units.', skills: ['Handover accuracy', 'Vital signs observation', 'Teamwork'] },
]
