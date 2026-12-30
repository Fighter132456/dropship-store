import { NextResponse } from "next/server";
import { firstPhoto, storeEmail, storeFields } from "@/lib/email-data";
import { getProductsForCurrentTenant } from "@/lib/products";
import { isPolishLegal } from "@/lib/legal-content";
import { cleanEmail, consentSentence, newsletterOpen, newsletterWebhook, SEND_LIMITS } from "@/lib/newsletter";
import { getSiteOrigin } from "@/lib/site-url";
import { createAdminClient } from "@/lib/supabase/admin";
import { getTenant } from "@/lib/tenant";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/**
 * Plain HTML forms post here: signup, confirm and unsubscribe; each gets a redirect to /newsletter.
 * A mail program's one-click unsubscribe (RFC 8058) posts to ?t=<token> and gets a bare status, never a redirect.
 */
export async function POST(request: Request) {
  let oneClick = false;
  const done = (state: string) =>
    oneClick
      ? new NextResponse(null, { status: state === "unsubscribed" ? 200 : state === "unknown" ? 404 : 500 })
      : NextResponse.redirect(new URL(`/newsletter?done=${state}`, request.url), 303);
  try {
    const form = await request.formData();
    oneClick = form.get("List-Unsubscribe") === "One-Click";
    const tenant = await getTenant();
    if (!tenant) return done("error");
    const table = () => createAdminClient().from("newsletter_subscribers");
    const action = oneClick ? "unsubscribe" : form.get("action");

    // confirming and leaving must work even after the signup form is switched off
    if (action === "confirm" || action === "unsubscribe") {
      const token = String((oneClick ? new URL(request.url).searchParams.get("t") : form.get("t")) ?? "");
      if (!UUID.test(token)) return done("unknown");
      const now = new Date().toISOString();
      const change = table()
        .update(action === "confirm" ? { status: "confirmed", confirmed_at: now } : { status: "unsubscribed", unsubscribed_at: now })
        .eq("token", token)
        .eq("tenant_id", tenant.id);
      // an old confirmation link never brings back someone who left
      const { data, error } = await (action === "confirm" ? change.neq("status", "unsubscribed") : change).select("id");
      if (error) throw new Error(error.message);
      return done(data.length ? (action === "confirm" ? "confirmed" : "unsubscribed") : "unknown");
    }

    if (!newsletterOpen(tenant)) return done("error");
    // a field people do not see: whatever fills it is a bot, and it is told all went well
    if (form.get("website")) return done("sent");
    const email = cleanEmail(form.get("email"));
    if (!email || form.get("consent") !== "yes") return done("invalid");

    const existing = await table().select("status, token, last_sent_at").eq("tenant_id", tenant.id).eq("email", email).maybeSingle();
    if (existing.error) throw new Error(existing.error.message);
    const row = existing.data;
    // the same answer as for a new address: the form never tells who is on the list
    if (row?.status === "confirmed" || (row?.last_sent_at && Date.now() - Date.parse(row.last_sent_at) < SEND_LIMITS.againAfterMs)) return done("sent");

    const since = (ms: number) => table().select("id", { count: "exact", head: true }).gt("last_sent_at", new Date(Date.now() - ms).toISOString());
    const [store, all] = await Promise.all([since(3_600_000).eq("tenant_id", tenant.id), since(24 * 3_600_000)]);
    if (store.error || all.error) throw new Error(store.error?.message ?? all.error?.message);
    if ((store.count ?? 0) >= SEND_LIMITS.storePerHour || (all.count ?? 0) >= SEND_LIMITS.allPerDay) return done("busy");

    const polish = isPolishLegal(tenant);
    const now = new Date().toISOString();
    const saved = await table()
      .upsert(
        { tenant_id: tenant.id, email, status: "pending", consent_text: consentSentence(tenant.name, polish), consent_at: now, last_sent_at: now, unsubscribed_at: null },
        { onConflict: "tenant_id,email" },
      )
      .select("token")
      .single();
    if (saved.error) throw new Error(saved.error.message);

    const url = newsletterWebhook(process.env.N8N_ORDER_FULFILL_WEBHOOK_URL);
    if (!url) throw new Error("newsletter webhook is not configured");
    const link = `${await getSiteOrigin(tenant)}/newsletter?t=${saved.data.token}`;
    const links = { confirm_url: `${link}&a=confirm`, unsubscribe_url: `${link}&a=unsubscribe` };
    let own = null;
    if (tenant.theme_json.emails?.signup) {
      const product = (await getProductsForCurrentTenant())[0];
      own = storeEmail(tenant, "signup", { ...storeFields(tenant, new URL(link).origin), product: product?.title, image: firstPhoto(product?.images_json), confirmUrl: links.confirm_url, unsubscribeUrl: links.unsubscribe_url });
    }
    const sent = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Webhook-Secret": process.env.N8N_ORDER_FULFILL_SECRET ?? "" },
      body: JSON.stringify({ to: email, store_name: tenant.name, polish, ...links, ...(own ? { email: own } : {}) }),
      signal: AbortSignal.timeout(8000),
    });
    if (!sent.ok) {
      // not sent: the next try must not wait
      await table().update({ last_sent_at: null }).eq("token", saved.data.token);
      throw new Error(`newsletter webhook ${sent.status}`);
    }
    return done("sent");
  } catch (err) {
    console.error("[newsletter]", err);
    return done("error");
  }
}
