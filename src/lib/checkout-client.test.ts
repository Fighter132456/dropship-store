import assert from "node:assert/strict";
import { test } from "node:test";
import type * as Client from "./checkout-client";

async function load(): Promise<typeof Client> {
  // Non-literal specifier: Node needs the .ts extension, tsconfig forbids it in literals.
  const path = "./checkout-client.ts";
  return (await import(path)) as typeof Client;
}

function fake(status: number, body: unknown) {
  const sent: { url: string; body: unknown }[] = [];
  const opened: string[] = [];
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    sent.push({ url, body: JSON.parse(String(init.body)) });
    return new Response(JSON.stringify(body), { status });
  }) as typeof fetch;
  (globalThis as { window?: unknown }).window = { location: { assign: (to: string) => opened.push(to) } };
  return { sent, opened };
}

test("sends the pieces and opens the payment page", async () => {
  const { startCheckout } = await load();
  const { sent, opened } = fake(200, { url: "https://checkout.stripe.com/c/x" });
  await startCheckout([{ productId: "p1", qty: 1 }], false, "nie");
  assert.deepEqual(sent, [{ url: "/api/checkout", body: { items: [{ productId: "p1", qty: 1 }], digitalConsent: false } }]);
  assert.deepEqual(opened, ["https://checkout.stripe.com/c/x"]);
});

test("a refusal is thrown with its reason and nothing opens", async () => {
  const { startCheckout } = await load();
  const { opened } = fake(403, { error: "Ten sklep nie przyjmuje jeszcze płatności." });
  await assert.rejects(startCheckout([{ productId: "p1", qty: 1 }], false, "nie"), /nie przyjmuje jeszcze/);
  assert.deepEqual(opened, []);
  fake(200, {});
  await assert.rejects(startCheckout([], false, "nie"), /^Error: nie$/);
});

test("no connection or a page instead of JSON gives the store's own words, not the browser's", async () => {
  const { startCheckout } = await load();
  fake(200, {});
  globalThis.fetch = (async () => Promise.reject(new TypeError("Failed to fetch"))) as typeof fetch;
  await assert.rejects(startCheckout([], false, "nie"), /^Error: nie$/);
  globalThis.fetch = (async () => new Response("<html>502</html>", { status: 502 })) as typeof fetch;
  await assert.rejects(startCheckout([], false, "nie"), /^Error: nie$/);
});
