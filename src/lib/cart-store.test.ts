import assert from "node:assert/strict";
import test from "node:test";

type CartModule = {
  CART_KEY: string;
  readCartSnapshot: () => unknown;
};

function installWindow(stored: string | null) {
  const g = globalThis as Record<string, unknown>;
  g.window = {};
  g.localStorage = {
    getItem: () => stored,
  };
}

async function load(): Promise<CartModule> {
  // Non-literal specifier: Node needs the .ts extension, tsconfig forbids it in literals.
  const path = "./cart-store.ts";
  return (await import(path)) as CartModule;
}

test("readCartSnapshot returns an array when localStorage holds JSON null", async () => {
  installWindow("null");
  const { readCartSnapshot } = await load();
  const items = readCartSnapshot();
  assert.ok(Array.isArray(items));
  // CartView does items.map(...) — must not throw
  assert.doesNotThrow(() => (items as unknown[]).map((i) => i));
});

for (const raw of ["null", "{}", '"x"', "42"]) {
  // DROPSHIP-STORE-1-2 and 1-4: any stored non-array used to reach CartView
  test(`readCartSnapshot returns a stable empty array for stored value ${raw}`, async () => {
    const { readCartSnapshot } = await load();
    installWindow(raw);
    const first = readCartSnapshot();
    assert.deepEqual(first, []);
    assert.equal(readCartSnapshot(), first);
  });
}

type PaidModule = {
  knownItems: (items: { productId: string; qty: number }[], ids: string[]) => unknown[];
  clearPaidCart: (sessionId: string) => void;
  writeCart: (items: { productId: string; qty: number }[]) => void;
};

test("knownItems drops entries of products the store no longer sells", async () => {
  const { knownItems } = (await load()) as unknown as PaidModule;
  assert.deepEqual(knownItems([{ productId: "a", qty: 1 }, { productId: "gone", qty: 1 }], ["a"]), [{ productId: "a", qty: 1 }]);
});

test("clearPaidCart empties the cart once per paid session", async () => {
  const stored = new Map<string, string>();
  const g = globalThis as Record<string, unknown>;
  g.window = { dispatchEvent: () => true };
  g.localStorage = { getItem: (k: string) => stored.get(k) ?? null, setItem: (k: string, v: string) => void stored.set(k, v) };
  const { clearPaidCart, writeCart } = (await load()) as unknown as PaidModule;
  writeCart([{ productId: "a", qty: 2 }]);
  clearPaidCart("cs_test_1");
  assert.equal(stored.get("dropship-cart"), "[]");
  writeCart([{ productId: "b", qty: 1 }]);
  clearPaidCart("cs_test_1");
  assert.match(stored.get("dropship-cart")!, /"b"/);
});

type QtyModule = {
  withQty: (items: { productId: string; qty: number }[], id: string, qty: number) => { productId: string; qty: number }[];
  addToCart: (id: string, pieces: number, single?: boolean) => number;
};

test("withQty sets, caps and removes a product without touching the others", async () => {
  const { withQty } = (await load()) as unknown as QtyModule;
  const cart = [{ productId: "a", qty: 1 }, { productId: "b", qty: 2 }];
  assert.deepEqual(withQty(cart, "a", 3), [{ productId: "a", qty: 3 }, { productId: "b", qty: 2 }]);
  assert.deepEqual(withQty(cart, "a", 0), [{ productId: "b", qty: 2 }]);
  assert.equal(withQty(cart, "c", 500)[2].qty, 99);
  assert.equal(cart.length, 2);
});

test("addToCart adds pieces; a file stays at one", async () => {
  const stored = new Map<string, string>();
  const g = globalThis as Record<string, unknown>;
  g.window = { dispatchEvent: () => true };
  g.localStorage = { getItem: (k: string) => stored.get(k) ?? null, setItem: (k: string, v: string) => void stored.set(k, v) };
  const { addToCart } = (await load()) as unknown as QtyModule;
  assert.equal(addToCart("x", 3), 3);
  assert.equal(addToCart("x", 2), 5);
  assert.equal(addToCart("file", 1, true), 1);
  assert.equal(addToCart("file", 1, true), 1);
});

test("checkout refuses malformed and oversized carts and drops extra fields", async () => {
  const { parseCheckoutItems } = (await load()) as unknown as { parseCheckoutItems: (raw: unknown) => unknown };
  const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
  for (const bad of ["abc", {}, [null], [5], [{ qty: 1 }], [{ productId: "x", qty: 1 }], [{ productId: id(1), qty: "2" }], [{ productId: id(1), qty: 1.5 }], [{ productId: id(1), qty: 0 }], [{ productId: id(1), qty: 100 }], [{ productId: id(1), qty: 1 }, { productId: id(1), qty: 1 }], Array.from({ length: 101 }, (_, i) => ({ productId: id(i), qty: 1 }))]) {
    assert.equal(parseCheckoutItems(bad), null, JSON.stringify(bad).slice(0, 80));
  }
  assert.deepEqual(parseCheckoutItems([{ productId: id(1), qty: 99, price: 1, role: "admin" }]), [{ productId: id(1), qty: 99 }]);
  assert.deepEqual(parseCheckoutItems([]), []);
});
