import { test } from "node:test";
import assert from "node:assert/strict";

import { customTee, customTeeMessage, layoutPrint } from "./customTee.ts";

const box = { width: 180, height: 110, max: 44 };

test("a short name stays on one line at full size", () => {
  assert.deepEqual(layoutPrint("Zo", box).lines, ["Zo"]);
  assert.equal(layoutPrint("Zo", box).size, 44);
});

test("longer wording wraps and never drops or reorders a word", () => {
  const words = "Beautifully Bold Always";
  const { lines, size } = layoutPrint(words, box);
  assert.ok(lines.length > 1);
  assert.equal(lines.join(" "), words);
  assert.ok(size * lines.length <= box.height);
});

test("one long word shrinks to fit", () => {
  assert.ok(layoutPrint("W".repeat(customTee.maxLetters), box).size < 8);
});

test("the WhatsApp order carries every choice", () => {
  const text = customTeeMessage("OKUHLE", {
    words: "  RICHARD ", colour: { name: "White", hex: "#fff" }, size: "L",
  });
  for (const part of ['"RICHARD"', "White", "Size: L"]) assert.ok(text.includes(part), part);
});
