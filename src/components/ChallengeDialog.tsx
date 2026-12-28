import { useEffect, useRef, useState, type FormEvent } from 'react'
import { challenge } from '../data/challenge'
import { jobs } from '../data/jobs'
import { expiresOn, formatDate, toDateString } from '../logic/expiry'
import { gradeChallenge, jobsNeeding } from '../logic/matching'
import { Modal } from './Modal'

interface Props {
  onPass: (skill: string) => void
  onClose: () => void
}

export function ChallengeDialog({ onPass, onClose }: Props) {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState<ReturnType<typeof gradeChallenge> | null>(null)
  const [incomplete, setIncomplete] = useState(false)
  const outcome = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (result) outcome.current?.focus()
  }, [result])

  const needing = jobsNeeding(jobs, challenge.skill)
  const needPermission = needing.filter((job) => job.hiring === 'permission').length

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (Object.keys(answers).length < challenge.questions.length) {
      setIncomplete(true)
      return
    }
    const graded = gradeChallenge(challenge, answers)
    setResult(graded)
    if (graded.passed) onPass(challenge.skill)
  }

  const retry = () => {
    setAnswers({})
    setResult(null)
    setIncomplete(false)
  }

  return (
    <Modal title={`${challenge.skill} challenge`} onClose={onClose}>
      {result ? (
        <>
          <div className="dialog-body" ref={outcome} tabIndex={-1}>
            <h3>{result.passed ? `Passed. Counts for ${needing.length} jobs` : 'Not yet'}</h3>
            <p>
              You got {result.correct} of {result.total}. You need {challenge.passMark} to pass.
            </p>
            <p className="muted">
              {result.passed
                ? `${needing.length - needPermission} of them are remote or visa-sponsoring, and ${needPermission} ${needPermission === 1 ? 'needs' : 'need'} existing work permission. Your matches are updated. This pass counts until ${formatDate(expiresOn(toDateString(new Date())))}.`
                : 'Nothing was added to your profile, and employers do not see this attempt. You can try again.'}
            </p>
          </div>
          <div className="dialog-foot">
            {!result.passed && (
              <button type="button" className="btn secondary" onClick={onClose}>
                Close
              </button>
            )}
            <button type="button" className="btn" onClick={result.passed ? onClose : retry}>
              {result.passed ? 'See my match' : 'Try again'}
            </button>
          </div>
        </>
      ) : (
        <>
          <form id="challenge-form" className="dialog-body" onSubmit={submit}>
            <p className="muted">
              {challenge.questions.length} questions. Get {challenge.passMark} right to add a “Challenge passed” proof item.
            </p>
            {challenge.questions.map((q, i) => (
              <fieldset key={q.id}>
                <legend>
                  {i + 1}. {q.prompt}
                </legend>
                {q.code && <pre>{q.code}</pre>}
                {q.options.map((option, index) => (
                  <label key={option} className="option">
                    <input
                      type="radio"
                      name={q.id}
                      checked={answers[q.id] === index}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: index }))}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </fieldset>
            ))}
            {incomplete && Object.keys(answers).length < challenge.questions.length && (
              <p className="error" role="alert">
                Answer all {challenge.questions.length} questions first.
              </p>
            )}
          </form>
          <div className="dialog-foot">
            <button type="button" className="btn secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" form="challenge-form" className="btn">
              Submit answers
            </button>
          </div>
        </>
      )}
    </Modal>
  )
}
