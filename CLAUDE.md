# Proof Match

A prototype of a new feature inside Handshake's student job search. My entry for Handshake's "Build Your Take on a Handshake Feature" mission. It has to work well and look like it belongs in the real product.

## Problem
I've been blocked from jobs because of where I live, even with skills to offer. Handshake already filters by work authorization, so do NOT just build another location filter. Proof Match ranks jobs by what a person can prove they can do, and says plainly whether the employer can hire them from where they are.

## Users
Students and recent graduates anywhere in the world, including those whose proof is mostly class, personal or online projects.

## Scope: one flow, nothing more
No employer side, no login, no chat, no real integrations.

1. Job search page with the usual navigation and a new "Proof Match" tab.
2. Ranked list of remote and visa-sponsoring jobs. Each card: company, title, pay, job type, dates, hiring label, "You match 5 of 6 skills", and a "Top match" badge when earned. A switch, off by default, also shows jobs that need existing work permission.
3. Job detail. For each required skill, show matched or missing, and the proof behind it: GitHub repo, live link, LinkedIn experience, completed mission or certificate. Label each item "Self-added" or "Checked" (account connected or challenge passed), with a short tooltip.
4. "Can they hire me from here?" One clear line per job: Remote from anywhere / Sponsors a visa / Needs existing work permission. Never suggest the feature overrides work permission law.
5. Skill challenge for one missing skill: 3 to 5 questions or a small task, with pass, fail and retry. Passing adds a Checked proof item and updates match count, ranking and badge without reloading.
6. Apply. A review panel showing which proof will be sent, a "Visible to employers" opt-in (off by default), then a confirmation. The card then shows "Applied".

## Matching rules
- A skill is matched if at least one proof item supports it.
- Rank by share of required skills matched, then number of Checked proof items, then newest posting.
- "Top match" = every required skill matched and at least 3 of them have Checked proof.
- Location never changes the skill score. It only drives the hiring label and the switch.
- Put this logic in pure functions with unit tests.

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
- The top software job starts at 5 of 6, so passing the challenge makes it 6 of 6 and earns "Top match".
- No real people, no real profile data, no connections to real GitHub, LinkedIn or Handshake.
- Save challenge results, applications and the visibility choice in localStorage, with a "Reset demo" button.

## How to work
- Start by writing a short plan and file structure, then carry on building without waiting.
- Build the page shell first, then the flow one step at a time.
- After each step, run it, check it in the browser and tell me what to click.
- Ask before creating the GitHub repo, pushing or deploying. Ask before adding dependencies beyond React, TypeScript, Vite and a test runner.
- Tell me if something in this brief is a weak idea, and why.

## Done means
- Tests and build pass, with no console errors.
- The whole flow works by clicking, on desktop and phone width.
- Public GitHub repo "handshake-proof-match" (user Terhemba10), deployed to Vercel or GitHub Pages, opening in a private window without signing in.
- README: what it does and how to run it; AI tools used and my rules for working with an agent; one AI output I kept, changed or threw out, and why; one code design choice and why; assumptions; how I'd tell whether it helps students.
- For the AI-output and working-rules sections, ask me. Don't invent my answers.
- Help me take a cover screenshot, and compare it side by side with a real Handshake screenshot.
- Submission description, under 500 characters including the live link. Start from this:
  "I've been blocked from jobs because of where I live, even with skills to offer. I chose this over another location filter, since Handshake already filters by work authorization. Proof Match ranks remote and visa-sponsoring jobs by proof: GitHub projects, LinkedIn experience and missions. Each job shows your matched skills, the evidence, and whether the employer can hire you from your country."
