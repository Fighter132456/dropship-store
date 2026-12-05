import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

// a store with its own fonts hands them to the shell, or its cart and legal pages fall back to the default font
test("every store with its own fonts registers them for the shared pages", () => {
  const root = join("src", "stores");
  const chrome = readFileSync(join(root, "chrome.ts"), "utf8");
  const slugs = readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory() && existsSync(join(root, e.name, "fonts.ts"))).map((e) => e.name);
  assert.ok(slugs.length >= 2, "the store folders are found");
  for (const slug of slugs) {
    assert.ok(readFileSync(join(root, slug, "fonts.ts"), "utf8").includes("export const fonts = {"), slug + ": fonts.ts exports fonts");
    const imported = chrome.split(/[\r\n]+/).find((line) => line.startsWith("import { fonts as ") && line.includes('"@/stores/' + slug + '/fonts"'))?.split(" ")[4];
    assert.ok(imported, slug + ": chrome.ts imports the fonts");
    const entry = chrome.split(/[\r\n]+/).find((line) => line.trim().startsWith(slug + ":")) ?? "";
    assert.ok(entry.includes("fonts: " + imported), slug + ": the chrome entry passes the fonts");
  }
});
