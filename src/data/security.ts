import type { Student } from '../types'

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
