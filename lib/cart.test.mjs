import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addItem, describeOrder, orderFields, qualifiesForBulk, readLines, strictLines, subtotal,
} from "./cart.ts";

const products = {
  hoodie: { name: "Hoodie", category: "hoodies", price: 400, active: true, colors: [{ name: "White" }, { name: "Red" }], sizes: ["M", "L"] },
  cap: { name: "Cap", category: "caps", price: 150, active: true, colors: [{ name: "Black" }], sizes: ["One Size"] },
  old: { name: "Old", category: "caps", price: 10, active: false, colors: [{ name: "Black" }], sizes: ["One Size"] },
};
const lookup = (id) => products[id];
const hoodie = { productId: "hoodie", colour: "White", size: "L", qty: 2 };
const cap = { productId: "cap", colour: "Black", size: "One Size", qty: 1 };

test("totals come from the catalogue, not from the cart line", () => {
  assert.equal(subtotal(strictLines([{ ...hoodie, price: 1, lineTotal: 1 }, cap], lookup)), 950);
});

test("checkout rejects a cart with any bad line", () => {
  for (const bad of [
    { ...hoodie, qty: 0 }, { ...hoodie, qty: -1 }, { ...hoodie, qty: 1.5 }, { ...hoodie, qty: 11 },
    { ...hoodie, qty: "2" }, { ...hoodie, colour: "Gold" }, { ...hoodie, size: "XS" },
    { productId: "old", colour: "Black", size: "One Size", qty: 1 }, { productId: "nope" }, null,
  ]) assert.equal(strictLines([cap, bad], lookup), null);
  assert.equal(strictLines([], lookup), null);
  assert.equal(strictLines([cap, cap], lookup), null);
  assert.equal(strictLines("x", lookup), null);
});

test("a saved cart keeps only what can still be bought", () => {
  assert.equal(readLines([hoodie, { ...cap, colour: "Gone" }], lookup).length, 1);
  assert.deepEqual(readLines({ not: "a list" }, lookup), []);
});

test("adding the same piece raises the quantity, up to the limit", () => {
  assert.deepEqual(addItem([hoodie], { ...hoodie, qty: 1 }), [{ ...hoodie, qty: 3 }]);
  assert.equal(addItem([{ ...hoodie, qty: 10 }], { ...hoodie, qty: 1 })[0].qty, 10);
  assert.equal(addItem([hoodie], { ...hoodie, colour: "Red" }).length, 2);
});

test("bulk note appears at the advertised quantities", () => {
  assert.equal(qualifiesForBulk(strictLines([hoodie], lookup)), true);
  assert.equal(qualifiesForBulk(strictLines([{ ...hoodie, qty: 1 }, cap], lookup)), false);
});

test("orders read clearly with one or many pieces", () => {
  assert.equal(describeOrder(orderFields(strictLines([hoodie], lookup))), "2 × Hoodie — White, size L");
  assert.equal(
    describeOrder(orderFields(strictLines([hoodie, cap], lookup))),
    "2 × Hoodie (White, L); 1 × Cap (Black, One Size)"
  );
});
