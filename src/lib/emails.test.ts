import assert from "node:assert/strict";
import test from "node:test";
import type * as Emails from "./emails";

async function load(): Promise<typeof Emails> {
  return import(new URL("./emails.ts", import.meta.url).href);
}

const order = { subject: "Zamówione: {{product}}", html: '<img src="{{image}}">{{items}}{{total}}{{address}}{{seller}}{{contact}}<a href="{{withdrawal_url}}">z</a>' };
const data: Emails.EmailData = {
  storeName: 'Sklep "X"',
  polish: true,
  product: "Guma <b>",
  image: "https://img.example/a.jpg",
  lines: [{ title: "Guma <script>", qty: 2, cents: 1050 }],
  totalCents: 2100,
  shipping: { name: "<i>Jan</i>", address: { line1: "Długa 1", postal_code: "00-001", city: "Warszawa" } },
  contact: "a@b.pl",
  withdrawalUrl: "https://s.example/refund-policy",
};

test("fields are filled and escaped; no seller data leaves the line empty", async () => {
  const { renderEmail } = await load();
  const mail = renderEmail("order", order, data)!;
  assert.equal(mail.subject, "Zamówione: Guma <b>");
  assert.equal(mail.from_name, "Sklep X");
  assert.match(mail.html, /2 × Guma &#60;script&#62;, 21,00 zł/);
  assert.match(mail.html, /&#60;i&#62;Jan&#60;\/i&#62;, Długa 1, 00-001 Warszawa/);
  assert.doesNotMatch(mail.html, /\{\{|<script|<i>/);
});

test("a link that is not https never gets into the e-mail", async () => {
  const { renderEmail } = await load();
  assert.match(renderEmail("order", order, { ...data, image: "javascript:alert(1)" })!.html, /<img src="">/);
});

test("a Polish store without a usable template gets the default one, with the withdrawal link and no empty fields", async () => {
  const { renderEmail } = await load();
  for (const template of [undefined, { subject: "x", html: "{{items}}{{total}}" }]) {
    const mail = renderEmail("order", template, { ...data, orderNo: "abc" })!;
    assert.equal(mail.subject, 'Potwierdzenie zamówienia abc w sklepie Sklep "X"');
    assert.match(mail.html, /refund-policy[\s\S]*a@b\.pl/);
    assert.doesNotMatch(mail.html, /\{\{|<script/);
  }
  // the store's delivery text is a whole sentence: nothing is put in front of it
  assert.match(renderEmail("order", undefined, { ...data, delivery: "Dostawa w cenie produktu." })!.html, /<p>Dostawa w cenie produktu\.<\/p>/);
  assert.doesNotMatch(renderEmail("order", undefined, data)!.html, /Sprzedawca/);
  assert.match(renderEmail("order", undefined, { ...data, delivery: "4-15 dni", seller: { business_name: "Firma", address: "Adres 1" } })!.html, /<p>Dostawa: 4-15 dni<\/p>[\s\S]*Sprzedawca: Firma, Adres 1/);
  const files = renderEmail("order", order, { ...data, shipping: undefined, downloadUrl: "https://s.example/d" })!;
  assert.match(files.html, /Pobierz pliki/);
  assert.doesNotMatch(files.html, /Adres dostawy/);
  assert.match(renderEmail("signup", undefined, { ...data, confirmUrl: "https://s.example/c", unsubscribeUrl: "https://s.example/u" })!.html, /s\.example\/c[\s\S]*s\.example\/u/);
});

test("in another language no template, or a lacking one, means the plain e-mail", async () => {
  const { renderEmail } = await load();
  const data_en = { ...data, polish: false };
  assert.equal(renderEmail("order", undefined, data_en), null);
  assert.equal(renderEmail("order", { subject: "x", html: "{{items}}{{total}}" }, data_en), null);
  // a store that sells files needs the download and the consent in its template
  assert.equal(renderEmail("order", order, { ...data_en, downloadUrl: "https://s.example/d" }), null);
  assert.equal(renderEmail("signup", { subject: "x", html: "{{confirm_url}}{{seller}}" }, data_en), null);
});

test("the order e-mail carries the withdrawal information itself, in the default and in a store's own template", async () => {
  const { renderEmail } = await load();
  const withdrawal = [{ title: "Jak odstąpić", body: "Wzór:\nJa, [imię i nazwisko] <x>" }];
  const own = { ...order, html: `<body>${order.html}</body>` };
  for (const template of [undefined, own]) {
    const { html } = renderEmail("order", template, { ...data, withdrawal })!;
    assert.match(html, /Jak odstąpić<\/h2>[\s\S]*Wzór:<br>Ja, \[imię i nazwisko\] &#60;x&#62;/);
  }
  assert.match(renderEmail("order", own, { ...data, withdrawal })!.html, /<\/div><\/body>$/);
  assert.doesNotMatch(renderEmail("signup", undefined, { ...data, withdrawal, confirmUrl: "https://s.example/c" })!.html, /Jak odstąpić/);
});
