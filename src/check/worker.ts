import { runCheck, type CheckId } from './run'

// Take these before any uploaded code runs, so it cannot swap them or use the network.
const reply = self.postMessage.bind(self)
for (const name of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'importScripts', 'indexedDB', 'caches', 'postMessage']) {
  Object.defineProperty(self, name, { value: undefined, configurable: true })
}

self.onmessage = (event: MessageEvent<{ id: CheckId; files: string[]; token: string }>) => {
  const { id, files, token } = event.data
  reply({ token, problems: runCheck(id, files) })
}
