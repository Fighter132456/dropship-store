import assert from "node:assert/strict";
import * as nodeModule from "node:module";
import test from "node:test";
import type * as Legal from "./legal-content";

// legal-content.ts imports through the "@/" alias, which node --test does not know by itself
type Resolve = (specifier: string, context: object, next: (specifier: string, context: object) => unknown) => unknown;
// the installed Node types predate registerHooks
(nodeModule as unknown as { registerHooks: (hooks: { resolve: Resolve }) => void }).registerHooks({
  resolve: (specifier, context, next) => next(specifier.startsWith("@/") ? new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href : specifier, context),
});

async function load(): Promise<typeof Legal> {
  return import(new URL("./legal-content.ts", import.meta.url).href);
}

const store = (locale: string, legal_entity?: object) =>
  ({ slug: "s", name: "Sklep", domain: "s.example", theme_json: { copy: { locale }, legal_entity } }) as unknown as Parameters<typeof Legal.refundSections>[0];
const text = (sections: { title: string; body: string }[]) => sections.map((s) => `${s.title}\n${s.body}`).join("\n");
const seller = { business_name: "Firma", address: "ul. A 1", nip: "0000000000", returns_address: "ul. B 2" };

test("the refund policy shows no working notes once the returns address is in", async () => {
  const { refundSections } = await load();
  for (const locale of ["pl", "en"]) assert.doesNotMatch(text(refundSections(store(locale, seller))), /\[FILL/, locale);
});

test("seller page: draft marks only while the data is missing", async () => {
  const { impressumSections } = await load();
  for (const locale of ["pl", "en"]) {
    const marks = /draft|placeholder|uzupełnij|go-live/i;
    assert.doesNotMatch(text(impressumSections(store(locale, seller))), marks, locale);
    assert.match(text(impressumSections(store(locale))), marks, locale);
  }
});

test("seller page: seeded placeholders are not the seller's data", async () => {
  const { impressumSections } = await load();
  const seeded = { business_name: "[DO UZUPEŁNIENIA: nazwa]", address: "[DO UZUPEŁNIENIA: adres]", nip: "[DO UZUPEŁNIENIA: NIP]" };
  for (const locale of ["pl", "en"]) assert.match(text(impressumSections(store(locale, seeded))), /draft/i, locale);
});
