import frontendStart from './frontend/START-HERE.txt?raw'
import frontendIndex from './frontend/index.html?raw'
import frontendApp from './frontend/app.js?raw'
import frontendBooking from './frontend/booking.js?raw'
import frontendTests from './frontend/tests.js?raw'
import frontendRunner from './frontend/test-runner.js?raw'
import frontendTestPage from './frontend/test.html?raw'
import frontendDraft from './frontend/AI-DRAFT.md?raw'
import securityStart from './security/START-HERE.txt?raw'
import securityServer from './security/server.js?raw'
import securityAccess from './security/access.js?raw'
import securityData from './security/data.js?raw'
import securityRequest from './security/request.js?raw'
import securityDraft from './security/AI-DRAFT.md?raw'
import nursingStart from './nursing/START-HERE.txt?raw'
import nursingPage from './nursing/handover.html?raw'

export interface Pack {
  /** Name of the zip and of the folder inside it. */
  folder: string
  files: { name: string; text: string }[]
}

const pack = (folder: string, files: Record<string, string>): Pack => ({
  folder,
  files: Object.entries(files).map(([name, text]) => ({ name, text })),
})

export const packs = {
  booking: pack('booking-task', {
    'START-HERE.txt': frontendStart,
    'index.html': frontendIndex,
    'app.js': frontendApp,
    'booking.js': frontendBooking,
    'tests.js': frontendTests,
    'test-runner.js': frontendRunner,
    'test.html': frontendTestPage,
    'AI-DRAFT.md': frontendDraft,
  }),
  access: pack('invoice-task', {
    'START-HERE.txt': securityStart,
    'server.js': securityServer,
    'access.js': securityAccess,
    'data.js': securityData,
    'request.js': securityRequest,
    'AI-DRAFT.md': securityDraft,
  }),
  handover: pack('handover-task', {
    'START-HERE.txt': nursingStart,
    'handover.html': nursingPage,
  }),
}
