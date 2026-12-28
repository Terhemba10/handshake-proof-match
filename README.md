# Proof Match

**Live:** https://handshake-proof-match.vercel.app

A prototype of a feature inside a student job search, built for Handshake's "Build Your Take on a Handshake Feature" mission. All people, companies, jobs and links are made up. It is not a Handshake product and uses no Handshake assets.

## What it does

Proof Match ranks remote and visa-sponsoring jobs by what a student can prove they can do.

- Each job shows the matched and missing skills, with the proof behind each one, labelled **Account connected**, **Challenge passed** or **Self-added**.
- Each job says plainly whether the employer can hire you from where you are. It does not change work permission law.
- A short challenge turns one missing skill into a proof item, and the ranking updates at once.
- Applying shows exactly which proof will be sent.

## Run it

Needs Node 20.19 or newer.

```
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

Preview the hidden states with `?state=error`, `?state=empty` or `?state=loading`. **Reset demo** clears what is saved in your browser.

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

The matching rules are pure functions in `src/logic/matching.ts`, separate from the screens. Passing a challenge only adds a proof item: match counts, ranking and the Top match badge are all recalculated from the proof list, so they are never stored and cannot drift out of step. Location is not an input to the score at all. It only decides the hiring label and whether a job is listed.

## Limitations

- **The quiz is easy to game.** It is four multiple-choice questions with unlimited retries, so answers can be guessed or shared. "Challenge passed" is weak evidence; a small code task would be stronger.
- **Ranking favours short job ads.** Jobs rank by the share of skills matched, so a 4 of 4 job sits above a 5 of 6 one, even though the second asks for, and finds, more.

## Assumptions

- A skill is matched if one proof item supports it. In a real product, deciding which skills a repo or role supports is the hard part; here it is written by hand.
- "Account connected" means the work is the student's, not that its quality was assessed.
- "Visible to employers" controls discovery by other employers. The employer you apply to receives the listed proof either way.
- Only one skill (automated testing) has a challenge.
- Hiring labels would come from the employer and need checking per country.

## How I would tell whether it helps students

Compare students who have Proof Match with students who do not:

- Share of applications that get an employer reply or interview, especially for students outside the US, UK and Canada. This is the main measure.
- Applications to jobs that cannot hire the student. This should fall.
- Share of students who take a challenge after seeing a missing skill, and pass.

Watch for harm: students applying to fewer jobs because a low score put them off, or students with few projects being ranked out of sight.
