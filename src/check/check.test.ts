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

  // [fact, index of its line in `lines`, lines that negate or contradict it]
  const bad: [string, number, string[]][] = [
    ['patient', 0, ['Rosa Alvarez is not in bed 12.', 'Rosa Alvarez, bed 14.', 'Patient is Mary Jones.']],
    ['admission', 1, [
      'Not admitted on Monday after a fall at home.', 'Admitted on Tuesday after a fall at home.',
      'Admitted on Monday after a fall at work.', 'She did not fall at home on Monday.',
    ]],
    ['allergy', 2, [
      'Not allergic to penicillin.', "Penicillin allergy isn't confirmed.", 'Allergy to penicillin resolved.',
      'Penicillin is safe, allergy recorded.', 'Allergic to penicillin and latex.', 'Allergies: latex.',
      'No penicillin allergy.', 'Possible penicillin allergy?',
    ]],
    ['dressing', 3, [
      'No dressing on the left forearm.', 'Dressing on the left forearm removed.', 'Dressing on the left leg.',
      'The dressing is not on the left forearm.',
    ]],
    ['observations', 4, [
      'Observations not taken at 06:00.', 'Observations last taken at 06:00 and again at 09:00.',
      'Observations last taken at 10:00.', 'Observations taken at 06:00 yesterday.',
    ]],
    ['mobility', 5, [
      'Does not walk with a frame.', 'Walks without a frame.', 'Walks unaided, frame by the bed.',
      'No longer needs her frame.', 'Walks with a stick.',
    ]],
    ['preferred name', 6, [
      'Does not like to be called Rosie.', "Don't call her Rosie.", 'Likes to be called Rosa.',
    ]],
    ['follow-up', 7, [
      'Do not phone her daughter at 14:00', 'Don’t phone her daughter at 14:00.', 'No need to phone her daughter at 14:00.',
      'Phone call to daughter at 14:00 cancelled.', 'Never phone her daughter at 14:00.',
      'Daughter was phoned at 14:00.', 'Phone her daughter at 16:00.', 'Phone her son at 14:00.',
      'Phone her daughter at 14:00 tomorrow.',
    ]],
  ]

  it.each(bad)('rejects negated or contradicting lines about the %s', (_fact, index, wrong) => {
    for (const line of wrong) {
      // In place of the right line, and also added next to it.
      expect(check(lines.map((l, i) => (i === index ? line : l))), line).toHaveLength(1)
      expect(check([...lines, line]), `added: ${line}`).toHaveLength(1)
    }
  })

  const natural: [number, string][] = [
    [0, 'Patient: Rosa Alvarez, bed no. 12.'],
    [1, 'Rosa was admitted on Monday following a fall at home.'],
    [2, 'Allergic to penicillin - do not give penicillin.'],
    [2, 'Allergy: penicillin. No other known allergies.'],
    [3, 'Dressing on her left forearm, keep dry and avoid getting it wet.'],
    [4, 'Obs last done at 6am.'],
    [4, 'Observations last taken at 06:00, next due at 10:00.'],
    [5, 'Cannot walk without her frame.'],
    [5, 'Mobilises independently with a walking frame.'],
    [6, 'Prefers to be called Rosie.'],
    [7, "Don't forget to phone her daughter at 14:00 with an update."],
    [7, 'Daughter to be called at 2pm with an update.'],
    [7, 'Please ring her daughter at 14:00.'],
  ]

  it.each(natural)('still passes natural wording (line %i: %s)', (index, line) => {
    expect(check(lines.map((l, i) => (i === index ? line : l)))).toEqual([])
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
