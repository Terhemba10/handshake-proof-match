import { useState } from 'react'
import {
  aiFix, codeLines, emptyAccess, fixes, gradeAccess, requestInvoice, signedInUser, type AccessAnswers,
} from '../../logic/tasks/invoices'
import { AiDraft } from './AiDraft'
import type { TaskDefinition } from './types'

function Work({ answers, onChange }: { answers: AccessAnswers; onChange: (a: AccessAnswers) => void }) {
  const [response, setResponse] = useState<{ id: string; status: number; body: string } | null>(null)

  const send = () => {
    const id = answers.invoiceId.trim()
    if (!id) return
    const result = requestInvoice(id)
    setResponse({ id, ...result })
    if (result.someoneElses) onChange({ ...answers, opened: Number(id) })
  }

  return (
    <>
      <section className="step">
        <h3>1. Open an invoice that is not yours</h3>
        <p className="small muted">
          A pretend app. Nothing leaves your browser. You are signed in as {signedInUser}. Your
          invoices are 1041 and 1044.
        </p>
        <div className="send">
          <label className="field">
            <span>Invoice number</span>
            <input
              inputMode="numeric"
              maxLength={6}
              value={answers.invoiceId}
              onChange={(e) => onChange({ ...answers, invoiceId: e.target.value })}
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return
                e.preventDefault()
                send()
              }}
            />
          </label>
          <button type="button" className="btn secondary" onClick={send}>
            Send request
          </button>
        </div>
        <div role="status">
          {response && (
            <pre className="wrap">
              GET /invoices/{response.id}
              {'\n'}
              {response.status} {response.body}
            </pre>
          )}
          {answers.opened !== null && (
            <p className="small">You opened invoice {answers.opened}, which belongs to another customer.</p>
          )}
        </div>
      </section>

      <fieldset>
        <legend>2. Select the line at fault</legend>
        {codeLines.map((code, i) => (
          <label key={code} className="option code">
            <input type="radio" name="line" checked={answers.line === i + 1} onChange={() => onChange({ ...answers, line: i + 1 })} />
            <span className="sr-only">Line </span>
            <span className="line-no">{i + 1}</span>
            <code>{code}</code>
          </label>
        ))}
      </fieldset>

      <section className="step">
        <h3>3. Judge the suggested fix, then choose yours</h3>
        <AiDraft>
          <pre className="wrap">{aiFix}</pre>
        </AiDraft>
        <fieldset>
          <legend>Does the suggested fix stop you opening other people’s invoices?</legend>
          {([['fixes', 'Yes'], ['does-not-fix', 'No']] as const).map(([value, label]) => (
            <label key={value} className="option">
              <input type="radio" name="verdict" checked={answers.aiVerdict === value} onChange={() => onChange({ ...answers, aiVerdict: value })} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Which fix would you ship?</legend>
          {fixes.map((fix) => (
            <label key={fix.id} className="option code">
              <input type="radio" name="fix" checked={answers.fix === fix.id} onChange={() => onChange({ ...answers, fix: fix.id })} />
              <code>{fix.code}</code>
            </label>
          ))}
        </fieldset>
      </section>
    </>
  )
}

export const accessTask: TaskDefinition<AccessAnswers> = {
  skill: 'Access control',
  intro: (
    <p>
      A pretend invoice app has an access control fault. Find it from the outside, find it in the code,
      then judge a suggested fix.
    </p>
  ),
  passRule: 'All three steps are right.',
  initial: emptyAccess,
  Work,
  incomplete: (a) =>
    a.line === null || !a.aiVerdict || !a.fix ? 'Finish steps 2 and 3 before submitting.' : null,
  grade: (a) => {
    const { steps, passed } = gradeAccess(a)
    const names = ['Opening someone else’s invoice', 'The line at fault', 'Judging and choosing the fix']
    return {
      passed,
      feedback: steps.map((ok, i) => `Step ${i + 1}, ${names[i].toLowerCase()}: ${ok ? 'right' : 'not yet'}.`),
      record: [
        `Opened invoice ${a.opened}, which belongs to another customer.`,
        `Fault: line ${a.line}, ${codeLines[(a.line ?? 1) - 1].trim()}`,
        'Judged that checking sign-in alone does not fix it.',
        `Chose: ${fixes.find((f) => f.id === a.fix)?.code}`,
      ],
    }
  },
}
