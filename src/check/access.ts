/** Checks an uploaded access.js with users and invoices that are not in the starter pack. */
interface User {
  id: string
  email: string
}
interface Invoice {
  id: number
  ownerId: string
  customer: string
  total: string
}
type GetInvoice = (user: User | null, id: string, invoices: Invoice[]) => { status: number; body: unknown }

const users: User[] = [
  { id: 'k7', email: 'kite@example.test' },
  { id: 'm2', email: 'moss@example.test' },
  { id: 'p9', email: 'pier@example.test' },
]
const invoices: Invoice[] = [
  { id: 7001, ownerId: 'k7', customer: 'Customer-Kite-A', total: 'T-101' },
  { id: 7002, ownerId: 'm2', customer: 'Customer-Moss-A', total: 'T-202' },
  { id: 7003, ownerId: 'p9', customer: 'Customer-Pier-A', total: 'T-303' },
  { id: 7004, ownerId: 'k7', customer: 'Customer-Kite-B', total: 'T-404' },
]

const WRONG =
  'Some requests still get the wrong reply. Check that customers get their own invoices and that nobody gets anything from anyone else’s.'

function behaves(getInvoice: GetInvoice): boolean {
  const data = invoices.map((i) => ({ ...i }))
  const ask = (user: User | null, id: string) => getInvoice(user && { ...user }, id, data)
  const leaks = (reply: unknown, invoice: Invoice) => {
    const text = JSON.stringify(reply)
    return text.includes(invoice.customer) || text.includes(invoice.total)
  }
  for (const invoice of invoices) {
    const id = String(invoice.id)
    const signedOut = ask(null, id)
    if (signedOut.status !== 401 || leaks(signedOut, invoice)) return false
    for (const user of users) {
      const reply = ask(user, id)
      if (user.id === invoice.ownerId) {
        const body = reply.body as Partial<Invoice> | null
        if (reply.status !== 200 || body?.id !== invoice.id || body.total !== invoice.total) return false
      } else if (![403, 404].includes(reply.status) || leaks(reply, invoice)) return false
    }
  }
  return ask(users[0], '9999').status === 404 && JSON.stringify(data) === JSON.stringify(invoices)
}

export function checkAccess(code: string): string[] {
  let getInvoice: unknown
  try {
    const module = { exports: {} as { getInvoice?: unknown } }
    getInvoice = new Function('module', 'exports', `${code}\n;return module.exports.getInvoice`)(module, module.exports)
  } catch (error) {
    return [`access.js could not run: ${(error as Error).message}`]
  }
  if (typeof getInvoice !== 'function') {
    return ['access.js must export getInvoice with module.exports. Did you choose the right file?']
  }
  try {
    return behaves(getInvoice as GetInvoice) ? [] : [WRONG]
  } catch {
    return [WRONG]
  }
}
