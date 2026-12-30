import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

const dir = new URL("../../supabase/migrations/", import.meta.url);
const sql = readdirSync(dir).sort().map((f) => readFileSync(new URL(f, dir), "utf8")).join("\n");

test("the public key loses every right to the order tables", () => {
  const revoke = sql.match(/REVOKE ALL ON ([^;]*public\.orders[^;]*) FROM anon, authenticated;/)?.[1] ?? "";
  for (const table of ["orders", "order_items", "cj_sync_log"]) assert.match(revoke, new RegExp(`public\\.${table}\\b`), table);
});

test("signup e-mails are limited by counted sends, not by addresses", () => {
  const route = readFileSync(new URL("../app/api/newsletter/route.ts", import.meta.url), "utf8");
  assert.match(route, /rpc\("claim_newsletter_send"/);
  assert.ok(route.indexOf("claim_newsletter_send") < route.indexOf("await fetch("), "claimed before the send");
  assert.match(sql, /REVOKE ALL ON FUNCTION public\.claim_newsletter_send\([^)]*\) FROM PUBLIC, anon, authenticated;/);
});
