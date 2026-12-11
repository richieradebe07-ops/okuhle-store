/**
 * Lay-by math. Run with:
 *
 *   node --test --experimental-strip-types lib/loyalty.test.mjs
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import { layByMonthly } from "./loyalty.ts";

test("lay-by instalments round up to a whole rand", () => {
  assert.equal(layByMonthly(300, 3), 100);
  assert.equal(layByMonthly(100, 3), 34);
});
