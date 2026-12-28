import type { CheckId } from './run'

const TIME_LIMIT_MS = 4000

/** Runs the check in a Web Worker, which is stopped if it takes too long. */
export function checkInWorker(id: CheckId, files: string[]): Promise<string[]> {
  return new Promise((resolve) => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
    const token = crypto.randomUUID()
    const finish = (problems: string[]) => {
      clearTimeout(timer)
      worker.terminate()
      resolve(problems)
    }
    const timer = setTimeout(
      () => finish(['The check took too long and was stopped. Look for a loop that never ends.']),
      TIME_LIMIT_MS,
    )
    worker.onmessage = (event) => {
      // Only the checker knows the token, so uploaded code cannot send its own result.
      if (event.data?.token === token) finish(event.data.problems)
    }
    worker.onerror = () => finish(['The files could not be checked. Look for errors in your code and try again.'])
    worker.postMessage({ id, files, token })
  })
}
