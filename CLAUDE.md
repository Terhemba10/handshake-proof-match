# Proof Match

A prototype of a new feature inside Handshake's student job search. My entry for Handshake's "Build Your Take on a Handshake Feature" mission. It has to work well and look like it belongs in the real product.

## Problem
I've been blocked from jobs because of where I live, even with skills to offer. Handshake already filters by work authorization, so do NOT just build another location filter. Proof Match ranks jobs by what a person can prove they can do, and says plainly whether the employer can hire them from where they are.

Students outside the usual job markets should be judged on what they can do, not filtered out by location. Student side only. Above the job list, one line: "Show what you can do, wherever you are." The README says this assumes Handshake allows accounts from more regions, and does not remove visa or licence rules.

## Headline
On each job, a student sees their proof for every required skill, the gap to close, and whether the employer can hire them from where they are. Reusing a passed task is a supporting feature, not the headline.

Not new, so never present as new: reusable assessments (for example on Mercor), and Handshake's work authorization filters and verified skill badges. What this brings is proof, gaps and hiring eligibility together on the job itself.

## Users
Students and recent graduates anywhere in the world, including those whose proof is mostly class, personal or online projects.

## Scope: one flow, nothing more
No employer side, no login, no chat, no AI interview, no new screens, no real integrations or AI calls.

A "Demo student" switcher, labelled as a prototype control, shows three invented students (software, cybersecurity, nursing), each with their own location, proof, jobs (at least 4) and saved progress.

1. Job search page with the usual navigation and a new "Proof Match" tab.
2. Ranked list of remote and visa-sponsoring jobs. Each card: company, title, pay, job type, dates, and at a glance the hiring line and "You match 5 of 6 skills", plus a "Top match" badge when earned. A switch, off by default, also shows jobs that need existing work permission.
3. Job detail leads with three things, in this order:
   - "Can they hire me from here?" One clear line: Remote from anywhere / Sponsors a visa / Needs existing work permission. Never suggest the feature overrides work permission law.
   - My proof for each skill: matched or missing, with GitHub repo, live link, LinkedIn experience, completed mission, certificate or (made-up) Handshake badge. Label each item "Account connected", "Practical task passed", "Handshake badge" or "Self-added", with a short tooltip. A connected account shows the work is yours, not how good you are.
   - My gap and how to close it.
   - Each matched skill has a "Strengthen" button: an inline form for a project title and a valid link. Saved in localStorage as "Self-added", shown on every job needing that skill and in the apply review, never verified and never counting towards "Top match".
4. A practical task for one missing skill, in place of a quiz: job detail -> task -> result -> proof item. One shared component handles the intro, AI draft, result, retry and note. About 10 minutes, works on a phone, not supervised and says so. Each has a "Sample AI draft" with a deliberate mistake, labelled as written for this prototype.
   - After passing, require a note: "Did you use AI? What did you check or change yourself?" Save the answers and note with the "Practical task passed" proof and show them in the apply review.
   - Software (automated testing): edit drafted test cases for the booking rule (1 to 14 days ahead AND fewer than 3 visits that day), up to 8; pass = no wrong expectations and all 4 broken versions caught. Never reveal answers for uncaught bugs.
   - Cybersecurity (access control): simulated invoice app, nothing sent; open someone else's invoice, pick the line at fault, reject the sign-in-only AI fix and pick the right one; all three to pass.
   - Nursing (handover accuracy): find 4 errors or omissions with no false flags. No diagnosis, treatment or medicine doses. Say it checks attention to records, is not a clinical assessment and does not replace a licence. Every nursing job shows the licence needed under "Can they hire me from here?".
5. A passed task counts for every job needing that skill (at least 3 jobs per student) and updates match counts, ranking and "Top match" without reloading. After saving, show "Passed. Counts for N jobs", N calculated from the data, and a "What employers will see" preview with the task, the student's work and their note. Each pass shows its date and expires after 12 months. "Reset demo" clears all students.
6. Apply. A review panel showing which proof will be sent, a "Visible to employers" opt-in (off by default), then a confirmation. The card then shows "Applied".

## Matching rules
- A skill is matched if at least one proof item supports it.
- Rank by share of required skills matched, then number of verified proof items (account connected, practical task passed or Handshake badge), then newest posting.
- "Top match" = every required skill matched and at least 3 of them have verified proof.
- Location never changes the skill score. It only drives the hiring label and the switch.
- Put this logic in pure functions with unit tests, including reuse, job count, expiry, ranking and reset.

## Layout
`reference/mission-sketch.png` is the mission's simplified sketch, not the real Handshake design.
- Top bar: lime square "h" mark, wide search bar, round profile avatar.
- Below it: left navigation, main content on the right.
- Proof Match is the one changed area in the main content, with job cards. Don't copy the dashed outline or question mark; those are placeholders.
- A dark rounded "Prototype with made-up data" label with a lime dot, bottom left, on every screen.

## Design
- Real Handshake screenshots, if I add any to `reference/`, win over the sketch and over this file.
- Light mode.
- Text #121212, secondary text rgba(18,18,18,0.7), primary buttons #04191B with white text, links #1569E0, white background, thin light-grey dividers. Accent lime about #D3FB52 (estimated).
- Handshake uses Noi Grotesk. Don't download their font or logo files; use a close free grotesque and a simple placeholder mark.
- Buttons and cards 8px radius, small elements 4px, body text 14-15px.
- Works on a phone: one column, job detail opens full screen.
- Loading, empty and error states, plus a hidden way to preview the error state.
- Keyboard accessible, visible focus, good contrast, labels on all controls.

## Mock data
- React + TypeScript + Vite, no backend, typed data in separate files.
- One invented student based outside the US, UK and Canada.
- At least 8 jobs from invented companies, mixing all three hiring labels and different match levels.
- The top software job starts at 5 of 6, so passing the practical task makes it 6 of 6 and earns "Top match".
- No real people, no real profile data, no connections to real GitHub, LinkedIn or Handshake.
- Save task results, applications and the visibility choice in localStorage, with a "Reset demo" button that clears everything.

## How to work
- Start by writing a short plan and file structure, then carry on building without waiting.
- Build the page shell first, then the flow one step at a time.
- After each step, run it, check it in the browser and tell me what to click.
- Ask before publishing, pushing or deploying. Vercel is connected to the GitHub repo, so a push to main updates the live site.
- Show the finished app locally and wait for an OK before pushing.
- `reference/` is in .gitignore and must never be committed. Ask before adding dependencies beyond React, TypeScript, Vite and a test runner.
- Tell me if something in this brief is a weak idea, and why.

## Done means
- Tests and build pass, with no console errors.
- The whole flow works by clicking, on desktop and phone width.
- Public GitHub repo "handshake-proof-match" (user Terhemba10), deployed to Vercel (production, connected to the repo), opening in a private window without signing in.
- README: what it does and how to run it; AI tools used (Claude for idea shaping and the brief, Claude Code for building) and my rules for working with an agent; the AI output I threw out ("Open Door"); one code design choice and why, explaining the real code in plain words; assumptions and what already exists elsewhere; what each task checks and its limits; limitations (unsupervised tasks, ranking bias); how I'd tell if it works (more applications to jobs students can be hired for, and more interviews).
- For the AI-output and working-rules sections, ask me. Don't invent my answers.
- Help me take a cover screenshot, and compare it side by side with a real Handshake screenshot.
- Submission description, under 500 characters including the live link:
  "I've been blocked from jobs because of where I live, even with skills to offer. Proof Match shows, on each remote or visa-sponsoring job, the proof behind every required skill, the gap to close, and whether the employer can hire you from your country. Close a gap once and it counts on other jobs too. Handshake already has work authorization filters and skill badges; this brings them together with proof on each job. https://handshake-proof-match.vercel.app"
