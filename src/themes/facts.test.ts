import assert from "node:assert/strict";
import test from "node:test";

type Facts = {
  deliveryRange: (shipping: unknown) => string | null;
  statedReturnDays: (days: unknown) => number | null;
  shippingText: (shipping: unknown) => string | null;
  bareLine: (line: string) => string;
};

async function load(): Promise<Facts> {
  // Non-literal specifier: Node needs the .ts extension, tsconfig forbids it in literals.
  const path = "./facts.ts";
  return (await import(path)) as Facts;
}

test("the delivery range follows the shipping data", async () => {
  const { deliveryRange } = await load();
  assert.equal(deliveryRange({ display_pl: "4-15 dni roboczych (wysyłka z Chin)" }), "4–15 dni roboczych");
  assert.equal(deliveryRange({ display_pl: "Szacowany czas: 7 – 21 dni roboczych po płatności." }), "7–21 dni roboczych");
  assert.equal(deliveryRange({ display_pl: "Dostawa w cenie produktu, orientacyjnie 7–12 dni roboczych." }), "7–12 dni roboczych", "the text the automaton writes");
  assert.equal(deliveryRange({ regions: [{ days_min: 5, days_max: 12 }, { days_min: 7, days_max: 14 }] }), "5–14 dni roboczych");
  // a text without a range wins over regions (the product page shows the text), so the theme claims no number
  assert.equal(deliveryRange({ display_pl: "Termin podajemy przy produkcie.", regions: [{ days_min: 1, days_max: 2 }] }), null);
  assert.equal(deliveryRange(undefined), null);
  assert.equal(deliveryRange({ display_pl: "od 4 do 15 dni roboczych" }), "4–15 dni roboczych");
  assert.equal(deliveryRange({ display_pl: "4—15 dni roboczych" }), "4–15 dni roboczych");
});

test("two ranges in one text are not guessed between", async () => {
  const { deliveryRange } = await load();
  assert.equal(deliveryRange({ display_pl: "Realizacja 1–2 dni roboczych, dostawa 7–15 dni roboczych" }), null);
  assert.equal(deliveryRange({ display_pl: "Polska 5–12 dni roboczych, UE 7–14 dni roboczych" }), null);
});

test("badly typed data claims nothing and breaks no page", async () => {
  const { deliveryRange } = await load();
  assert.equal(deliveryRange({ regions: [{ days_min: null, days_max: 12 }] }), null);
  assert.equal(deliveryRange({ regions: {} }), null);
  assert.equal(deliveryRange({ display_pl: 7 }), null);
});

test("no return window is shown unless the tenant states one of at least 14 days", async () => {
  const { statedReturnDays } = await load();
  assert.equal(statedReturnDays(undefined), null);
  assert.equal(statedReturnDays(7), null);
  assert.equal(statedReturnDays(14), 14);
  assert.equal(statedReturnDays(30), 30);
});

test("the shipping text loses the supplier-card leftovers an older automaton wrote", async () => {
  const { shippingText } = await load();
  assert.equal(shippingText({ display_pl: "Dostawa orientacyjnie 4–9 dni (dane dostawcy)" }), "Dostawa orientacyjnie 4–9 dni");
  assert.equal(shippingText({ display_pl: "4–9 dni roboczych, według karty dostawcy." }), "4–9 dni roboczych.");
  assert.equal(shippingText({ display_pl: "Dostawa w cenie produktu, orientacyjnie 7–12 dni roboczych." }), "Dostawa w cenie produktu, orientacyjnie 7–12 dni roboczych.");
  assert.equal(shippingText({ display_pl: "(dane dostawcy)" }), null);
  assert.equal(shippingText({ display_pl: 7 }), null);
  assert.equal(shippingText(undefined), null);
});

test("a line a page closes with a full stop keeps none of its own", async () => {
  const { bareLine } = await load();
  assert.equal(bareLine("Dostawa w cenie produktu, 4–10 dni."), "Dostawa w cenie produktu, 4–10 dni");
  assert.equal(bareLine("wysyłka z Chin; "), "wysyłka z Chin");
  assert.equal(bareLine("4–10 dni roboczych (z Chin)"), "4–10 dni roboczych (z Chin)");
});
