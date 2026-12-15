import assert from "node:assert/strict";
import test from "node:test";

type Lookup = {
  resolveTenantLookup: (host: string, param: string | null, cookie?: string | null) => { field: string; value: string } | null;
};

async function load(): Promise<Lookup> {
  // Non-literal specifier: Node needs the .ts extension, tsconfig forbids it in literals.
  const path = "./tenant-lookup.ts";
  return (await import(path)) as Lookup;
}

test("a preview keeps the opened store for calls without ?tenant=", async () => {
  const { resolveTenantLookup } = await load();
  assert.deepEqual(resolveTenantLookup("x-git-branch.vercel.app", "store10", "store4"), { field: "slug", value: "store10" });
  assert.deepEqual(resolveTenantLookup("x-git-branch.vercel.app", null, "store10"), { field: "slug", value: "store10" });
  assert.deepEqual(resolveTenantLookup("x-git-branch.vercel.app", null, null), { field: "slug", value: "store2" });
  assert.deepEqual(resolveTenantLookup("x-git-branch.vercel.app", null, "a'b"), { field: "slug", value: "store2" });
});

test("production goes by the domain, never by the cookie", async () => {
  const { resolveTenantLookup } = await load();
  assert.deepEqual(resolveTenantLookup("store10.fighter132456.pl", null, "store4"), { field: "domain", value: "store10.fighter132456.pl" });
});
