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
    const block = readFileSync(join(root, slug, "theme.ts"), "utf8").split("colors: {")[1]?.split("}")[0] ?? "";
    // a whole line of the colors block, so cta_primary and comments never pass for a colour
    const colour = (name: string) => {
      const line = block.split("\n").map((l) => l.trim()).find((l) => l.startsWith(name + ": "));
      const value = line?.split('"')[1] ?? "";
      assert.ok(value.length === 7 && value.startsWith("#"), slug + ": colors." + name + " is a six-digit hex in theme.ts");
      return value;
    };
    const [background, text, primary] = [colour("background"), colour("text"), colour("primary")];
    assert.ok(light(background) > 0.6 && contrast(background, text) >= 4.5, slug + ": the page background must be light and its text readable");
    assert.ok(contrast(primary, "#ffffff") >= 4.5 && contrast(primary, background) >= 4.5, slug + ": colors.primary reads on the background and under white text");
  }
});
