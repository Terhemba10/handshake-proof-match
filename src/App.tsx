import { useState } from 'react'
import { ProofMatch } from './components/ProofMatch'
import { SideNav } from './components/SideNav'
import { TopBar } from './components/TopBar'
import { useDemoState } from './state/useDemoState'
import { useRoute } from './state/useRoute'
import type { Student } from './types'

const tabs = ['All jobs', 'Saved', 'Proof Match']

export default function App() {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('Proof Match')
  const demo = useDemoState()
  const route = useRoute()
  const [student, setStudent] = useState<Student>()

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>
        Skip to content
      </a>
      <TopBar student={tab === 'Proof Match' ? student : undefined} query={query} onQuery={setQuery} />
      <div className="frame">
        <SideNav />
        <main id="main" tabIndex={-1}>
          <h1 className="list-only">Jobs</h1>
          <div className="tabs list-only" role="group" aria-label="Job views">
            {tabs.map((name) => (
              <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)}>
                {name}
                {name === 'Proof Match' && <span className="new">New</span>}
              </button>
            ))}
          </div>
          {tab === 'Proof Match' ? (
            <ProofMatch demo={demo} route={route} query={query} onClearQuery={() => setQuery('')} onStudent={setStudent} />
          ) : (
            <p className="message">{tab} is not part of this prototype.</p>
          )}
        </main>
      </div>
      <p className="proto-label">Prototype with made-up data</p>
    </>
  )
}
