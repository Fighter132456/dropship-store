import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// faq-content.ts imports through the "@/" alias, which node --test cannot resolve: the rule is checked in the source.
test("a store of files asks how the file arrives, not how long delivery takes", () => {
  const src = readFileSync(new URL("./faq-content.ts", import.meta.url), "utf8");
  const q = src.match(/id: "delivery",\s*question: ([^\n]+),\n/)?.[1] ?? "";
  assert.match(q, /digital_only\s*\?\s*"Jak dostanę plik po zapłacie\?"\s*:\s*"Jak długo trwa dostawa\?"/);
});
