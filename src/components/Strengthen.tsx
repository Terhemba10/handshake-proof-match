import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { validateProject } from '../logic/project'
import type { AddedProject } from '../types'

interface Props {
  skill: string
  onSave: (project: AddedProject) => void
}

/** An inline form to back a matched skill with one more project. */
export function Strengthen({ skill, onSave }: Props) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [link, setLink] = useState('')
  const [errors, setErrors] = useState<ReturnType<typeof validateProject>>({})
  const [saved, setSaved] = useState(false)
  const id = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  const titleInput = useRef<HTMLInputElement>(null)
  const linkInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) titleInput.current?.focus()
  }, [open])

  const close = () => {
    setOpen(false)
    setTitle('')
    setLink('')
    setErrors({})
    toggle.current?.focus()
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const found = validateProject(title, link)
    setErrors(found)
    if (found.title) titleInput.current?.focus()
    else if (found.link) linkInput.current?.focus()
    else {
      onSave({ skill, title: title.trim(), link: link.trim() })
      setSaved(true)
      close()
    }
  }

  const field = (
    name: 'title' | 'link',
    label: string,
    value: string,
    set: (v: string) => void,
    ref: typeof titleInput,
    placeholder: string,
  ) => (
    <div className="field">
      <label htmlFor={`${id}-${name}`}>{label}</label>
      <input
        id={`${id}-${name}`}
        ref={ref}
        type="text"
        inputMode={name === 'link' ? 'url' : undefined}
        maxLength={name === 'link' ? 300 : 80}
        placeholder={placeholder}
        value={value}
        onChange={(e) => set(e.target.value)}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${id}-${name}-error` : undefined}
      />
      {errors[name] && (
        <p id={`${id}-${name}-error`} className="small error" role="alert">
          {errors[name]}
        </p>
      )}
    </div>
  )

  return (
    <>
      <button
        type="button"
        ref={toggle}
        className="btn secondary strengthen-btn"
        aria-expanded={open}
        onClick={() => {
          setSaved(false)
          if (open) close()
          else setOpen(true)
        }}
      >
        Strengthen<span className="sr-only"> {skill}</span>
      </button>
      <span className="sr-only" role="status">
        {saved ? `Project added to ${skill} as Self-added.` : ''}
      </span>
      {open && (
        <form
          className="strengthen"
          noValidate
          aria-label={`Add a project for ${skill}`}
          onSubmit={submit}
          onKeyDown={(e) => e.key === 'Escape' && close()}
        >
          {field('title', 'Project title', title, setTitle, titleInput, 'Name of your project')}
          {field('link', 'Link', link, setLink, linkInput, 'https://')}
          <p className="small muted">Saved as Self-added. It does not count towards Top match.</p>
          <div className="actions">
            <button type="submit" className="btn">
              Save project
            </button>
            <button type="button" className="btn secondary" onClick={close}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </>
  )
}
