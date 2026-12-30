import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

// No database here: this only guards the migration files. The live check is scripts/smoke-rls-tenant-isolation.ts.
test("the public database roles end with no access to orders", () => {
  const dir = "supabase/migrations";
  const sql = readdirSync(dir).sort().map((f) => readFileSync(`${dir}/${f}`, "utf8")).join("\n");
  assert.match(sql, /REVOKE ALL ON public\.orders, public\.order_items, public\.cj_sync_log FROM anon, authenticated;/);
  for (const policy of ["orders_tenant_read", "order_items_tenant_read", "cj_sync_log_tenant_read"]) {
    assert.ok(sql.lastIndexOf(`DROP POLICY IF EXISTS ${policy} `) > sql.lastIndexOf(`CREATE POLICY ${policy} `), policy);
  }
});
