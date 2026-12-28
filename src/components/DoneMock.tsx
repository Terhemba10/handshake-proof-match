/** A small picture of a finished result. Invented values that give no answers away. */
export function DoneMock({ check }: { check: 'booking' | 'access' | 'handover' }) {
  return (
    <figure className="mock">
      <span className="tag example">Example</span>
      {check === 'booking' && (
        <div className="mock-row" aria-hidden="true">
          <div className="window">
            <p className="window-bar">Book a site visit</p>
            <p className="fake-input">Visit date</p>
            <p className="fake-btn">Book</p>
            <p className="small ok">Booked.</p>
          </div>
          <div className="window">
            <p className="window-bar">Booking tests</p>
            <p className="small ok">✓ All tests passed</p>
            <span className="bar" />
            <span className="bar short" />
            <span className="bar" />
          </div>
        </div>
      )}
      {check === 'access' && (
        <pre className="terminal" aria-hidden="true">
          {'$ node request.js <your invoice>\n200 { your invoice }\n\n$ node request.js <someone else’s invoice>\nrefused { no invoice data }'}
        </pre>
      )}
      {check === 'handover' && (
        <div className="window" aria-hidden="true">
          <p className="window-bar">Handover: ready to send</p>
          {['', 'short', '', 'short', ''].map((width, i) => (
            <p key={i} className="mock-line">
              <span className="ok">✓</span>
              <span className={`bar ${width}`} />
            </p>
          ))}
        </div>
      )}
      <figcaption className="small muted">
        {check === 'booking' && 'The booking app working, with every test passing.'}
        {check === 'access' && 'Your own invoice opens. Someone else’s is refused.'}
        {check === 'handover' && 'A handover that agrees with the record, ready for the next shift.'}
      </figcaption>
    </figure>
  )
}
