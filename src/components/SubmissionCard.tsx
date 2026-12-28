import type { Submission } from '../types'
import { ProofBadge } from './ProofBadge'

interface Props {
  submission: Submission
  /** An illustration only: no badge to focus, no link to follow. */
  example?: boolean
}

/** Exactly what an employer is shown for a passed task. */
export function SubmissionCard({ submission, example }: Props) {
  const { projectName, description, link, files } = submission
  return (
    <div className="submission">
      {example && <span className="tag example">Example</span>}
      <div className="proof-head">
        <strong>{projectName}</strong>
        {example ? <span className="badge verified">Practical task passed</span> : <ProofBadge verifiedBy="task" />}
      </div>
      <p className="small quote">{description}</p>
      {link && (
        <p className="small address">
          {example ? link : (
            <a href={link} target="_blank" rel="noopener noreferrer">
              {link}
            </a>
          )}
        </p>
      )}
      <ul className="facts small">
        <li>Automatic checks passed ({files.join(', ')})</li>
        <li>{link ? 'Live link not checked' : 'No live link given'}</li>
        <li>This task was not supervised</li>
      </ul>
    </div>
  )
}
