// A very small test tool: test(name, fn) and expect(value).toBe(expected).
const results = []

function test(name, fn) {
  try {
    fn()
    results.push({ name, ok: true })
  } catch (error) {
    results.push({ name, ok: false, why: error.message })
  }
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) throw new Error('expected ' + expected + ', got ' + actual)
    },
  }
}
