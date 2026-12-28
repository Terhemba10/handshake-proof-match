// Usage: node request.js 1041
//        node request.js 1041 --signed-out
const id = process.argv[2]
if (!id) {
  console.log('Give an invoice number, for example: node request.js 1041')
  process.exit(1)
}
const headers = process.argv.includes('--signed-out') ? {} : { 'x-demo-user': 'you' }

fetch('http://127.0.0.1:4000/invoices/' + encodeURIComponent(id), { headers })
  .then(async (res) => console.log(res.status, await res.text()))
  .catch(() => console.log('No reply. Is "node server.js" running in another terminal?'))
