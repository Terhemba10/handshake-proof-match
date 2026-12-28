# Proof Match

**Live:** https://handshake-proof-match.vercel.app

A prototype of a feature inside a student job search, built for Handshake's "Build Your Take on a Handshake Feature" mission. All people, companies, jobs, badges, data and example links are made up. It is not a Handshake product and uses no Handshake logo or font files.

## What it does

"Show what you can do, wherever you are." Students outside the usual job markets should be judged on what they can do, not filtered out by location. It is student side only.

There are three jobs, each shown for its own invented student:

| Job | Student | Practical task |
| --- | --- | --- |
| Junior Frontend Engineer | Zawadi Otieno, Nairobi | Fix a booking app and write tests |
| Junior Application Security Analyst | Minh Anh Tran, Da Nang | Find and fix an access control flaw |
| Staff Nurse | Joy Dela Cruz, Iloilo | Correct a drafted handover |

The flow is: **job → task → download → do the work → submit → what employers see.**

1. **The job** answers "Can they hire me from here?" (plus the licence for nursing), then shows proof for each skill and the gap.
2. **The task page** explains the situation, the steps, what you need, how it is checked, what to submit and that AI is allowed. It shows an example of a finished result.
3. **Download starter pack** saves a zip with a START-HERE file, every file needed and a sample AI draft that contains a mistake. No API keys or paid tools.
4. **Submit:** upload the finished files. They are checked in your browser. Nothing is uploaded to a server, because there is none.
5. After passing, add a project name, a description (30 to 500 characters, including how AI was used) and a live https link (optional for nursing).
6. **What employers will see** shows those, "Automatic checks passed", "Live link not checked" and that the task was not supervised. The same card appears when you apply.

A matched skill also has a **Strengthen** button to add a project title and link as **Self-added** proof.

## The tasks

| Task | What you submit | What is checked | What it does not show |
| --- | --- | --- | --- |
| Booking app (frontend) | `booking.js`, `tests.js` | The code follows every booking rule; no test expects something the rules do not say; the tests fail when a rule is broken. | Design, code quality, or testing a larger system. |
| Invoice app (security) | `access.js` | With users and invoices that are not in the pack: customers get their own invoices and nobody gets anyone else's. | Finding flaws in a real system, sign-in itself, or other kinds of weakness. The sign-in is pretend. |
| Ward handover (nursing) | `handover.json` | Every fact in the record is there and nothing disagrees with it. | Clinical judgement. It is not a clinical assessment and does not replace a licence. There is no diagnosis or medicine in it. |

The security task needs Node.js 18 or newer (free). The other two need only a browser. The two coding tasks need a computer.

## Run it

Needs Node 20.19+ or 22.12+.

```
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

Preview the hidden states with `?state=error`, `?state=empty` or `?state=loading`. **Reset demo** clears everything saved in your browser.

## AI tools and my rules for working with an agent

- **Claude:** idea shaping and the brief.
- **Claude Code:** building.

My rules for working with an agent:

- It asks before publishing, pushing or adding unplanned dependencies.
- It tells me when something in my brief is weak.
- I click through the result myself.
- It never invents my answers.

## One AI output I threw out

The AI suggested naming the feature "Open Door". I rejected it because it didn't say what the feature does, and chose "Proof Match".

## One code design choice

**Each check is a plain function that takes the file text and returns a list of problems.** `checkBooking`, `checkAccess` and `checkHandover` in `src/check/` know nothing about the screen. An empty list means a pass.

So the tests can run the real starter files and good and bad solutions through the same code the app uses. In the browser, `src/check/inWorker.ts` runs those functions in a Web Worker: a separate thread that can be stopped after 4 seconds, so a loop that never ends cannot freeze the page. The messages are deliberately general, so a failed try does not reveal which input catches a bug or which line is wrong.

## Assumptions

- Handshake would allow accounts from more regions. This does not remove visa, work permission or licence rules.
- Location never changes the skill match.
- A skill is matched if one proof item supports it. In a real product, deciding which skills a repo or role supports is the hard part; here it is written by hand.
- Only task passes expire, after 12 months.
- The licence line names a real regulator, but the job is invented and real requirements need checking.

Not new: reusable assessments (for example on Mercor) and Handshake's work authorization filters and verified skill badges. What this brings is proof, the gap and hiring eligibility together on the job, with a task that produces something an employer can open.

## Limits

- **Tasks are not supervised.** Someone else, or an AI, could do them, and the description is the student's own word.
- **The checks can be read or bypassed.** They run in the student's browser and the source is public. A real product would check on a server.
- **The checks are narrow.** The handover check looks for words and times. It rejects common ways of negating or contradicting a fact, but it does not understand sentences, so an unusual but correct phrasing can fail and a cleverly worded wrong one can pass.
- **Links are not checked.** Only their shape (https and a domain) is validated.
- **Retries are unlimited.**
- **A pass is evidence for an employer to weigh, not a certification.**

## Next steps

- Run checks on a server, and open the live link.
- Harder "Advanced" tasks, so a student can show more than the basics.

## How I'd tell if it works

Students apply to more jobs they can actually be hired for, and get more interviews.
