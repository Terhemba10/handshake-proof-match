import { describe, expect, it } from 'vitest'
import { packs } from '../packs'
import { fileProblem, MAX_BYTES } from './files'
import { runCheck } from './run'
import { crc32, zip } from './zip'

const file = (check: keyof typeof packs, name: string) => packs[check].files.find((f) => f.name === name)!.text

const starterCode = file('booking', 'booking.js')
const starterTests = file('booking', 'tests.js')
const fixedCode = starterCode
  .replace('daysAhead >= 0 && daysAhead < 14 && visitsThatDay <= 3', 'daysAhead >= 1 && daysAhead <= 14 && visitsThatDay < 3')
  .replace('booking.date === date)', 'booking.date === date && !booking.cancelled)')
const goodTests = `${starterTests}
test('a', () => expect(canBook(0, 0)).toBe(false))
test('b', () => expect(canBook(14, 0)).toBe(true))
test('c', () => expect(canBook(15, 0)).toBe(false))
test('d', () => expect(canBook(5, 3)).toBe(false))
test('e', () => expect(visitsOn([{ date: 'x', cancelled: true }], 'x')).toBe(0))`

describe('booking check', () => {
  const check = (code: string, tests: string) => runCheck('booking', [code, tests])

  it('passes a correct fix with good tests', () => {
    expect(check(fixedCode, goodTests)).toEqual([])
  })

  it('fails the starter files, with no inputs or expected values in the message', () => {
    const problems = check(starterCode, starterTests)
    expect(problems).toHaveLength(2)
    expect(problems.join(' ')).not.toMatch(/\d/)
  })

  it('rejects the mistake in the sample AI draft', () => {
    const draft = file('booking', 'AI-DRAFT.md').split('```js')[1].split('```')[0]
    expect(check(fixedCode, goodTests + draft).join()).toContain('the rules do not say')
  })

  it('needs tests that catch every broken version', () => {
    for (const letter of ['a', 'b', 'c', 'd', 'e']) {
      const without = goodTests.split('\n').filter((l) => !l.startsWith(`test('${letter}'`)).join('\n')
      expect(check(fixedCode, without).join()).toContain('would not notice')
    }
  })

  it('explains wrong and broken files', () => {
    expect(check(starterTests, goodTests)[0]).toContain('could not run')
    expect(check('const x = 1', goodTests)[0]).toContain('right file')
    expect(check('function canBook( {', goodTests)[0]).toContain('could not run')
    expect(check(fixedCode, '// nothing')[0]).toContain('no tests')
    expect(check(fixedCode, 'test(')[0]).toContain('tests.js could not run')
  })
})

describe('access check', () => {
  const starter = file('access', 'access.js')
  const fixed = starter.replace(
    'return { status: 200',
    "if (invoice.ownerId !== user.id) return { status: 404, body: { error: 'Not found' } }\n  return { status: 200",
  )
  const check = (code: string) => runCheck('access', [code])

  it('passes an ownership check and fails the starter', () => {
    expect(check(fixed)).toEqual([])
    expect(check(starter)).toHaveLength(1)
  })

  it('fails the sample AI draft and shortcuts', () => {
    const draft = file('access', 'AI-DRAFT.md').split('```js')[1].split('```')[0]
    expect(check(starter.replace(/if \(!user\).*\n/, draft))).toHaveLength(1)
    // Hard-coding the pack's ids does not work: the check uses other data.
    expect(check(starter.replace('return { status: 200', "if (user.id !== 'u1') return { status: 403, body: {} }\n  return { status: 200"))).toHaveLength(1)
    // Refusing everyone is not a fix.
    expect(check(fixed.replace('!== user.id', '!== null'))).toHaveLength(1)
    // Refusing with the invoice still in the reply is a leak.
    expect(check(fixed.replace("body: { error: 'Not found' } }\n  return { status: 200", 'body: invoice }\n  return { status: 200'))).toHaveLength(1)
  })

  it('explains wrong and broken files', () => {
    expect(check('function (')[0]).toContain('could not run')
    expect(check(file('access', 'data.js'))[0]).toContain('right file')
  })
})

describe('handover check', () => {
  const lines = [
    'Rosa Alvarez, bed 12.', 'Admitted on Monday after a fall at home.', 'Allergies: Penicillin.',
    'Dressing on the left forearm.', 'Observations last taken at 06:00.', 'Walks with a frame.',
    'Likes to be called Rosie.', 'Phone her daughter at 14:00 with an update.',
  ]
  const check = (handover: unknown) => runCheck('handover', [JSON.stringify({ handover })])

  it('passes a corrected handover, however the time is written', () => {
    expect(check(lines)).toEqual([])
    expect(check(lines.map((l) => l.replace('14:00', '2pm')))).toEqual([])
  })

  it('fails the draft and each single mistake, with the same message', () => {
    const draft = file('handover', 'handover.html').split('const draft = [')[1].split(']')[0]
    const draftLines = [...draft.matchAll(/'([^']*)'/g)].map((m) => m[1])
    const message = check(draftLines)
    expect(message).toHaveLength(1)
    const swaps = [['Penicillin', 'none'], ['left', 'right'], ['06:00', '08:00'], [lines[7], '']]
    for (const [from, to] of swaps) expect(check(lines.map((l) => l.replace(from, to)))).toEqual(message)
    // Keeping the wrong line next to the right one is still wrong.
    expect(check([...lines, 'Allergies: none.'])).toEqual(message)
  })

  it('explains wrong and broken files', () => {
    expect(runCheck('handover', ['{oops'])[0]).toContain('not valid JSON')
    expect(runCheck('handover', ['null'])[0]).toContain('not a saved handover')
    expect(check([1, 2])[0]).toContain('not a saved handover')
  })
})

describe('files and zip', () => {
  it('rejects a wrong type, an empty file and a huge file before reading', () => {
    expect(fileProblem('access.js', null)).toContain('Choose')
    expect(fileProblem('access.js', { name: 'photo.png', size: 5 })).toContain('not a .js file')
    expect(fileProblem('access.js', { name: 'access.js', size: 0 })).toContain('empty')
    expect(fileProblem('access.js', { name: 'access.js', size: MAX_BYTES + 1 })).toContain('too big')
    expect(fileProblem('access.js', { name: 'access (1).js', size: 5 })).toBeNull()
  })

  it('writes a zip with the right checksum and file count', () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926)
    const data = zip(packs.booking.files)
    expect([...data.slice(0, 4)]).toEqual([0x50, 0x4b, 0x03, 0x04])
    expect(data[data.length - 12]).toBe(packs.booking.files.length)
  })

  it('puts a START-HERE in every pack, with the AI line', () => {
    for (const pack of Object.values(packs)) {
      expect(pack.files.find((f) => f.name === 'START-HERE.txt')!.text).toContain('Claude Code, ChatGPT, Codex or Gemini')
    }
  })
})
