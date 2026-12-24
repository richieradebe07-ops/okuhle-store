import { test } from "node:test";
import assert from "node:assert/strict";

import { colourFamilies, colourIn, inkOn } from "./colours.ts";
import { products } from "./products.ts";
import { browse } from "./browse.ts";

test("every colour in the shop belongs to exactly one family", () => {
  for (const p of products) {
    for (const c of p.colors) {
      const hits = colourFamilies.filter((f) => f.names.includes(c.name));
      assert.equal(hits.length, 1, `${p.name} in ${c.name}`);
    }
  }
});

test("colourIn finds a matching colourway or nothing", () => {
  const cap = products.find((p) => p.id === "cap");
  assert.equal(colourIn(cap, "blue")?.name, "Royal Blue");
  assert.equal(colourIn(cap, "pink"), undefined);
  assert.equal(colourIn(cap, "made-up"), undefined);
});

test("text on a colour is dark on light and light on dark", () => {
  assert.equal(inkOn("#ebf10f"), "#0b0b0c");
  assert.equal(inkOn("#262f3e"), "#ffffff");
});

test("browse filters by type and colour, and sorts by price", () => {
  const all = browse(products, { type: "all", colour: "all", sort: "featured" });
  assert.deepEqual(all.map((p) => p.id), products.filter((p) => p.active).map((p) => p.id));

  const up = browse(products, { type: "all", colour: "all", sort: "price-up" }).map((p) => p.price);
  assert.deepEqual(up, [...up].sort((a, b) => a - b));

  const pink = browse(products, { type: "all", colour: "pink", sort: "featured" });
  assert.ok(pink.length > 0 && pink.every((p) => colourIn(p, "pink")));
  assert.equal(browse(products, { type: "caps", colour: "pink", sort: "featured" }).length, 0);
});

test("unknown values in a shared link fall back to everything", () => {
  assert.equal(
    browse(products, { type: "nope", colour: "nope", sort: "nope" }).length,
    products.filter((p) => p.active).length
  );
});
