/** Checks an uploaded booking.js and tests.js. Messages never say which input or bug failed. */
type CanBook = (daysAhead: number, visitsThatDay: number) => boolean
type VisitsOn = (bookings: { date: string; cancelled: boolean }[], date: string) => number
interface Rules {
  canBook: CanBook
  visitsOn: VisitsOn
}

const canBook: CanBook = (d, v) => d >= 1 && d <= 14 && v < 3
const visitsOn: VisitsOn = (list, date) => list.filter((b) => b.date === date && !b.cancelled).length
const correct: Rules = { canBook, visitsOn }

const broken: Rules[] = [
  { canBook: (d, v) => d >= 0 && d <= 14 && v < 3, visitsOn },
  { canBook: (d, v) => d >= 1 && d < 14 && v < 3, visitsOn },
  { canBook: (d, v) => d >= 1 && d <= 15 && v < 3, visitsOn },
  { canBook: (d, v) => d >= 1 && d <= 14 && v <= 3, visitsOn },
  { canBook, visitsOn: (list, date) => list.filter((b) => b.date === date).length },
]

function loadRules(code: string): Rules | string {
  let found: Partial<Rules>
  try {
    found = new Function(
      `${code}\n;return { canBook: typeof canBook === 'function' ? canBook : null, visitsOn: typeof visitsOn === 'function' ? visitsOn : null }`,
    )()
  } catch (error) {
    return `booking.js could not run: ${(error as Error).message}`
  }
  if (!found.canBook || !found.visitsOn) {
    return 'booking.js must define both canBook and visitsOn. Did you choose the right file?'
  }
  return found as Rules
}

function followsRules(rules: Rules): boolean {
  try {
    for (let days = -3; days <= 40; days++) {
      for (let visits = 0; visits <= 6; visits++) {
        if (rules.canBook(days, visits) !== canBook(days, visits)) return false
      }
    }
    const list = [
      { date: '2027-03-01', cancelled: false },
      { date: '2027-03-01', cancelled: true },
      { date: '2027-03-02', cancelled: false },
      { date: '2027-03-01', cancelled: false },
    ]
    return ['2027-03-01', '2027-03-02', '2027-03-03'].every(
      (date) => rules.visitsOn(list.map((b) => ({ ...b })), date) === visitsOn(list, date),
    )
  } catch {
    return false
  }
}

/** Runs the uploaded tests against one version of the rules. */
function runTests(tests: string, rules: Rules) {
  let total = 0
  let failed = 0
  const test = (_name: string, fn: () => void) => {
    total++
    try {
      fn()
    } catch {
      failed++
    }
  }
  const expect = (actual: unknown) => ({
    toBe(expected: unknown) {
      if (actual !== expected) throw new Error('failed')
    },
  })
  new Function('test', 'expect', 'canBook', 'visitsOn', tests)(test, expect, rules.canBook, rules.visitsOn)
  return { total, failed }
}

export function checkBooking(code: string, tests: string): string[] {
  const rules = loadRules(code)
  if (typeof rules === 'string') return [rules]
  const problems: string[] = []
  if (!followsRules(rules)) {
    problems.push('booking.js does not follow all the booking rules yet. Read them again in START-HERE.txt.')
  }
  try {
    const onCorrect = runTests(tests, correct)
    if (onCorrect.total === 0) {
      problems.push('tests.js has no tests. Did you choose the right file?')
    } else if (onCorrect.failed > 0) {
      problems.push('At least one test in tests.js expects something the rules do not say.')
    } else if (!broken.every((version) => runTests(tests, version).failed > 0)) {
      problems.push('Your tests would not notice every way these rules could break.')
    }
  } catch (error) {
    problems.push(`tests.js could not run: ${(error as Error).message}`)
  }
  return problems
}
