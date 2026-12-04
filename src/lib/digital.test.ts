import assert from "node:assert/strict";
import test from "node:test";
import type * as Digital from "./digital";

async function load(): Promise<typeof Digital> {
  // Non-literal specifier: Node needs the .ts extension, tsconfig forbids it in literals.
  const path = "./digital.ts";
  return (await import(path)) as typeof Digital;
}

test("only a paid session of this store with a live order downloads", async () => {
  const { downloadRefusal } = await load();
  const ok = { sessionTenant: "a", tenant: "a", paymentStatus: "paid", orderStatus: "paid" };
  assert.equal(downloadRefusal(ok), null);
  assert.equal(downloadRefusal({ ...ok, sessionTenant: "b" }), "not_found");
  assert.equal(downloadRefusal({ ...ok, sessionTenant: undefined }), "not_found");
  assert.equal(downloadRefusal({ ...ok, paymentStatus: "unpaid" }), "unpaid");
  assert.equal(downloadRefusal({ ...ok, paymentStatus: undefined }), "unpaid");
  assert.equal(downloadRefusal({ ...ok, orderStatus: undefined }), "pending");
  assert.equal(downloadRefusal({ ...ok, orderStatus: "refunded" }), "cancelled");
  assert.equal(downloadRefusal({ ...ok, refunded: true }), "cancelled");
  assert.equal(downloadRefusal({ ...ok, paymentStatus: "no_payment_required" }), null);
  assert.equal(downloadRefusal({ ...ok, orderStatus: "cancelled" }), "cancelled");
});

test("a long cart survives the Stripe metadata limit", async () => {
  const { splitMetadata, joinMetadata } = await load();
  const value = JSON.stringify(Array.from({ length: 20 }, (_, i) => ({ productId: `00000000-0000-4000-8000-0000000000${10 + i}`, qty: 1 })));
  const parts = splitMetadata("order_items", value);
  assert.ok(Object.keys(parts).length > 1);
  assert.ok(Object.values(parts).every((p) => p.length <= 500));
  assert.equal(joinMetadata(parts, "order_items"), value);
  assert.equal(joinMetadata({ order_items: "[]" }, "order_items"), "[]");
  assert.equal(joinMetadata(null, "order_items"), "");
});
