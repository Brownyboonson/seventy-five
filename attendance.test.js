import test from "node:test"
import assert from "node:assert/strict"
import { plan } from "./attendance.js"

test("80% can still miss two classes and stay at 75%", () => {
  const result = plan(40, 32)
  assert.equal(result.status, "safe")
  assert.equal(result.canMiss, 2)
  assert.equal(result.mustAttend, 0)
})

test("exactly 75% cannot miss a class", () => {
  const result = plan(40, 30)
  assert.equal(result.status, "safe")
  assert.equal(result.canMiss, 0)
})

test("50% needs forty more classes, all attended, to reach 75%", () => {
  const result = plan(40, 20)
  assert.equal(result.status, "short")
  assert.equal(result.mustAttend, 40)
  assert.equal((20 + 40) / (40 + 40), 0.75)
})

test("a short run of two classes is enough when the gap is small", () => {
  const result = plan(10, 7)
  assert.equal(result.mustAttend, 2)
  assert.equal((7 + 2) / (10 + 2), 0.75)
})

test("empty and impossible counts are refused", () => {
  assert.equal(plan(0, 0).status, "empty")
  assert.equal(plan(5, 6).status, "invalid")
  assert.equal(plan(4.5, 3).status, "invalid")
  assert.equal(plan(-1, 0).status, "invalid")
})
