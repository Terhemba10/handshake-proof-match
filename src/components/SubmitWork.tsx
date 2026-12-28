import { useRef, useState, type FormEvent } from 'react'
import { fileProblem } from '../check/files'
import { checkInWorker } from '../check/inWorker'
import type { TaskInfo } from '../data/tasks'
import { toDateString } from '../logic/expiry'
import { DESCRIPTION_MAX, DESCRIPTION_MIN, validateDetails, type Details } from '../logic/submission'
import type { Submission } from '../types'

interface Props {
  task: TaskInfo
  onSave: (submission: Submission) => void
}

/** Choose files, check them, then describe the work. Nothing is saved until the last step. */
export function SubmitWork({ task, onSave }: Props) {
  const [problems, setProblems] = useState<string[]>([])
  const [checking, setChecking] = useState(false)
  const [passed, setPassed] = useState<string[] | null>(null)
  const [details, setDetails] = useState<Details>({ projectName: '', description: '', link: '' })
  const [errors, setErrors] = useState<Partial<Details>>({})
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  const check = async (event: FormEvent) => {
    event.preventDefault()
    setPassed(null)
    const files = task.uploads.map((_, i) => inputs.current[i]?.files?.[0] ?? null)
    const early = task.uploads.flatMap((name, i) => fileProblem(name, files[i]) ?? [])
    if (early.length > 0) return setProblems(early)
    setProblems([])
    setChecking(true)
    try {
      const texts = await Promise.all(files.map((file) => file!.text()))
      const found = await checkInWorker(task.check, texts)
      setProblems(found)
      if (found.length === 0) setPassed(files.map((file) => file!.name))
    } catch {
      setProblems(['The files could not be read. Choose them again.'])
    } finally {
      setChecking(false)
    }
  }

  const save = (event: FormEvent) => {
    event.preventDefault()
    const found = validateDetails(details, task.linkRequired)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return document.getElementById(`detail-${first}`)?.focus()
    onSave({
      projectName: details.projectName.trim(),
      description: details.description.trim(),
      link: details.link.trim(),
      files: passed!,
      passedOn: toDateString(new Date()),
    })
  }

  const field = (name: keyof Details, label: string, help: string) => {
    const shared = {
      id: `detail-${name}`,
      value: details[name],
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': `detail-${name}-help`,
      onChange: (e: { target: { value: string } }) => setDetails({ ...details, [name]: e.target.value }),
    }
    return (
      <div className="field">
        <label htmlFor={shared.id}>{label}</label>
        {name === 'description' ? <textarea rows={4} {...shared} /> : <input type="text" {...shared} />}
        <p id={`detail-${name}-help`} className={errors[name] ? 'small error' : 'small muted'} role={errors[name] ? 'alert' : undefined}>
          {errors[name] ?? help}
        </p>
      </div>
    )
  }

  return (
    <>
      <form className="upload" onSubmit={check}>
        {task.uploads.map((name, i) => (
          <div key={name} className="field">
            <label htmlFor={`file-${name}`}>Your {name}</label>
            <input
              id={`file-${name}`}
              type="file"
              accept={name.slice(name.lastIndexOf('.'))}
              ref={(el) => {
                inputs.current[i] = el
              }}
              onChange={() => {
                // A new file has not been checked yet.
                setPassed(null)
                setProblems([])
              }}
            />
          </div>
        ))}
        <button type="submit" className="btn secondary" disabled={checking}>
          {checking ? 'Checking…' : 'Check my files'}
        </button>
        <div role="alert">
          {problems.length > 0 && (
            <>
              <p className="error">Not yet</p>
              <ul className="bullets">
                {problems.map((problem) => (
                  <li key={problem}>{problem}</li>
                ))}
              </ul>
              <p className="small muted">Nothing was saved, and employers do not see this attempt.</p>
            </>
          )}
        </div>
        <p role="status" className="ok">
          {passed ? 'Automatic checks passed. Describe your work to save it.' : ''}
        </p>
      </form>
      {passed && (
        <form className="details" noValidate onSubmit={save}>
          {field('projectName', 'Project name', 'Up to 80 characters.')}
          {field(
            'description',
            'Description, including how you used AI',
            `${DESCRIPTION_MIN} to ${DESCRIPTION_MAX} characters. Say what you checked yourself. ${details.description.trim().length} so far.`,
          )}
          {field('link', task.linkRequired ? 'Live https link' : 'Live https link (optional)', task.linkHelp)}
          <button type="submit" className="btn">
            Save submission
          </button>
        </form>
      )}
    </>
  )
}
