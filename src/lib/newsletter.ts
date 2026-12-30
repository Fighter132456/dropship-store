import type { Tenant } from "@/types/store";

/** A consent needs a named controller: no signup form until the store has its seller's name and address. */
export function newsletterOpen(tenant: Pick<Tenant, "theme_json">): boolean {
  const seller = tenant.theme_json.legal_entity;
  return isFilled(seller?.business_name) && isFilled(seller?.address);
}

/** A seeded "[DO UZUPEŁNIENIA: …]" is still a missing value. */
export function isFilled(value: string | undefined): boolean {
  const text = value?.trim();
  return !!text && !text.startsWith("[");
}

export function cleanEmail(raw: unknown): string | null {
  const email = String(raw ?? "").trim().toLowerCase();
  return email.length <= 254 && /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/.test(email) ? email : null;
}

/** The exact sentence the visitor ticks; stored with the signup. */
export const consentSentence = (storeName: string, polish: boolean): string =>
  polish
    ? `Chcę dostawać e-mailem informacje o produktach i ofertach sklepu ${storeName}. Zgodę mogę w każdej chwili wycofać.`
    : `I want to receive e-mails about products and offers from ${storeName}. I can withdraw this consent at any time.`;

/**
 * Confirmation mails share the sender's daily quota with order confirmations, so signups may use only part of it.
 * The store and day limits count rows by their last send, and a resend overwrites it: one mail per address a day
 * (never less than the day window) is what makes a row and a send the same thing.
 */
export const SEND_LIMITS = { againAfterMs: 24 * 3_600_000, storePerHour: 20, allPerDay: 50, clientPerHour: 5 };

// held in memory, so it counts per running server instance: it stops a burst, the limits above are the hard ones
const attempts = new Map<string, number[]>();

/** Counts one signup try of this client; false once it has used up its hour. */
export function clientAllowed(client: string, now = Date.now()): boolean {
  if (attempts.size > 1000) for (const [key, times] of attempts) if (now - times[times.length - 1] >= 3_600_000) attempts.delete(key);
  const recent = (attempts.get(client) ?? []).filter((time) => now - time < 3_600_000);
  if (recent.length >= SEND_LIMITS.clientPerHour) return false;
  attempts.set(client, [...recent, now]);
  return true;
}

/** n8n has the mail key; its two store webhooks share one address and one secret. */
export const newsletterWebhook = (orderWebhook: string | undefined): string | null =>
  orderWebhook && /\/store-order-fulfill\/?$/.test(orderWebhook) ? orderWebhook.replace(/store-order-fulfill\/?$/, "store-newsletter") : null;
