import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

// slate-400 and slate-500 on slate-100 are below the 4.5:1 that text needs
test("shared files with a slate-100 background use no text lighter than slate-600", () => {
  const failing = ["src/app", "src/components"]
    .flatMap((dir) => readdirSync(dir, { recursive: true, encoding: "utf8" }).map((file) => join(dir, file)))
    .filter((file) => file.endsWith(".tsx"))
    .filter((file) => {
      const source = readFileSync(file, "utf8");
      return /\bbg-slate-100\b/.test(source) && /\btext-slate-[345]00\b/.test(source);
    });
  assert.deepEqual(failing, []);
});
