import assert from "node:assert/strict";
import test from "node:test";
import type * as Snippet from "./snippet";

async function load(): Promise<typeof Snippet> {
  // Non-literal specifier: Node needs the .ts extension, tsconfig forbids it in literals.
  const path = "./snippet.ts";
  return (await import(path)) as typeof Snippet;
}

test("a short description comes back unchanged", async () => {
  const { cutSnippet } = await load();
  assert.equal(cutSnippet("Krótki opis produktu.", 155), "Krótki opis produktu.");
  assert.equal(cutSnippet("  Dwa   spacje\nw środku ", 155), "Dwa spacje w środku");
});

test("a long multi-sentence description is cut at the last sentence end that fits", async () => {
  const { cutSnippet } = await load();
  const s1 = "Pierwsze zdanie jest krótkie.";
  const s2 = "Drugie zdanie opisuje produkt i jego zastosowanie.";
  const s3 = "Trzecie zdanie jest bardzo długie i nie powinno się zmieścić w limicie znaków.";
  const max = s1.length + 1 + s2.length + 5;
  assert.equal(cutSnippet(`${s1} ${s2} ${s3}`, max), `${s1} ${s2}`);
});

test("a long single-sentence description is cut at a word boundary, never mid-word", async () => {
  const { cutSnippet } = await load();
  const text = "Składana podstawka pod laptop i tablet ma regulowaną wysokość i nadaje się do domowego biurka oraz do pracy w podróży";
  const max = 60;
  const result = cutSnippet(text, max);
  assert.ok(result.length <= max);
  assert.ok(result.length > 0);
  assert.ok(text.startsWith(result));
  assert.equal(text[result.length], " ", "the cut must fall right before a space");
  assert.doesNotMatch(result, /[\s,;:\-–—]$/);
});

test("when not even one whole word fits, nothing is returned", async () => {
  const { cutSnippet } = await load();
  assert.equal(cutSnippet("supercalifragilistycznie", 5), "");
  assert.equal(cutSnippet("długi tekst", 0), "");
});

test("at the 155-character product limit a short description is unchanged", async () => {
  const { cutSnippet } = await load();
  const short = "Metalowy pierścień-podstawka na telefon w kolorze złotym.";
  assert.equal(cutSnippet(short, 155), short);
});

test("at 155 characters a long multi-sentence description ends on a sentence end, within the limit", async () => {
  const { cutSnippet } = await load();
  const text =
    "Magnetyczny klips na kable pod biurko w wariancie białym. W opakowaniu 6 sztuk. " +
    "Klipsy wykonane są z tworzywa ABS. Mocuje się je na klej, bez gwoździ. " +
    "Trzymają m.in. przewody do ładowarek, kable USB, HDMI i przewody zasilające. " +
    "Według dostawcy klips utrzymuje obciążenie do 2 kg.";
  const result = cutSnippet(text, 155);
  assert.ok(result.length <= 155);
  assert.match(result, /[.!?]$/);
  assert.ok(text.startsWith(result));
});

test("at 155 characters a long single-sentence description is cut before a space, never mid-word", async () => {
  const { cutSnippet } = await load();
  const text =
    "Regulowana, składana i przenośna podstawka pod laptop i tablet z regulowaną wysokością, której konstrukcja pozwala ustawić ekran na wygodnej wysokości przy biurku lub w podróży";
  const result = cutSnippet(text, 155);
  assert.ok(result.length <= 155);
  assert.ok(result.length > 0);
  assert.ok(text.startsWith(result));
  assert.equal(text[result.length], " ", "the cut must fall right before a space");
});
