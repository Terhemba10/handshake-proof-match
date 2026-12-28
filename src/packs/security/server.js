// A pretend invoice app. It listens only on this computer.
const http = require('node:http')
const { getInvoice } = require('./access')
const { users, invoices } = require('./data')

const PORT = 4000

http
  .createServer((req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'content-type': 'application/json' })
      res.end(JSON.stringify(body))
    }
    // Pretend sign-in: the request says which demo user it is.
    const user = users[req.headers['x-demo-user']] || null
    const match = req.url.match(/^\/invoices\/(\w+)$/)
    if (!match) return send(404, { error: 'Not found' })
    try {
      const result = getInvoice(user, match[1], invoices)
      send(result.status, result.body)
    } catch (error) {
      console.error(error)
      send(500, { error: 'access.js threw an error. See the server terminal.' })
    }
  })
  .listen(PORT, '127.0.0.1', () => console.log('Invoice app on http://127.0.0.1:' + PORT + ' (Ctrl+C to stop)'))
