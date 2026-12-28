import type { CheckId } from '../check/run'

export interface TaskInfo {
  check: CheckId
  needsComputer: boolean
  linkRequired: boolean
  linkHelp: string
  situation: string
  steps: string[]
  needs: string[]
  checked: string
  submit: string
  uploads: string[]
  /** Written for the "Example" card. Must not hint at the answers. */
  example: { projectName: string; description: string; link: string }
}

export const tasks: Record<string, TaskInfo> = {
  'lumenfold-frontend': {
    check: 'booking',
    needsComputer: true,
    linkRequired: true,
    linkHelp: 'A public https link to your work, for example GitHub Pages.',
    situation:
      'Installers book site visits in a small web app. Customers report that some bookings go through when they should not, and others are refused when they should be fine.',
    steps: [
      'Download the starter pack and unzip it.',
      'Read START-HERE, then try the booking app.',
      'Fix booking.js so it follows the booking rules.',
      'Add tests to tests.js that would catch the app breaking again.',
      'Open test.html to run your tests.',
      'Put your work online and submit it here.',
    ],
    needs: ['A computer', 'A web browser and a text editor', 'No installs', 'About 20 to 30 minutes'],
    checked:
      'Your files are run in your browser. Done means booking.js follows every booking rule, no test expects something the rules do not say, and your tests would notice if a rule broke.',
    submit: 'booking.js and tests.js, then a project name, a description and a live https link.',
    uploads: ['booking.js', 'tests.js'],
    example: {
      projectName: 'Site visit booking fixes',
      description: 'Fixed the booking rules and added tests. I used an AI assistant to explain the code, then checked each rule myself.',
      link: 'https://example.github.io/site-visits',
    },
  },
  'vellum-appsec': {
    check: 'access',
    needsComputer: true,
    linkRequired: true,
    linkHelp: 'A public https link to your code, for example a GitHub repository.',
    situation:
      'A customer says they could read another company’s invoice. You are asked to confirm it on a copy of the app and fix it before release.',
    steps: [
      'Download the starter pack and unzip it.',
      'Read START-HERE, then start the app on your computer.',
      'Send requests from the terminal and find what should not happen.',
      'Fix access.js.',
      'Restart the app and repeat your requests.',
      'Publish your code and submit it here.',
    ],
    needs: ['A computer', 'A terminal and a text editor', 'Node.js 18 or newer (free)', 'About 20 to 30 minutes'],
    checked:
      'Your access.js is run in your browser with users and invoices that are not in the pack. Done means customers get their own invoices and nobody gets anything from anyone else’s.',
    submit: 'access.js, then a project name, a description and a live https link.',
    uploads: ['access.js'],
    example: {
      projectName: 'Invoice access fix',
      description: 'Reproduced the report and fixed it. I used an AI assistant to review my change, then repeated the requests myself.',
      link: 'https://github.com/example/invoice-fix',
    },
  },
  'ashgrove-ward': {
    check: 'handover',
    needsComputer: false,
    linkRequired: false,
    linkHelp: 'Optional. This task does not need a link.',
    situation:
      'A shift is ending on a medical ward. An AI has drafted the handover for one patient. The next nurse will rely on it, so you check it against the record.',
    steps: [
      'Download the starter pack and unzip it.',
      'Open handover.html by double-clicking it.',
      'Compare each line of the handover with the patient record.',
      'Correct wrong lines and add anything left out.',
      'Press "Save handover.json".',
      'Submit the saved file here.',
    ],
    needs: ['A computer is easiest', 'A web browser', 'No installs', 'About 10 minutes'],
    checked:
      'Your file is compared with the record in your browser. Done means every fact in the record is there and nothing disagrees with it. This checks attention to records. It is not a clinical assessment and does not replace a licence.',
    submit: 'handover.json, then a project name and a description. A link is optional.',
    uploads: ['handover.json'],
    example: {
      projectName: 'Corrected ward handover',
      description: 'Checked a drafted handover against the record and corrected it. I used no AI and read each line against the record.',
      link: '',
    },
  },
}
