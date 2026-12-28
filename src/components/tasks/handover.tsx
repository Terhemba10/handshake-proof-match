import { gradeHandover, record, summary } from '../../logic/tasks/handover'
import { AiDraft } from './AiDraft'
import type { TaskDefinition } from './types'

const caution =
  'This checks attention to records. It is not a clinical assessment and does not replace a licence.'

function Work({ answers, onChange }: { answers: string[]; onChange: (a: string[]) => void }) {
  const box = (id: string, text: string) => (
    <label key={id} className="option">
      <input
        type="checkbox"
        checked={answers.includes(id)}
        onChange={(e) => onChange(e.target.checked ? [...answers, id] : answers.filter((a) => a !== id))}
      />
      <span>{text}</span>
    </label>
  )

  return (
    <>
      <p className="small muted">{caution}</p>
      <section className="step">
        <h3>Patient record (invented)</h3>
        <dl className="record">
          {record.map((r) => (
            <div key={r.id}>
              <dt>{r.label}</dt>
              <dd>{r.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <AiDraft>
        <fieldset>
          <legend>Handover summary: tick each line that is wrong</legend>
          {summary.map((line) => box(line.id, line.text))}
        </fieldset>
      </AiDraft>
      <fieldset>
        <legend>Tick anything in the record that the summary leaves out</legend>
        {record.map((r) => box(r.id, `${r.label} is missing`))}
      </fieldset>
    </>
  )
}

export const handoverTask: TaskDefinition<string[]> = {
  skill: 'Handover accuracy',
  intro: (
    <p>
      Compare an invented patient record with a handover summary. Mark every line that is wrong and
      anything left out.
    </p>
  ),
  passRule: 'All 4 problems found, with nothing else marked.',
  caution,
  initial: [],
  Work,
  incomplete: (flags) => (flags.length === 0 ? 'Mark at least one item before submitting.' : null),
  grade: (flags) => {
    const { found, total, falseFlags, passed } = gradeHandover(flags)
    return {
      passed,
      feedback: [
        `You found ${found} of ${total} problems.`,
        falseFlags === 0
          ? 'None of your marks is a false alarm.'
          : `${falseFlags} of your marks ${falseFlags === 1 ? 'is not a problem' : 'are not problems'}.`,
      ],
      record: [
        ...summary.filter((s) => flags.includes(s.id)).map((s) => `Marked wrong: ${s.text}`),
        ...record.filter((r) => flags.includes(r.id)).map((r) => `Marked missing: ${r.label}, ${r.text}`),
      ],
    }
  },
}
