/** A minimal zip writer: files are stored uncompressed, which every unzip tool accepts. */
const table = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})

export function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff
  for (const byte of bytes) crc = table[(crc ^ byte) & 0xff] ^ (crc >>> 8)
  return (crc ^ 0xffffffff) >>> 0
}

export function zip(files: { name: string; text: string }[]): Uint8Array<ArrayBuffer> {
  const out: number[] = []
  const directory: number[] = []
  const u16 = (to: number[], n: number) => to.push(n & 255, (n >>> 8) & 255)
  const u32 = (to: number[], n: number) => (u16(to, n & 0xffff), u16(to, n >>> 16))
  const bytes = (to: number[], data: Uint8Array) => data.forEach((b) => to.push(b))
  const encoder = new TextEncoder()
  // A fixed date (1 Jan 2027) keeps the same files producing the same zip.
  const date = ((2027 - 1980) << 9) | (1 << 5) | 1

  for (const file of files) {
    const name = encoder.encode(file.name)
    const data = encoder.encode(file.text)
    const crc = crc32(data)
    const offset = out.length
    // Version, UTF-8 name flag, stored, time, date, checksum, sizes, name length, extra length.
    const shared = (to: number[]) => {
      u16(to, 20), u16(to, 0x0800), u16(to, 0), u16(to, 0), u16(to, date)
      u32(to, crc), u32(to, data.length), u32(to, data.length), u16(to, name.length), u16(to, 0)
    }
    u32(out, 0x04034b50), shared(out), bytes(out, name), bytes(out, data)
    u32(directory, 0x02014b50), u16(directory, 20), shared(directory)
    u16(directory, 0), u16(directory, 0), u16(directory, 0), u32(directory, 0), u32(directory, offset)
    bytes(directory, name)
  }
  const start = out.length
  directory.forEach((b) => out.push(b))
  u32(out, 0x06054b50), u16(out, 0), u16(out, 0), u16(out, files.length), u16(out, files.length)
  u32(out, directory.length), u32(out, start), u16(out, 0)
  return new Uint8Array(out)
}
