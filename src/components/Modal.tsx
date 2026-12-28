import { useLayoutEffect, useRef, type ReactNode } from 'react'

interface Props {
  title: string
  onClose: () => void
  children: ReactNode
}

/** A native modal dialog, so focus is trapped and Escape closes it. */
export function Modal({ title, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = ref.current!
    const opener = document.activeElement as HTMLElement | null
    dialog.showModal()
    return () => {
      dialog.close()
      // The button that opened the dialog can be gone, e.g. after a passed challenge.
      // Then move to the job title, so the updated result is on screen.
      if (opener?.isConnected && !opener.matches(':disabled')) opener.focus({ preventScroll: true })
      else document.getElementById('detail-title')?.focus()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
    >
      <div className="dialog-head">
        <h2 id="dialog-title">{title}</h2>
        <button type="button" className="link-btn" onClick={onClose}>
          Close
        </button>
      </div>
      {children}
      {/* A modal covers the page, so the label is repeated here. */}
      <p className="proto-label">Prototype with made-up data</p>
    </dialog>
  )
}
