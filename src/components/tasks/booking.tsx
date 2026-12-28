import { draftCases, incompleteCases, MAX_CASES, runTests, type TestCase } from '../../logic/tasks/booking'
import { AiDraft } from './AiDraft'
import type { TaskDefinition } from './types'

const rule = 'A site visit can be booked if it is 1 to 14 days ahead AND the team has fewer than 3 visits that day.'

function Work({ answers, onChange }: { answers: TestCase[]; onChange: (a: TestCase[]) => void }) {
  const set = (index: number, change: Partial<TestCase>) =>
    onChange(answers.map((c, i) => (i === index ? { ...c, ...change } : c)))

  return (
    <>
      <p className="rule">
        <strong>The rule:</strong> {rule}
      </p>
      <AiDraft>
        <p className="small">
          These tests started as the draft. Fix what is wrong, then add tests until a broken version of
          the rule could not slip through.
        </p>
      </AiDraft>
      {answers.map((c, i) => (
        <fieldset key={i} className="case">
          <legend>Test {i + 1}</legend>
          <label className="field">
            <span>Days ahead</span>
            <input inputMode="numeric" maxLength={3} value={c.days} onChange={(e) => set(i, { days: e.target.value })} />
          </label>
          <label className="field">
            <span>Visits that day</span>
            <input inputMode="numeric" maxLength={3} value={c.visits} onChange={(e) => set(i, { visits: e.target.value })} />
          </label>
          <label className="field wide">
            <span>Expected</span>
            <select value={c.expected} onChange={(e) => set(i, { expected: e.target.value as TestCase['expected'] })}>
              <option value="">Choose</option>
              <option value="book">Can book</option>
              <option value="refuse">Cannot book</option>
            </select>
          </label>
          <button type="button" className="link-btn" onClick={() => onChange(answers.filter((_, j) => j !== i))}>
            Remove<span className="sr-only"> test {i + 1}</span>
          </button>
        </fieldset>
      ))}
      <button
        type="button"
        className="btn secondary"
        disabled={answers.length >= MAX_CASES}
        onClick={() => onChange([...answers, { days: '', visits: '', expected: '' }])}
      >
        Add a test ({answers.length} of {MAX_CASES})
      </button>
    </>
  )
}

export const bookingTask: TaskDefinition<TestCase[]> = {
  skill: 'Automated testing',
  intro: (
    <>
      <p>You have a booking rule and three test cases drafted for it. Edit them so they catch bugs.</p>
      <p className="rule">
        <strong>The rule:</strong> {rule}
      </p>
    </>
  ),
  passRule: 'No test expects the wrong result, and your tests catch all 4 broken versions of the rule.',
  initial: draftCases,
  Work,
  incomplete: incompleteCases,
  grade: (cases) => {
    const result = runTests(cases)
    return {
      passed: result.passed,
      feedback: [
        ...result.wrong.map((n) => `Test ${n} expects the wrong result. Check it against the rule.`),
        `Your tests caught ${result.caught.length} of 4 broken versions.`,
        ...result.caught.map((name) => `Caught: ${name.toLowerCase()}.`),
      ],
      record: [
        ...cases.map((c) => `${c.days} days ahead, ${c.visits} visits: ${c.expected === 'book' ? 'can book' : 'cannot book'}`),
        'Ran against 4 broken versions of the rule and caught all 4.',
      ],
    }
  },
}
