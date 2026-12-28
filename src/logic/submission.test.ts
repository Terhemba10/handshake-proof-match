import { describe, expect, it } from 'vitest'
import { isHttpsLink, validateDetails } from './submission'

const good = { projectName: 'Booking fixes', description: 'x'.repeat(30), link: 'https://example.github.io/a' }

describe('submission details', () => {
  it('accepts a complete submission', () => {
    expect(validateDetails(good, true)).toEqual({})
  })

  it('needs 30 to 500 characters of description', () => {
    expect(validateDetails({ ...good, description: 'x'.repeat(29) }, true).description).toBeDefined()
    expect(validateDetails({ ...good, description: 'x'.repeat(501) }, true).description).toBeDefined()
    expect(validateDetails({ ...good, description: 'x'.repeat(500) }, true)).toEqual({})
  })

  it('accepts only https links', () => {
    for (const bad of ['http://a.example', 'example.com', 'https://localhost', 'javascript:alert(1)', 'https://a b.com', 'https://user@a.com']) {
      expect(isHttpsLink(bad)).toBe(false)
    }
  })

  it('requires a link only where the task says so, but never accepts a bad one', () => {
    expect(validateDetails({ ...good, link: '' }, true).link).toBeDefined()
    expect(validateDetails({ ...good, link: '' }, false)).toEqual({})
    expect(validateDetails({ ...good, link: 'nope' }, false).link).toBeDefined()
  })
})
