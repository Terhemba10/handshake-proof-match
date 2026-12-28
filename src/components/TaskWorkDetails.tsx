import type { TaskWork } from '../types'

export function TaskWorkDetails({ work }: { work: TaskWork }) {
  return (
    <details className="work">
      <summary>Answers and note</summary>
      <ul>
        {work.answers.map((answer, i) => (
          <li key={i}>{answer}</li>
        ))}
      </ul>
      <p>
        <strong>Student’s note:</strong> {work.note}
      </p>
    </details>
  )
}
