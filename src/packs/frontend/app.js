// Puts the booking app on screen. The rules are in booking.js.
const pad = (n) => String(n).padStart(2, '0')
const inDays = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}
const daysUntil = (date) => Math.round((Date.parse(date) - Date.parse(inDays(0))) / 86400000)

const bookings = [
  { date: inDays(3), cancelled: false },
  { date: inDays(3), cancelled: false },
  { date: inDays(3), cancelled: true },
]

function show() {
  const list = document.getElementById('list')
  list.textContent = ''
  for (const booking of bookings) {
    const item = document.createElement('li')
    item.textContent = booking.date + (booking.cancelled ? ' (cancelled)' : '')
    if (booking.cancelled) item.className = 'cancelled'
    list.append(item)
  }
}

document.getElementById('form').addEventListener('submit', (event) => {
  event.preventDefault()
  const date = document.getElementById('date').value
  const ok = canBook(daysUntil(date), visitsOn(bookings, date))
  if (ok) bookings.push({ date, cancelled: false })
  document.getElementById('message').textContent = ok ? 'Booked ' + date : 'That visit cannot be booked.'
  show()
})

show()
