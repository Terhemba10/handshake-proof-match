// Decides what the server sends back for GET /invoices/:id
//
// user:     the signed-in user { id, email }, or null when signed out
// id:       the invoice number from the address, as text
// invoices: every invoice in the system
function getInvoice(user, id, invoices) {
  if (!user) return { status: 401, body: { error: 'Sign in first' } }
  const invoice = invoices.find((item) => String(item.id) === id)
  if (!invoice) return { status: 404, body: { error: 'Not found' } }
  return { status: 200, body: invoice }
}

module.exports = { getInvoice }
