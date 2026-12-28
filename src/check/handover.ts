/** Checks a saved handover.json against the record. One message, so it gives nothing away. */
const NOT_YET =
  'The handover does not match the record yet. Read each line against the record, check nothing is left out, and write times like 09:30.'

const disagrees = [
  /allerg[^.]*\b(none|nil|nkda|no known)\b/,
  /\bno (known )?(drug )?allerg|\bnkda\b/,
  /\bright[ -](fore)?arm\b|\b(fore)?arm[^.]*\bright\b/,
  /\b0?8[:.h]00\b|\b0?8 ?a\.?m\b/,
]

/** Each fact must be found together on one line. */
const facts: RegExp[][] = [
  [/rosa alvarez/],
  [/\bbed 12\b/],
  [/monday/, /\bfall|\bfell/],
  [/allerg/, /penicillin/],
  [/dressing/, /\bleft\b/, /forearm/],
  [/\bobs/, /\b0?6[:.h]00\b|\b0?6 ?a\.?m\b/],
  [/\bframe\b/],
  [/rosie/],
  [/daughter/, /\b14[:.h]00\b|\b2([:.]00)? ?p\.?m\b/],
]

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
  const clean = (lines as string[]).map((l) => l.toLowerCase())
  const wrong = clean.some((line) => disagrees.some((pattern) => pattern.test(line)))
  const complete = facts.every((fact) => clean.some((line) => fact.every((pattern) => pattern.test(line))))
  return !wrong && complete ? [] : [NOT_YET]
}
