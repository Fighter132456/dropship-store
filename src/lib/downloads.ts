import { DOWNLOAD_LIMIT, downloadRefusal, isDigital, SIGNED_LINK_SECONDS, type DownloadRefusal } from "@/lib/digital";
import { fulfilPaidSession } from "@/lib/fulfil";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";

export type DownloadItem = { itemId: string; productId: string; title: string; left: number };
export type Downloads = { refusal: DownloadRefusal } | { refusal: null; items: DownloadItem[] };

const SESSION_ID = /^cs_(test|live)_[A-Za-z0-9]+$/;

/** The files a checkout session bought in this store. The session id is the buyer's key, so everything is re-checked here. */
export async function downloadsForSession(sessionId: string, tenantId: string): Promise<Downloads> {
  if (!SESSION_ID.test(sessionId)) return { refusal: "not_found" };
  const session = await getStripe()
    .checkout.sessions.retrieve(sessionId, { expand: ["payment_intent.latest_charge"] })
    .catch((err: { statusCode?: number }) => {
      if (err?.statusCode === 404) return null;
      throw err;
    });
  if (!session) return { refusal: "not_found" };

  // the session stays "paid" after a refund: the charge says whether the money is still there
  const intent = typeof session.payment_intent === "object" ? session.payment_intent : null;
  const charge = intent && typeof intent.latest_charge === "object" ? intent.latest_charge : null;
  const facts = { sessionTenant: session.metadata?.tenant_id, tenant: tenantId, paymentStatus: session.payment_status, refunded: !!(charge?.refunded || charge?.disputed) };
  // checked before anything is written: only a paid session of this store may create its order
  const early = downloadRefusal({ ...facts, orderStatus: "paid" });
  if (early) return { refusal: early };
  if (!session.metadata?.digital_consent_at) return { refusal: null, items: [] };

  // the buyer can be back before the webhook
  await fulfilPaidSession(session).catch((err) => console.error("[downloads] order not written:", err));

  const supabase = createAdminClient();
  const { data: order, error } = await supabase.from("orders").select("id, status").eq("stripe_session_id", sessionId).eq("tenant_id", tenantId).maybeSingle();
  if (error) throw new Error(error.message);
  const refusal = downloadRefusal({ ...facts, orderStatus: order?.status });
  if (refusal || !order) return { refusal: refusal ?? "pending" };

  const { data: rows, error: rowsError } = await supabase.from("order_items").select("id, product_id, downloads").eq("order_id", order.id);
  if (rowsError) throw new Error(rowsError.message);
  if (!rows?.length) return { refusal: "pending" };
  const { data: products, error: productsError } = await supabase.from("products").select("id, title, kind").in("id", rows.map((r) => r.product_id)).eq("tenant_id", tenantId);
  if (productsError) throw new Error(productsError.message);
  const byId = new Map((products ?? []).filter(isDigital).map((p) => [p.id as string, p.title as string]));
  return {
    refusal: null,
    items: rows
      .filter((r) => byId.has(r.product_id))
      .map((r) => ({ itemId: r.id, productId: r.product_id, title: byId.get(r.product_id)!, left: Math.max(0, DOWNLOAD_LIMIT - r.downloads) })),
  };
}

/** A short signed link to one bought file, counted against the limit. */
export async function takeDownload(item: DownloadItem): Promise<{ url: string } | { refusal: "not_found" | "limit" }> {
  const supabase = createAdminClient();
  const { data: file, error } = await supabase.from("product_files").select("path, filename").eq("product_id", item.productId).maybeSingle();
  if (error) throw new Error(error.message);
  if (!file) return { refusal: "not_found" };
  // sign first: a storage failure must not use up a download
  const signed = await supabase.storage.from("product-files").createSignedUrl(file.path, SIGNED_LINK_SECONDS, { download: file.filename });
  if (signed.error || !signed.data) throw new Error(signed.error?.message ?? "no signed link");
  const claim = await supabase.rpc("claim_download", { item_uuid: item.itemId, max_downloads: DOWNLOAD_LIMIT });
  if (claim.error) throw new Error(claim.error.message);
  return claim.data === true ? { url: signed.data.signedUrl } : { refusal: "limit" };
}
