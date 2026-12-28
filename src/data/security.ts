import type { Job, Student } from '../types'

// Invented person, companies and roles.
export const securityStudent: Student = {
  name: 'Minh Anh Tran',
  initials: 'MT',
  city: 'Da Nang',
  country: 'Vietnam',
  headline: 'Information Security, final year',
  proof: [
    { id: 'logwatch-repo', kind: 'github', title: 'log-watcher', detail: 'Personal project. Flags odd sign-in attempts in server logs.', address: 'github.example/minhanh/log-watcher', skills: ['Python', 'Linux', 'Git'], verifiedBy: 'account' },
    { id: 'homelab', kind: 'live', title: 'Home lab write-up', detail: 'How a small practice network was set up and segmented.', address: 'minhanh-lab.example', skills: ['Networking', 'Technical writing'], verifiedBy: null },
    { id: 'sec-cert', kind: 'certificate', title: 'Security fundamentals certificate', detail: 'Online course, 2026. Uploaded by the student.', skills: ['Networking', 'Incident triage'], verifiedBy: null },
    { id: 'phish-mission', kind: 'mission', title: 'Phishing report mission', detail: 'Completed mission: sorted and reported suspicious emails.', skills: ['Incident triage', 'Technical writing'], verifiedBy: 'account' },
    { id: 'linux-badge', kind: 'badge', title: 'Linux basics', detail: 'Made-up badge for this prototype.', skills: ['Linux'], verifiedBy: 'badge' },
  ],
}

const anywhere = 'Hires in any country. Your local tax and work rules still apply.'
const sponsors = 'The employer sponsors eligible hires. A visa still has to be approved.'

export const securityJobs: Job[] = [
  { id: 'vellum-appsec', company: 'Vellum Secure', title: 'Junior Application Security Analyst', pay: '$22–26/hr', jobType: 'Job · Full-time', dates: 'Starts Mar 15, 2027', posted: '2026-12-22', location: 'Remote', hiring: 'anywhere', hiringNote: anywhere, about: 'Review a billing product for access mistakes before release.', skills: ['Access control', 'Python', 'Linux', 'Git', 'Technical writing'] },
  { id: 'harrier-soc', company: 'Harrier Watch', title: 'SOC Analyst Trainee', pay: '€2,700/mo', jobType: 'Job · Full-time', dates: 'Starts May 3, 2027', posted: '2026-12-17', location: 'Prague, Czechia', hiring: 'sponsors', hiringNote: sponsors, about: 'Triage alerts for small public-sector teams.', skills: ['Networking', 'Linux', 'Incident triage', 'SIEM'] },
  { id: 'loomis-support', company: 'Loomis Cloud', title: 'Security Support Engineer', pay: '$19–23/hr', jobType: 'Job · Part-time', dates: 'Starts Feb 1, 2027', posted: '2026-12-20', location: 'Remote', hiring: 'anywhere', hiringNote: anywhere, about: 'Help customers set up sign-in and permissions safely.', skills: ['Access control', 'Networking', 'Linux', 'Customer support'] },
  { id: 'orchid-intern', company: 'Orchid Grid', title: 'Cloud Security Intern', pay: '€2,500/mo', jobType: 'Internship · Full-time', dates: 'Jun 7 – Sep 10, 2027', posted: '2026-12-12', location: 'Vienna, Austria', hiring: 'sponsors', hiringNote: sponsors, about: 'Check permissions on the storage that holds meter data.', skills: ['Access control', 'AWS', 'Python', 'Linux'] },
  { id: 'tern-it', company: 'Tern Civic', title: 'IT Security Associate', pay: '$68,000–74,000/yr', jobType: 'Job · Full-time', dates: 'Starts Aug 2, 2027', posted: '2026-12-09', location: 'Remote, United States only', hiring: 'permission', hiringNote: 'You must already be allowed to work in the United States. No sponsorship.', about: 'Keep a library network patched and its accounts tidy.', skills: ['Access control', 'Networking', 'Git'] },
]
