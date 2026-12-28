# Proof Match

**Live:** https://handshake-proof-match.vercel.app

A prototype of a feature inside a student job search, built for Handshake's "Build Your Take on a Handshake Feature" mission. All people, companies, jobs, badges and links are made up. It is not a Handshake product and uses no Handshake logo or font files.

## What it does

On each remote or visa-sponsoring job, a student sees three things, in this order:

1. **Can they hire me from here?** Remote from anywhere, sponsors a visa, or needs existing work permission. It does not change work permission law.
2. **My proof for each skill.** Each item is labelled **Account connected**, **Practical task passed**, **Handshake badge** or **Self-added**. A connected account shows the work is yours, not how good you are.
3. **My gap and how to close it.**

Each matched skill has a **Strengthen** button to add a project title and link. It is saved in your browser as **Self-added**, shows on every job that needs the skill and is sent with your application, but it never counts as verified or towards Top match.

Supporting this: a passed practical task counts for every job that needs the skill, for 12 months, and match counts, ranking and the Top match badge update at once. Applying shows exactly which proof will be sent.

## Purpose and assumption

Students outside the usual job markets should be judged on what they can do, not filtered out by location. Location never changes the match score; each job still says honestly whether the employer can hire from where you are.

This assumes Handshake allows accounts from more regions. It does not remove visa, work permission or licence rules. It is student side only: there is no employer side, and "What employers will see" is a preview shown to the student.

## Practical tasks

A **Demo student** switcher (a prototype control, not part of the product) shows three invented students: software, cybersecurity and nursing. Each has their own location, proof, jobs and saved progress.

Each task takes about 10 minutes. It includes a sample AI draft with a deliberate mistake, written for this prototype (there are no AI calls). After passing, the student must write what they used AI for and what they checked. The answers and note are saved with the proof and shown to the employer. Nothing is supervised.

| Task | What it checks | What it does not show |
| --- | --- | --- |
| Automated testing (junior frontend) | Writing test cases for a booking rule that have no wrong expectations and catch 4 broken versions, mostly at the edges. | Writing test code, choosing tools, or testing anything larger than one rule. |
| Access control (cybersecurity) | Opening another user's invoice in a pretend app, finding the line at fault, and rejecting a fix that only checks sign-in. | Finding faults in a real system, or any other kind of weakness. The app is simulated and sends nothing. |
| Handover accuracy (nursing) | Spotting 4 errors or omissions in a handover summary compared with an invented record. | Clinical judgement, diagnosis, treatment or medicines. It is not a clinical assessment and does not replace a licence. |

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

**The app saves what you did, not what it worked out.** When you pass a task, the browser stores the skill, the date, your answers and your note. Every time the screen draws, `withTaskProof` in `src/logic/matching.ts` turns passes that are still in date into proof items, and match counts, ranking and Top match are worked out from that list.

So reuse needs no extra code: any job that asks for the skill sees the same proof. Expiry needs no timer or clean-up: an old pass simply stops being turned into proof. And stored numbers cannot drift out of step, because none are stored. These functions know nothing about the screen or the clock (today's date is passed in), so tests can check what happens a year from now.

Location is not an input to the score. It only decides the hiring line and whether a job is listed.

## Assumptions and what already exists elsewhere

Not new:

- Reusable assessments, for example on Mercor.
- Handshake's work authorization filters and verified skill badges.

What this prototype brings is proof, gaps and hiring eligibility together on the job itself.

Assumptions:

- A skill is matched if one proof item supports it. In a real product, deciding which skills a repo or role supports is the hard part; here it is written by hand.
- Only practical task passes expire. Connected accounts and badges do not in this prototype.
- "Visible to employers" controls discovery by other employers. The employer you apply to receives the listed proof either way.
- Each student has one skill with a practical task.
- The licence lines name real regulators, but the jobs are invented and real requirements need checking for each country.
- Hiring labels would come from the employer and need checking per country.

## Limitations

- **Tasks are not supervised.** Someone else, or an AI, could do them, and the note about AI use is the student's own word.
- **Each task is small and fixed.** Answers can be shared, retries are unlimited, and the feedback after a failed try helps with the next one, most of all in the nursing task.
- **A pass is evidence for an employer to weigh, not a certification.** Employers decide whether to accept it.
- **Ranking by share favours jobs with fewer requirements.** A 4 of 4 job sits above a 5 of 6 one.

## Next steps

- **Harder "Advanced" tasks.** A longer practical task for each skill, so a student can show more than the basics. Employers would decide how much weight to give it.

## How I'd tell if it works

Students apply to more jobs they can actually be hired for, and get more interviews.
