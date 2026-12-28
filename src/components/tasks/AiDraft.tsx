import type { ReactNode } from 'react'

/** The same label on every task, so a draft is never mistaken for a real AI answer. */
export function AiDraft({ children }: { children: ReactNode }) {
  return (
    <aside className="ai-draft" aria-label="Sample AI draft">
      <p className="ai-label">Sample AI draft</p>
      <p className="small muted">
        Written for this prototype, not by a real AI. It has a deliberate mistake.
      </p>
      {children}
    </aside>
  )
}
