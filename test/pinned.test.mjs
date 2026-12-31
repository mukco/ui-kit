import { test } from "node:test"
import assert from "node:assert/strict"

const on = {}
const moves = []
let observed
const body = { offsetHeight: 2000 }
globalThis.document = { body, documentElement: { scrollHeight: 2000 }, activeElement: null }
globalThis.window = {
  ontouchstart: null, scrollX: 0, scrollY: 500, innerHeight: 800,
  addEventListener: (name, fn) => { on[name] = fn },
  setTimeout: (...a) => setTimeout(...a), clearTimeout: (t) => clearTimeout(t),
  scrollTo: ({ top }) => moves.push(top),
}
globalThis.requestAnimationFrame = (fn) => fn()
globalThis.ResizeObserver = class { constructor(fn) { observed = fn } observe() {} disconnect() { observed = null } }

const { settlePinned, watchPageHeight } = await import("../dist/primitives/pinned.js")
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

test("a pixel down and back, once for calls close together", async () => {
  settlePinned(); settlePinned()
  await wait(350)
  assert.deepEqual(moves.splice(0), [501, 500])
})

test("a pixel up at the foot of the page, where there is none below", async () => {
  window.scrollY = 1200
  settlePinned()
  await wait(350)
  assert.deepEqual(moves.splice(0), [1199, 1200])
  window.scrollY = 500
})

test("waits for the finger to lift, the page to stop and the keyboard to go", async () => {
  on.touchstart({ touches: [1] })
  settlePinned()
  await wait(350)
  assert.deepEqual(moves, [])
  on.touchend({ touches: [] }); on.scroll()
  document.activeElement = { matches: () => true }
  await wait(450)
  assert.deepEqual(moves, [])
  document.activeElement = null
  await wait(250)
  assert.deepEqual(moves.splice(0), [501, 500])
})

test("settles when the page changes height, and only then", async () => {
  const stop = watchPageHeight()
  observed()
  await wait(350)
  assert.deepEqual(moves, [])
  body.offsetHeight = 900
  observed()
  await wait(350)
  assert.deepEqual(moves.splice(0), [501, 500])
  stop()
})
