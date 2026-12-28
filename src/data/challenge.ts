import type { Challenge } from '../types'

export const challenge: Challenge = {
  skill: 'Automated testing',
  passMark: 3,
  questions: [
    {
      id: 'q1',
      prompt: 'What happens when this test runs?',
      code: "const add = (a, b) => a - b\n\ntest('adds two numbers', () => {\n  expect(add(2, 0)).toBe(2)\n})",
      options: [
        'It fails, because add subtracts',
        'It passes, so this input does not catch the bug',
        'It errors, because add has no return statement',
      ],
      answer: 1,
    },
    {
      id: 'q2',
      prompt: 'A function accepts ages from 18 to 65. Which set of inputs checks its edges best?',
      options: ['20, 30, 40, 50', '17, 18, 65, 66', '0, 100, 1000'],
      answer: 1,
    },
    {
      id: 'q3',
      prompt: 'Your function calls a payment service. What should its unit test usually do?',
      options: [
        'Call the live service so the test is realistic',
        'Skip testing the function',
        'Replace the service with a stand-in that returns known results',
      ],
      answer: 2,
    },
    {
      id: 'q4',
      prompt: 'You find a bug in released code. What is a good first step?',
      options: [
        'Write a test that fails because of the bug, then fix it',
        'Fix it, and add tests later if it comes back',
        'Delete the tests that cover that file',
      ],
      answer: 0,
    },
  ],
}
