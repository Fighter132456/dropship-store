import type { Tenant } from "@/types/store";

/** A consent needs a named controller: no signup form until the store has its seller's name and address. */
export function newsletterOpen(tenant: Pick<Tenant, "theme_json">): boolean {
  const seller = tenant.theme_json.legal_entity;
  return !!seller?.business_name?.trim() && !!seller.address?.trim();
}

export function cleanEmail(raw: unknown): string | null {
  const email = String(raw ?? "").trim().toLowerCase();
  return email.length <= 254 && /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/.test(email) ? email : null;
}

/** Who holds the address, shown at the form. Only meaningful when newsletterOpen is true. */
export function controllerSentence(tenant: Pick<Tenant, "theme_json">, polish: boolean): string {
  const seller = tenant.theme_json.legal_entity;
  return `${polish ? "Administrator danych" : "Data controller"}: ${seller?.business_name?.trim()}, ${seller?.address?.trim()}`;
}

/** The exact sentence the visitor ticks; stored with the signup. */
export const consentSentence = (storeName: string, polish: boolean): string =>
  polish
    ? `Chcę dostawać e-mailem informacje o produktach i ofertach sklepu ${storeName}. Zgodę mogę w każdej chwili wycofać.`
    : `I want to receive e-mails about products and offers from ${storeName}. I can withdraw this consent at any time.`;

/** Confirmation mails share the sender's daily quota with order confirmations, so signups may use only part of it. */
export const SEND_LIMITS = { againAfterMs: 10 * 60_000, storePerHour: 20, allPerDay: 50 };

/** n8n has the mail key; its two store webhooks share one address and one secret. */
export const newsletterWebhook = (orderWebhook: string | undefined): string | null =>
  orderWebhook && /\/store-order-fulfill\/?$/.test(orderWebhook) ? orderWebhook.replace(/store-order-fulfill\/?$/, "store-newsletter") : null;
