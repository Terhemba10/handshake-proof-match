// Made-up users and invoices.
const users = {
  you: { id: 'u1', email: 'you@sunpatch.example' },
}

const invoices = [
  { id: 1041, ownerId: 'u1', customer: 'Sunpatch Studio', total: '$420.00' },
  { id: 1042, ownerId: 'u2', customer: 'Redkite Bakery', total: '$1,180.00' },
  { id: 1043, ownerId: 'u3', customer: 'Mossfield Cycles', total: '$265.50' },
  { id: 1044, ownerId: 'u1', customer: 'Sunpatch Studio', total: '$96.00' },
  { id: 1045, ownerId: 'u4', customer: 'Brightpier Clinic', total: '$2,040.00' },
]

module.exports = { users, invoices }
