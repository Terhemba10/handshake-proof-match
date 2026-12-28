export const MAX_BYTES = 100_000

/** Problems that can be seen before reading a file. */
export function fileProblem(wanted: string, file: { name: string; size: number } | null): string | null {
  if (!file) return `Choose your ${wanted} file.`
  const extension = wanted.slice(wanted.lastIndexOf('.'))
  if (!file.name.toLowerCase().endsWith(extension)) {
    return `${file.name} is not a ${extension} file. Choose your ${wanted}.`
  }
  if (file.size === 0) return `${file.name} is empty.`
  if (file.size > MAX_BYTES) return `${file.name} is too big. It should be under 100 KB.`
  return null
}
