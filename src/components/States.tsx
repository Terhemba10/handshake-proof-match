export function Loading() {
  return (
    <div className="cards" role="status">
      <span className="sr-only">Loading your matches</span>
      {[1, 2, 3].map((n) => (
        <div key={n} className="skeleton" />
      ))}
    </div>
  )
}

interface MessageProps {
  title: string
  body: string
  action?: { label: string; run: () => void }
  alert?: boolean
}

export function Message({ title, body, action, alert }: MessageProps) {
  return (
    <div className="message" role={alert ? 'alert' : 'status'}>
      <h2>{title}</h2>
      <p className="muted">{body}</p>
      {action && (
        <button type="button" className="btn secondary" onClick={action.run}>
          {action.label}
        </button>
      )}
    </div>
  )
}
