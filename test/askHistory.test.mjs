import test from "node:test"
import assert from "node:assert/strict"
import { answeredHistory, closeCutOff } from "../dist/workbench/FloatingAssistant.js"

const welcome = { role: "assistant", text: "Ask me", welcome: true }
const q = (text) => ({ role: "user", text })
const a = (text) => ({ role: "assistant", text })

test("a question the page closed on says its answer was cut off", () => {
  const back = closeCutOff([welcome, q("Heat in 2012?")])
  assert.equal(back.length, 3)
  assert.equal(back[2].role, "assistant")
  assert.match(back[2].text, /cut off/)
})

test("an answered chat, or an empty one, comes back as it was", () => {
  for (const messages of [[welcome], [welcome, q("one"), a("1")], []]) assert.deepEqual(closeCutOff(messages), messages)
})

test("the next question takes along only questions with their answers", () => {
  const answered = [q("one"), a("1")]
  assert.deepEqual(answeredHistory([welcome, ...answered]), answered)
  assert.deepEqual(answeredHistory([...closeCutOff([welcome, ...answered, q("two")])]), answered)
  assert.deepEqual(answeredHistory([welcome, ...answered, q("still waiting")]), answered)
})
