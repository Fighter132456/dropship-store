import { renderEmail, type EmailKind, type StoreEmail } from "@/lib/emails";
import { isPolishLegal, withdrawalNotice } from "@/lib/legal-content";
import type { FulfillPayload } from "@/lib/orders";
import { createAdminClient } from "@/lib/supabase/admin";
import { applyTenantTheme } from "@/themes";
import { shippingText } from "@/themes/facts";
import type { ProductImage, Tenant } from "@/types/store";

export const supportAddress = (tenant: Tenant): string => tenant.theme_json.support_email ?? `support-${tenant.slug}@fighter132456.pl`;

export const firstPhoto = (images: ProductImage[] | null | undefined): string | undefined => images?.find((i) => i.type !== "video")?.url;

/** The fields every e-mail of this store shares. */
export function storeFields(tenant: Tenant, origin: string) {
  return {
    storeName: tenant.name,
    polish: isPolishLegal(tenant),
    color: tenant.theme_json.colors?.primary,
    seller: tenant.theme_json.legal_entity,
    contact: supportAddress(tenant),
    delivery: shippingText(tenant.theme_json.shipping) ?? undefined,
    withdrawalUrl: `${origin}/refund-policy`,
    withdrawal: withdrawalNotice(tenant),
  };
}

export const storeEmail = (tenant: Tenant, kind: EmailKind, data: Parameters<typeof renderEmail>[2]): StoreEmail | null =>
  renderEmail(kind, tenant.theme_json.emails?.[kind], data);

/** The order confirmation in the store's own look. Never throws: an order goes out with the plain e-mail rather than not at all. */
export async function orderEmail(order: FulfillPayload, origin: string): Promise<StoreEmail | null> {
  try {
    const admin = createAdminClient();
    const { data } = await admin.from("tenants").select("id, slug, domain, name, theme_json, status").eq("id", order.tenant_id).maybeSingle();
    if (!data) return null;
    const tenant = { ...data, theme_json: applyTenantTheme(data.slug, data.theme_json) } as Tenant;
    const first = order.items[0];
    const photo = first ? await admin.from("products").select("images_json").eq("id", first.product_id).maybeSingle() : null;
    const goods = order.items.some((i) => !i.digital);
    return storeEmail(tenant, "order", {
      ...storeFields(tenant, origin),
      product: first?.title,
      image: firstPhoto(photo?.data?.images_json as ProductImage[] | undefined),
      lines: order.items.map((i) => ({ title: i.title, qty: i.qty, cents: i.unit_price_cents })),
      totalCents: order.total_cents,
      shipping: goods ? order.shipping_json : undefined,
      ...(goods ? {} : { delivery: undefined, withdrawal: undefined }),
      downloadUrl: order.download_url,
      consent: order.digital_consent,
      orderNo: order.order_id.slice(0, 8),
    });
  } catch (err) {
    console.error("[email] order template:", err);
    return null;
  }
}
