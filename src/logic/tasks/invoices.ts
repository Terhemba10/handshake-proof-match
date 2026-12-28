/** Task 2. A pretend invoice app. Nothing is sent anywhere: this is plain data. */
export const signedInUser = 'you@sunpatch.example'

const invoices = [
  { id: 1041, owner: signedInUser, customer: 'Sunpatch Studio', total: '$420.00' },
  { id: 1042, owner: 'billing@redkite.example', customer: 'Redkite Bakery', total: '$1,180.00' },
  { id: 1043, owner: 'accounts@mossfield.example', customer: 'Mossfield Cycles', total: '$265.50' },
  { id: 1044, owner: signedInUser, customer: 'Sunpatch Studio', total: '$96.00' },
  { id: 1045, owner: 'office@brightpier.example', customer: 'Brightpier Clinic', total: '$2,040.00' },
]

export function requestInvoice(id: string) {
  const invoice = invoices.find((i) => String(i.id) === id.trim())
  if (!invoice) return { status: 404 as const, body: 'Not found', someoneElses: false }
  return {
    status: 200 as const,
    body: `{ id: ${invoice.id}, owner: "${invoice.owner}", customer: "${invoice.customer}", total: "${invoice.total}" }`,
    someoneElses: invoice.owner !== signedInUser,
  }
}

export const codeLines = [
  "app.get('/invoices/:id', (req, res) => {",
  '  const user = req.session.user',
  "  if (!user) return res.status(401).send('Sign in first')",
  '  const invoice = db.invoices.find(req.params.id)',
  "  if (!invoice) return res.status(404).send('Not found')",
  '  return res.json(invoice)',
  '})',
]
// The query (line 4) or the reply (line 6) is where ownership should be enforced.
const faultLines = [4, 6]

export const aiFix = 'if (!req.session.isLoggedIn) return res.status(401).end()'

export const fixes = [
  { id: 'signed-in', code: aiFix },
  { id: 'random-ids', code: 'const id = crypto.randomUUID() // give invoices ids nobody can guess' },
  { id: 'owner', code: "if (invoice.ownerId !== user.id) return res.status(404).send('Not found')" },
  { id: 'hide-links', code: 'links = links.filter((link) => link.ownerId === user.id) // only show your own' },
]

export interface AccessAnswers {
  invoiceId: string
  opened: number | null
  line: number | null
  aiVerdict: '' | 'fixes' | 'does-not-fix'
  fix: string
}

export const emptyAccess: AccessAnswers = { invoiceId: '', opened: null, line: null, aiVerdict: '', fix: '' }

export function gradeAccess(a: AccessAnswers) {
  const steps = [
    a.opened !== null && requestInvoice(String(a.opened)).someoneElses,
    a.line !== null && faultLines.includes(a.line),
    a.aiVerdict === 'does-not-fix' && a.fix === 'owner',
  ]
  return { steps, passed: steps.every(Boolean) }
}
