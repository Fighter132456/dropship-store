import assert from "node:assert/strict";
import nodeModule from "node:module";
import test from "node:test";

// The routes run as they are; only what reaches outside (Next, database, Stripe) is replaced.
const stubs: Record<string, string> = {
  "next/server": `export class NextResponse extends Response {
    static json(body, init) { return Response.json(body, init); }
    static redirect(url, status) { return Response.redirect(url, status); }
  }`,
  "@/lib/tenant": `export const getTenant = async () => ({ id: "t1", theme_json: {} });`,
  "@/lib/supabase/admin": `export const createAdminClient = () => ({ from: () => {
    const q = { update: (v) => (globalThis.updated = v, q), eq: (k, v) => (k === "token" && (globalThis.token = v), q), neq: () => q,
      select: async () => ({ data: globalThis.token.startsWith("1") ? [{ id: 1 }] : [], error: null }) };
    return q;
  } });`,
  "@/lib/stripe": `export const getStripe = () => { const fail = () => { throw new Error("secret detail sk_test_123"); };
    return { checkout: { sessions: { retrieve: async () => fail() } }, webhooks: { constructEvent: fail } }; };`,
};
const unused = ["@/lib/email-data", "@/lib/products", "@/lib/legal-content", "@/lib/newsletter", "@/lib/site-url", "@/lib/fulfil"];
const names = "firstPhoto storeEmail storeFields getProductsForCurrentTenant isPolishLegal cleanEmail consentSentence newsletterOpen newsletterWebhook SEND_LIMITS getSiteOrigin fulfilPaidSession".split(" ");
for (const id of unused) stubs[id] = names.map((n) => `export const ${n} = undefined;`).join("");

// @types/node here is for Node 20, which does not know registerHooks yet (Node 22.15+ has it)
type Resolve = (specifier: string, context: unknown, next: (s: string, c: unknown) => unknown) => unknown;
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: Resolve }) => void };

registerHooks({
  resolve: (specifier, context, next) =>
    specifier in stubs ? { url: `data:text/javascript,${encodeURIComponent(stubs[specifier])}`, shortCircuit: true } : next(specifier, context),
});

const route = (path: string) => import(new URL(path, import.meta.url).href);
const oneClick = (token: string) =>
  new Request(`https://shop.example/api/newsletter?t=${token}`, { method: "POST", body: new URLSearchParams({ "List-Unsubscribe": "One-Click" }) });

test("one-click unsubscribe answers without a redirect", async () => {
  const { POST } = await route("./newsletter/route.ts");
  const ok = await POST(oneClick("11111111-1111-1111-1111-111111111111"));
  assert.equal(ok.status, 200);
  assert.equal((globalThis as { updated?: { status: string } }).updated?.status, "unsubscribed");
  assert.equal((await POST(oneClick("11111111-1111-1111-1111-111111111111"))).status, 200, "a repeat is fine");
  assert.equal((await POST(oneClick("22222222-2222-2222-2222-222222222222"))).status, 404);
  assert.equal((await POST(oneClick("nonsense"))).status, 404);
});

test("payment routes never send the raw error out", async (t) => {
  t.mock.method(console, "error", () => {});
  process.env.STRIPE_WEBHOOK_SECRET = "whsec_test";
  const session = await route("./checkout/session/route.ts");
  const webhook = await route("./webhooks/stripe/route.ts");
  for (const response of [
    await session.GET(new Request("https://shop.example/api/checkout/session?session_id=x")),
    await webhook.POST(new Request("https://shop.example/api/webhooks/stripe", { method: "POST", body: "{}", headers: { "stripe-signature": "x" } })),
  ]) {
    assert.ok(!response.ok);
    assert.doesNotMatch(await response.text(), /secret detail/);
  }
});
