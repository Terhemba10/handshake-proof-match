import type { Job, Student } from '../types'
import { nursingStudent } from './nursing'
import { securityStudent } from './security'
import { student as softwareStudent } from './student'

export interface Listing {
  job: Job
  /** The invented student this job is shown for. */
  student: Student
}

const anywhere = 'Hires in any country. Your local tax and work rules still apply.'

// Invented companies and roles. The nursing regulator named is a real body.
export const listings: Listing[] = [
  {
    student: softwareStudent,
    job: {
      id: 'lumenfold-frontend', company: 'Lumenfold', title: 'Junior Frontend Engineer',
      pay: '$24–28/hr', jobType: 'Job · Full-time', dates: 'Starts Mar 1, 2027',
      location: 'Remote', hiring: 'anywhere', hiringNote: anywhere,
      about: 'Build the dashboard that small solar installers use to plan site visits.',
      skills: ['React', 'TypeScript', 'JavaScript', 'Git', 'REST APIs', 'Automated testing'],
      taskSkill: 'Automated testing',
    },
  },
  {
    student: securityStudent,
    job: {
      id: 'vellum-appsec', company: 'Vellum Secure', title: 'Junior Application Security Analyst',
      pay: '$22–26/hr', jobType: 'Job · Full-time', dates: 'Starts Mar 15, 2027',
      location: 'Remote', hiring: 'anywhere', hiringNote: anywhere,
      about: 'Review a billing product for access mistakes before release.',
      skills: ['Access control', 'Python', 'Linux', 'Git', 'Technical writing'],
      taskSkill: 'Access control',
    },
  },
  {
    student: nursingStudent,
    job: {
      id: 'ashgrove-ward', company: 'Ashgrove Hospital', title: 'Staff Nurse',
      pay: '€34,000–38,000/yr', jobType: 'Job · Full-time', dates: 'Starts Sep 6, 2027',
      location: 'Cork, Ireland', hiring: 'sponsors',
      hiringNote: 'The employer sponsors eligible hires. A visa still has to be approved.',
      licence: 'Registration with the Nursing and Midwifery Board of Ireland (NMBI).',
      about: 'Join a medical ward with a six-week supported start.',
      skills: ['Handover accuracy', 'Patient communication', 'Infection control', 'Vital signs observation', 'Teamwork'],
      taskSkill: 'Handover accuracy',
    },
  },
]
