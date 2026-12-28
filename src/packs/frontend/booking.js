// The booking rules for site visits. They are listed in START-HERE.txt.
// Some of this code does not follow them.

// daysAhead: whole days from today to the visit.
// visitsThatDay: how many visits are already booked on that day.
function canBook(daysAhead, visitsThatDay) {
  return daysAhead >= 0 && daysAhead < 14 && visitsThatDay <= 3
}

// bookings: a list like [{ date: '2027-01-05', cancelled: false }]
// Returns how many visits are booked on that date.
function visitsOn(bookings, date) {
  return bookings.filter((booking) => booking.date === date).length
}
