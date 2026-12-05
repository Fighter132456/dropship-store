import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const light = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: string, b: string) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);

// cart, payment result, legal pages, cookie notice and the shared buttons: text on the background, white on the primary colour
test("every store theme keeps the shared pages readable", () => {
  const root = join("src", "stores");
  const slugs = readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory() && existsSync(join(root, e.name, "theme.ts"))).map((e) => e.name);
  assert.ok(slugs.length >= 4, "the store folders are found");
  for (const slug of slugs) {
    const source = readFileSync(join(root, slug, "theme.ts"), "utf8");
    // the first colour of that name in the file is the theme's own
    const colour = (name: string) => source.split(`${name}: "`)[1]?.slice(0, 7);
    const [background, text, primary] = [colour("background"), colour("text"), colour("primary")];
    for (const c of [background, text, primary]) assert.ok(c === undefined || /^#[0-9a-fA-F]{6}$/.test(c), `${slug}: theme colours are six-digit hex`);
    if (background && text) assert.ok(light(background) > 0.6 && contrast(background, text) >= 4.5, `${slug}: the page background must be light and its text readable`);
    if (primary) assert.ok(contrast(primary, "#ffffff") >= 4.5, `${slug}: white text must read on colors.primary`);
  }
});
