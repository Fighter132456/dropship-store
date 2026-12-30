import assert from "node:assert/strict";
import test from "node:test";
import type * as Newsletter from "./newsletter";

async function load(): Promise<typeof Newsletter> {
  return import(new URL("./newsletter.ts", import.meta.url).href);
}

const store = (legal_entity?: object) => ({ theme_json: { legal_entity } }) as Parameters<typeof Newsletter.newsletterOpen>[0];

test("no signup form without a named controller", async () => {
  const { newsletterOpen } = await load();
  assert.equal(newsletterOpen(store()), false);
  assert.equal(newsletterOpen(store({ business_name: "Firma" })), false);
  assert.equal(newsletterOpen(store({ business_name: " ", address: "ul. A 1" })), false);
  assert.equal(newsletterOpen(store({ business_name: "Firma", address: "ul. A 1" })), true);
});

test("e-mail address", async () => {
  const { cleanEmail } = await load();
  assert.equal(cleanEmail(" Jan@Example.PL "), "jan@example.pl");
  for (const bad of ["", "jan", "jan@x", "a b@x.pl", "<a@x.pl>", "a@x.pl,b@y.pl", `${"a".repeat(250)}@x.pl`]) assert.equal(cleanEmail(bad), null, bad);
});

test("webhook address follows the order webhook", async () => {
  const { newsletterWebhook } = await load();
  assert.equal(newsletterWebhook("https://n8n.example/webhook/store-order-fulfill"), "https://n8n.example/webhook/store-newsletter");
  assert.equal(newsletterWebhook(undefined), null);
  assert.equal(newsletterWebhook("https://n8n.example/webhook/other"), null);
});

test("a resend cannot slip past the store and day limits", async () => {
  const { SEND_LIMITS } = await load();
  // the limits count one row per address: an address must not be mailed twice inside the longest window
  assert.ok(SEND_LIMITS.againAfterMs >= 24 * 3_600_000);
});

test("one client gets a few tries an hour, others are not affected", async () => {
  const { clientAllowed, SEND_LIMITS } = await load();
  const tries = Array.from({ length: 20 }, (_, i) => clientAllowed("203.0.113.1", 1000 + i));
  assert.equal(tries.filter(Boolean).length, SEND_LIMITS.clientPerHour);
  assert.equal(clientAllowed("203.0.113.2", 2000), true);
  assert.equal(clientAllowed("203.0.113.1", 1000 + 3_600_000 + 20), true);
});

test("no signup form while the seller's data is a seeded placeholder", async () => {
  const { newsletterOpen } = await load();
  const seeded = { business_name: "[DO UZUPEŁNIENIA: nazwa]", address: "[DO UZUPEŁNIENIA: adres]" };
  assert.equal(newsletterOpen({ theme_json: { legal_entity: seeded } } as unknown as Parameters<typeof newsletterOpen>[0]), false);
});
