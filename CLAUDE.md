# Proof Match

A prototype of a new feature inside Handshake's student job search. My entry for Handshake's "Build Your Take on a Handshake Feature" mission. It has to work well and look like it belongs in the real product.

## Problem
I've been blocked from jobs because of where I live, even with skills to offer. Handshake already filters by work authorization, so do NOT just build another location filter. Proof Match shows what a person can prove they can do on each job, and says plainly whether the employer can hire them from where they are.

Students outside the usual job markets should be judged on what they can do, not filtered out by location. The README says this assumes Handshake allows accounts from more regions, and does not remove visa or licence rules.

## Headline
On a job, a student sees their proof for every required skill, the gap, and whether the employer can hire them from where they are; then closes the gap by doing real work an employer can look at.

Not new, so never present as new: reusable assessments (for example on Mercor), and Handshake's work authorization filters and verified skill badges.

## Users
Students and recent graduates anywhere in the world, including those whose proof is mostly class, personal or online projects.

## Scope: one flow, nothing more
Student side only. No employer side, no login, no chat, no AI interview, no real integrations or AI calls, no backend.

One flow: job -> task -> download -> do the work -> submit -> what employers see.

1. Job search page with the usual navigation and the "Proof Match" tab.
2. Exactly three jobs: Junior Frontend Engineer, Junior Application Security Analyst, Staff Nurse. Each has its own invented student and says who it is. No other jobs, no student switcher, no work permission switch, no ranking wording.
3. Job detail: "Can they hire me from here?" (Remote from anywhere / Sponsors a visa / Needs existing work permission; never suggest the feature overrides work permission law; nursing shows the licence needed), then proof for each skill (labelled "Account connected", "Practical task passed", "Handshake badge" or "Self-added"), then the gap. Matched skills have a "Strengthen" button that saves a Self-added project.
4. Task page, before the download, in short plain words: the situation at work; numbered steps; what you need; how it is checked and what counts as done; what to submit; and "You can use AI, such as Claude Code, ChatGPT, Codex or Gemini. Say how you used it and what you checked yourself."
5. "What done looks like": a small mock of the finished result and an example of the employer card, labelled "Example". It must not reveal the bugs, the fix or the handover mistakes.
6. "Download starter pack": a real zip with a plain START-HERE (goal, tools, steps, commands, how to check, how to publish free, how to submit) and every file needed. No API keys or paid tools; avoid installs. Each has a "Sample AI draft" with a mistake. No answers inside.
   - Frontend: booking web app with bugs in booking.js, a tests file and a test page that prints on screen and in the console.
   - Security: local invoice app with made-up data and an access control flaw, a console request script and access.js to fix. Plain Node, listening only on the student's computer.
   - Nursing: an HTML file that opens by double-click with an invented record and AI handover; the student saves handover.json. No diagnosis or medicines.
7. Submit: upload the files, checked in the browser, uploaded code in a Web Worker with a time limit, clear errors for wrong or broken files. After a failed check, never reveal which answers were right or which inputs catch a bug. After passing: project name, description (30 to 500 characters, including how AI was used) and a live https link (required for frontend and security, optional for nursing).
8. "What employers will see": those, plus "Automatic checks passed", "Live link not checked" and that the task is unsupervised. A pass expires after 12 months.
9. Apply: a review of the proof that will be sent, a "Visible to employers" opt-in (off by default), then a confirmation. "Reset demo" clears everything.

## Matching rules
- A skill is matched if at least one proof item supports it.
- Location never changes the skill match. It only drives the hiring line.
- Keep the rules in pure functions with unit tests.

## Layout
`reference/mission-sketch.png` is the mission's simplified sketch, not the real Handshake design.
- Top bar: lime square "h" mark, wide search bar, round profile avatar.
- Below it: left navigation, main content on the right.
- Above the job list, one line: "Show what you can do, wherever you are."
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
- React + TypeScript + Vite, typed data in separate files. Starter pack files live in `src/packs/`, checks in `src/check/`.
- Invented people, companies and data only; no real personal details.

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
- Each task works end to end: download the zip, unzip, follow START-HERE, solve, upload, submit.
- README: what it does and how to run it; AI tools used (Claude for idea shaping and the brief, Claude Code for building) and my rules for working with an agent; the AI output I threw out ("Open Door"); one code design choice and why, explaining the real code in plain words; assumptions and what already exists elsewhere; what each task checks and its limits; limitations (unsupervised tasks, checks that run in the browser); how I'd tell if it works (more applications to jobs students can be hired for, and more interviews).
- For the AI-output and working-rules sections, ask me. Don't invent my answers.
- Help me take a cover screenshot, and compare it side by side with a real Handshake screenshot.
- Submission description, under 500 characters including the live link (OUT OF DATE since the three-job change; ask me for new wording before using it):
  "I've been blocked from jobs because of where I live, even with skills to offer. Proof Match shows, on each remote or visa-sponsoring job, the proof behind every required skill, the gap to close, and whether the employer can hire you from your country. Close a gap once and it counts on other jobs too. Handshake already has work authorization filters and skill badges; this brings them together with proof on each job. https://handshake-proof-match.vercel.app"
