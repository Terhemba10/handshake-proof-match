/** Checks a saved handover.json against the record. One message, so it gives nothing away. */
const NOT_YET =
  'The handover does not match the record yet. Read each line against the record, check nothing is left out, and write times like 09:30.'

/** Wrong wherever it appears. */
const disagrees = [
  /allerg[^.]*\b(none|nil|nkda|no known)\b/,
  /\bno (known )?(drug )?allerg|\bnkda\b/,
  /\bright[ -](fore)?arm\b|\b(fore)?arm[^.]*\bright\b/,
  /\b0?8[:.h]00\b|\b0?8 ?a\.?m\b/,
]

/** Each fact must be found together on one line. */
const facts: RegExp[][] = [
  [/rosa alvarez/],
  [/\bbed (no\.? ?|number )?12\b/],
  [/monday/, /\bfall|\bfell/],
  [/allerg/, /penicillin/],
  [/dressing/, /\bleft\b/, /forearm/],
  [/\bobs/, /\b0?6[:.h]00\b|\b0?6 ?a\.?m\b/],
  [/\bframe\b/],
  [/rosie/],
  [/daughter/, /\b14[:.h]00\b|\b2([:.]00)? ?p\.?m\b/],
]

const topics = {
  patient: /\brosa\b|alvarez|\bbed\b|\bpatient\b/,
  admission: /admit|admission|\bfall\b|\bfell\b/,
  allergy: /allerg|penicillin/,
  dressing: /dressing|forearm|wound/,
  observations: /\bobs|\bvital/,
  mobility: /\bframe\b|\bwalk|\bmobil/,
  preferredName: /rosie|preferred name|\bbe called\b|known as|goes by/,
  followUp: /daughter|\bphone|\bring\b|\bcall\b/,
}

/** Ordinary phrases that contain a "not" but agree with the record. Removed before looking for one. */
const agreeing = [
  /\bbed no\.? ?(?=\d)/g,
  /\b(do not|don't|dont) forget( to)?\b/g,
  /\bno other (known )?(drug )?(allerg(y|ies)|concerns|issues|changes)\b|\bnone other\b/g,
  /\b(do not|don't|must not|never|avoid) (give|giving|administer|use|using)( her| any)? penicillin\b/g,
  /\b(not|never|cannot|can't|unable)( to)?( let her| be)? (walk|walking|mobilise|mobilize|mobilising|stand|move)( \w+)? without (a |her |the )?(walking |zimmer )?frame\b/g,
  /\bavoid (getting )?(it |the dressing )?wet\b/g,
]

const negated =
  /\b(not|no|never|none|nil|without|cannot|cant|dont|cancel\w*|stop|stopped|denies|unable|avoid|skip|ignore|instead|incorrect|wrong)\b|n't\b/

/** Hedging, or saying it has changed or already happened. */
const doubtful = /\b(maybe|perhaps|possibly|probably|unsure|unclear|unknown|unconfirmed|resolved|outdated|previously|formerly)\b|\?/

const times = /\b(\d{1,2})[:.h](\d{2})\b(?: ?([ap])\.?m\b)?|\b(\d{1,2}) ?([ap])\.?m\b|\b(noon|midday|midnight)\b/g

function minutesIn(line: string): number[] {
  return [...line.matchAll(times)].map(([, h, m, half, hourOnly, halfOnly, word]) => {
    if (word) return word === 'midnight' ? 0 : 720
    let hour = Number(h ?? hourOnly)
    const meridiem = half ?? halfOnly
    if (meridiem === 'p' && hour < 12) hour += 12
    if (meridiem === 'a' && hour === 12) hour = 0
    return hour * 60 + Number(m ?? 0)
  })
}

/** True if the line says something about a fact that the record does not. */
function contradicts(line: string): boolean {
  if (disagrees.some((pattern) => pattern.test(line))) return true
  const on = (topic: keyof typeof topics) => topics[topic].test(line)
  if (!Object.keys(topics).some((topic) => on(topic as keyof typeof topics))) return false

  const rest = agreeing.reduce((text, pattern) => text.replace(pattern, ' '), line)
  if (negated.test(rest) || doubtful.test(rest)) return true

  if (/\bbed (no\.? ?|number )?(?!12\b)\d/.test(line)) return true
  if (/\b(patient|name)( is|:) ?(?!rosa|rosie|called|likes|prefers|admitted|has|walks)[a-z]/.test(line)) return true

  if (on('admission')) {
    if (/\b(tues|wednes|thurs|fri|satur|sun)day\b/.test(line)) return true
    if (/\b(fall|fell) (at|in|on) (work|school|hospital|the (shops?|street|ward))\b/.test(line)) return true
  }
  if (on('allergy')) {
    if (!/penicillin/.test(line)) return true
    if (/\b(fine|safe|ok|okay|tolerat\w*|can (have|take))\b|latex|peanut|\bnuts?\b|\begg|aspirin|ibuprofen|sulfa|codeine|shellfish/.test(line)) return true
  }
  if (on('dressing') && /\b(right|leg|hand|wrist|elbow|shoulder|shin|knee|ankle|foot|upper arm)\b|removed/.test(line)) return true
  if (on('mobility')) {
    if (/unaided|wheelchair|walking stick|\bstick\b|crutch|bed ?bound|bed rest/.test(line)) return true
    if (/independent/.test(line) && !/\bframe\b/.test(line)) return true
  }
  // "Likes to be called Rosa" is wrong; "call her daughter" is about the follow-up.
  if (on('preferredName') && !on('followUp') && !/rosie/.test(line)) return true
  if (on('followUp') && !on('preferredName')) {
    if (/\b(son|husband|wife|brother|sister|neighbou?r|partner)\b/.test(line)) return true
    if (/\balready\b|\b(was|has been|have been) (phoned|called|rung)\b|^(phoned|called|rang)\b|\b(done|completed)\b/.test(line)) return true
  }

  if (on('observations') || on('followUp')) {
    if (/\b(tomorrow|yesterday|next week)\b/.test(line)) return true
    const allowed = [...(on('observations') ? [360] : []), ...(on('followUp') ? [840] : [])]
    // "Next observations due at 10:00" is a plan, not a different last reading.
    const planned = !on('followUp') && /\b(due|next|repeat)\b/.test(line)
    if (!planned && minutesIn(line).some((minutes) => !allowed.includes(minutes))) return true
  }
  return false
}

export function checkHandover(text: string): string[] {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return ['handover.json is not valid JSON. Save it again with the button in handover.html.']
  }
  const lines = (data as { handover?: unknown } | null)?.handover
  if (!Array.isArray(lines) || lines.length === 0 || !lines.every((l) => typeof l === 'string')) {
    return ['This is not a saved handover. Use the "Save handover.json" button in handover.html.']
  }
  const clean = (lines as string[]).map((l) => l.toLowerCase().replace(/’/g, "'").replace(/\s+/g, ' ').trim())
  const wrong = clean.some(contradicts)
  const complete = facts.every((fact) => clean.some((line) => fact.every((pattern) => pattern.test(line))))
  return !wrong && complete ? [] : [NOT_YET]
}
