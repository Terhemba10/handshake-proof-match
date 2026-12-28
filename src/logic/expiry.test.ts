import { describe, expect, it } from 'vitest'
import { expiresOn, isExpired, toDateString } from './expiry'

describe('challenge expiry', () => {
  it('expires 12 months after the pass', () => {
    expect(expiresOn('2026-12-28')).toBe('2027-12-28')
    expect(isExpired('2026-12-28', '2027-12-27')).toBe(false)
    expect(isExpired('2026-12-28', '2027-12-28')).toBe(true)
  })

  it('handles a leap day', () => {
    expect(expiresOn('2028-02-29')).toBe('2029-03-01')
  })

  it('writes the local calendar date', () => {
    expect(toDateString(new Date(2027, 0, 5, 23, 59))).toBe('2027-01-05')
  })
})
