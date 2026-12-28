/** Task 1. Rule: book 1 to 14 days ahead, with fewer than 3 visits already that day. */
export interface TestCase {
  days: string
  visits: string
  expected: '' | 'book' | 'refuse'
}

type Rule = (days: number, visits: number) => boolean

export const correctRule: Rule = (days, visits) => days >= 1 && days <= 14 && visits < 3

export const bugs: { name: string; rule: Rule }[] = [
  { name: 'Allows a visit 0 days ahead', rule: (d, v) => d >= 0 && d <= 14 && v < 3 },
  { name: 'Refuses a visit 14 days ahead', rule: (d, v) => d >= 1 && d < 14 && v < 3 },
  { name: 'Allows a visit 15 days ahead', rule: (d, v) => d >= 1 && d <= 15 && v < 3 },
  { name: 'Allows a booking when the team already has 3 visits', rule: (d, v) => d >= 1 && d <= 14 && v <= 3 },
]

export const MAX_CASES = 8

/** The sample AI draft. The second expectation is wrong on purpose. */
export const draftCases: TestCase[] = [
  { days: '5', visits: '1', expected: 'book' },
  { days: '14', visits: '0', expected: 'refuse' },
  { days: '20', visits: '0', expected: 'refuse' },
]

const wholeNumber = /^\d{1,3}$/

export function incompleteCases(cases: TestCase[]): string | null {
  if (cases.length === 0) return 'Add at least one test.'
  const bad = cases.findIndex(
    (c) => !wholeNumber.test(c.days) || !wholeNumber.test(c.visits) || c.expected === '',
  )
  return bad < 0 ? null : `Test ${bad + 1} needs whole numbers in both boxes and an expected result.`
}

export function runTests(cases: TestCase[]) {
  const results = cases.map((c) => {
    const days = Number(c.days)
    const visits = Number(c.visits)
    const expected = c.expected === 'book'
    return { days, visits, expected, right: correctRule(days, visits) === expected }
  })
  // A test with a wrong expectation fails on correct code, so it cannot count as a catch.
  const usable = results.filter((r) => r.right)
  const caught = bugs.filter((bug) => usable.some((r) => bug.rule(r.days, r.visits) !== r.expected))
  return {
    wrong: results.flatMap((r, i) => (r.right ? [] : [i + 1])),
    caught: caught.map((b) => b.name),
    passed: results.length > 0 && usable.length === results.length && caught.length === bugs.length,
  }
}
