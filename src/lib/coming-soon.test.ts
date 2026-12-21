import assert from "node:assert/strict";
import test from "node:test";

test("Wkrótce only for a store being built, on its own domain", async () => {
  // Non-literal specifier: Node needs the .ts extension, tsconfig forbids it in literals.
  const path = "./coming-soon.ts";
  const { comingSoon } = await import(path);
  assert.equal(comingSoon("s.example.pl", "s.example.pl", { coming_soon: true }), true);
  assert.equal(comingSoon("S.example.pl:443", "s.example.pl", { coming_soon: true }), true);
  assert.equal(comingSoon("x-git-branch.vercel.app", "s.example.pl", { coming_soon: true }), false); // PR preview
  assert.equal(comingSoon("s.example.pl", "s.example.pl", {}), false); // every store that was live before
  assert.equal(comingSoon("s.example.pl", "s.example.pl", { coming_soon: false }), false);
  assert.equal(comingSoon(null, "s.example.pl", { coming_soon: true }), false);
});
