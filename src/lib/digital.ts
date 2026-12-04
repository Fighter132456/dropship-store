/** Rules for products that are files to download. No imports: Node runs the tests on this file directly. */

export const DOWNLOAD_LIMIT = 5;
/** Seconds a signed storage link works: long enough for the redirect, useless when forwarded later. */
export const SIGNED_LINK_SECONDS = 60;

export const isDigital = (product: { kind?: unknown } | null | undefined): boolean => product?.kind === "digital";

/** The consent shown next to its own checkbox before payment (Polish Consumer Rights Act art. 38 pt 13). Draft: for a lawyer. */
export const consentText = (polish: boolean): string =>
  polish
    ? "Chcę otrzymać plik od razu po zapłacie, przed upływem 14 dni na odstąpienie. Wiem, że z chwilą dostarczenia pliku tracę prawo odstąpienia od umowy."
    : "I want the file right after payment, before the 14-day withdrawal period ends. I understand that once the file is delivered I lose the right to withdraw.";

/** Stripe cuts a metadata value at 500 characters: longer values go into key, key_2, key_3… */
export function splitMetadata(key: string, value: string): Record<string, string> {
  const parts = value.match(/[\s\S]{1,500}/g) ?? [""];
  return Object.fromEntries(parts.map((part, i) => [i === 0 ? key : `${key}_${i + 1}`, part]));
}

export function joinMetadata(metadata: Record<string, string> | null | undefined, key: string): string {
  let value = metadata?.[key] ?? "";
  for (let i = 2; value && metadata?.[`${key}_${i}`]; i++) value += metadata[`${key}_${i}`];
  return value;
}

export type DownloadFacts = {
  sessionTenant: string | undefined;
  tenant: string;
  paymentStatus: string | undefined;
  /** The money went back (full refund) or the buyer disputes it. */
  refunded?: boolean;
  /** Absent = the order is not written down yet. */
  orderStatus?: string;
};

export type DownloadRefusal = "not_found" | "unpaid" | "pending" | "cancelled";

/** Why this checkout session may not download anything right now; null = it may. */
export function downloadRefusal(facts: DownloadFacts): DownloadRefusal | null {
  // another store's session looks like no session at all
  if (!facts.sessionTenant || facts.sessionTenant !== facts.tenant) return "not_found";
  if (facts.paymentStatus !== "paid" && facts.paymentStatus !== "no_payment_required") return "unpaid";
  if (facts.refunded) return "cancelled";
  if (!facts.orderStatus) return "pending";
  if (facts.orderStatus === "cancelled" || facts.orderStatus === "refunded") return "cancelled";
  return null;
}
