import assert from "node:assert/strict";
import test from "node:test";

type Sales = { salesClosed: (key: string | undefined, theme: { launched?: unknown } | undefined) => boolean };

async function load(): Promise<Sales> {
  // Non-literal specifier: Node needs the .ts extension, tsconfig forbids it in literals.
  const path = "./sales.ts";
  return (await import(path)) as Sales;
}

test("live money needs a launched store", async () => {
  const { salesClosed } = await load();
  assert.equal(salesClosed("sk_live_x", {}), true);
  assert.equal(salesClosed("rk_live_x", undefined), true);
  assert.equal(salesClosed("sk_live_x", { launched: "true" }), true);
  assert.equal(salesClosed("sk_live_x", { launched: true }), false);
  assert.equal(salesClosed(" sk_live_x", {}), true);
  assert.equal(salesClosed('"sk_live_x"', {}), true);
});

test("test payments stay open", async () => {
  const { salesClosed } = await load();
  assert.equal(salesClosed("sk_test_x", {}), false);
  assert.equal(salesClosed(undefined, {}), false);
});
