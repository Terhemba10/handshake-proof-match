import { useEffect, useState } from 'react'

interface Route {
  jobId: string | null
  task: boolean
}

function read(): Route {
  const match = window.location.hash.match(/^#\/job\/([\w-]+)(\/task)?$/)
  return { jobId: match?.[1] ?? null, task: Boolean(match?.[2]) }
}

/** The open job and task page live in the URL, so the phone's Back button works. */
export function useRoute() {
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('popstate', onChange)
    window.addEventListener('hashchange', onChange)
    return () => {
      window.removeEventListener('popstate', onChange)
      window.removeEventListener('hashchange', onChange)
    }
  }, [])

  const go = (jobId: string, task: boolean) => {
    const hash = `#/job/${jobId}${task ? '/task' : ''}`
    if (hash === window.location.hash) return
    history.pushState({ openedHere: true }, '', hash)
    setRoute({ jobId, task })
  }

  /** Step back if we added the entry, so Back does not reopen the page. */
  const back = (fallback: string) => {
    if (history.state?.openedHere) return history.back()
    history.replaceState(null, '', window.location.pathname + window.location.search + fallback)
    setRoute(read())
  }

  return {
    ...route,
    open: (jobId: string) => go(jobId, false),
    openTask: (jobId: string) => go(jobId, true),
    close: () => back(''),
    closeTask: () => back(`#/job/${route.jobId}`),
    home: () => {
      history.replaceState(null, '', window.location.pathname + window.location.search)
      setRoute(read())
    },
  }
}
