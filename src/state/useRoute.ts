import { useEffect, useState } from 'react'

const read = () => window.location.hash.match(/^#\/job\/([\w-]+)$/)?.[1] ?? null

/** The open job lives in the URL, so the phone's Back button closes it. */
export function useRoute() {
  const [jobId, setJobId] = useState(read)

  useEffect(() => {
    const onChange = () => setJobId(read())
    window.addEventListener('popstate', onChange)
    window.addEventListener('hashchange', onChange)
    return () => {
      window.removeEventListener('popstate', onChange)
      window.removeEventListener('hashchange', onChange)
    }
  }, [])

  return {
    jobId,
    open: (id: string) => {
      if (id === read()) return
      history.pushState({ openedHere: true }, '', `#/job/${id}`)
      setJobId(id)
    },
    close: () => {
      // Step back if we added the entry, so Back does not reopen the job.
      if (history.state?.openedHere) {
        history.back()
        return
      }
      history.replaceState(null, '', window.location.pathname + window.location.search)
      setJobId(null)
    },
  }
}
