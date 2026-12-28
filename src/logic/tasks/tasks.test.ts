import { describe, expect, it } from 'vitest'
import { bugs, correctRule, draftCases, incompleteCases, runTests, type TestCase } from './booking'
import { emptyAccess, gradeAccess, requestInvoice } from './invoices'
import { gradeHandover } from './handover'

const test = (days: number, visits: number, expected: 'book' | 'refuse'): TestCase => ({
  days: String(days), visits: String(visits), expected,
})
const good = [test(0, 0, 'refuse'), test(14, 0, 'book'), test(15, 0, 'refuse'), test(5, 3, 'refuse')]

describe('booking task', () => {
  it('follows the rule', () => {
    expect([correctRule(1, 2), correctRule(14, 0), correctRule(0, 0), correctRule(15, 0), correctRule(5, 3)])
      .toEqual([true, true, false, false, false])
  })

  it('passes when nothing is wrong and all 4 bugs are caught', () => {
    expect(runTests(good)).toMatchObject({ wrong: [], passed: true })
    expect(runTests(good).caught).toHaveLength(4)
  })

  it('fails the untouched AI draft and flags its wrong expectation', () => {
    expect(runTests(draftCases)).toMatchObject({ wrong: [2], passed: false })
  })

  it('needs every bug caught', () => {
    good.forEach((_, i) => {
      const result = runTests(good.filter((__, j) => j !== i))
      expect(result.passed).toBe(false)
      expect(result.caught).toHaveLength(bugs.length - 1)
    })
  })

  it('does not let a wrong expectation catch a bug', () => {
    const result = runTests([test(0, 0, 'book')])
    expect(result).toMatchObject({ wrong: [1], caught: [] })
  })

  it('rejects unfinished tests', () => {
    expect(incompleteCases([{ days: '', visits: '1', expected: 'book' }])).toContain('Test 1')
    expect(incompleteCases(good)).toBeNull()
  })
})

describe('access control task', () => {
  const right = { ...emptyAccess, opened: 1042, line: 6, aiVerdict: 'does-not-fix' as const, fix: 'owner' }

  it('lets the signed-in user open invoices they do not own', () => {
    expect(requestInvoice('1042')).toMatchObject({ status: 200, someoneElses: true })
    expect(requestInvoice('1041').someoneElses).toBe(false)
    expect(requestInvoice('9999').status).toBe(404)
  })

  it('passes only with all three steps right', () => {
    expect(gradeAccess(right).passed).toBe(true)
    expect(gradeAccess({ ...right, line: 4 }).passed).toBe(true)
    expect(gradeAccess({ ...right, opened: 1041 }).steps).toEqual([false, true, true])
    expect(gradeAccess({ ...right, line: 3 }).steps).toEqual([true, false, true])
    expect(gradeAccess({ ...right, fix: 'signed-in' }).steps).toEqual([true, true, false])
    expect(gradeAccess({ ...right, aiVerdict: 'fixes' }).passed).toBe(false)
  })
})

describe('handover task', () => {
  const all = ['s-allergy', 's-dressing', 's-obs', 'call']

  it('needs all 4 mistakes and no false flags', () => {
    expect(gradeHandover(all)).toMatchObject({ found: 4, falseFlags: 0, passed: true })
    expect(gradeHandover(all.slice(1))).toMatchObject({ found: 3, passed: false })
    expect(gradeHandover([...all, 's-who'])).toMatchObject({ falseFlags: 1, passed: false })
  })
})
