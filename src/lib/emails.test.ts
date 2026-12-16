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

test("no template, or one that lacks what must be said, means the plain e-mail", async () => {
  const { renderEmail } = await load();
  assert.equal(renderEmail("order", undefined, data), null);
  assert.equal(renderEmail("order", { subject: "x", html: "{{items}}{{total}}" }, data), null);
  // a store that sells files needs the download and the consent in its template
  assert.equal(renderEmail("order", order, { ...data, downloadUrl: "https://s.example/d" }), null);
  assert.equal(renderEmail("signup", { subject: "x", html: "{{confirm_url}}{{seller}}" }, data), null);
});
