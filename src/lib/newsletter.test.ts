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

test("the form names the controller", async () => {
  const { controllerSentence } = await load();
  assert.equal(controllerSentence(store({ business_name: "Firma", address: "ul. A 1" }), true), "Administrator danych: Firma, ul. A 1");
  assert.equal(controllerSentence(store({ business_name: "Firma", address: "ul. A 1" }), false), "Data controller: Firma, ul. A 1");
});
