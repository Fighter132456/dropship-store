/**
 * A store's own e-mails (theme_json.emails): HTML with {{fields}}, written once when the store is built. The store fills them;
 * n8n only sends. No imports: Node runs the tests on this file directly.
 */

export type EmailKind = "order" | "signup";
export type EmailTemplate = { subject: string; html: string };
export type StoreEmail = EmailTemplate & { from_name: string };

export type EmailLine = { title: string; qty: number; cents: number };
export type EmailData = {
  storeName: string;
  polish: boolean;
  /** Title and photo of the first thing bought (or, for a signup, of the store's first product). */
  product?: string;
  image?: string;
  lines?: EmailLine[];
  totalCents?: number;
  /** shipping_json of the order */
  shipping?: Record<string, unknown>;
  delivery?: string;
  downloadUrl?: string;
  consent?: { at: string; text: string };
  seller?: { business_name?: string; address?: string; nip?: string };
  contact: string;
  withdrawalUrl?: string;
  confirmUrl?: string;
  unsubscribeUrl?: string;
  orderNo?: string;
};

/** A template without these is not sent: the law (seller, withdrawal) or the flow (the link) would be missing. */
export function missingFields(kind: EmailKind, html: string, files = false): string[] {
  const need =
    kind === "signup" ? ["confirm_url", "unsubscribe_url", "seller"] : ["items", "total", "seller", "contact", "withdrawal_url", ...(files ? ["download", "consent"] : [])];
  return need.filter((f) => !html.includes(`{{${f}}}`));
}

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const money = (cents: number) => `${(cents / 100).toFixed(2).replace(".", ",")} zł`;
const httpsOnly = (url: string | undefined) => (url && /^https:\/\//.test(url) ? esc(url) : "");

function addressText(shipping: Record<string, unknown> | undefined): string {
  const a = (shipping?.address ?? {}) as Record<string, unknown>;
  const city = [a.postal_code, a.city].filter(Boolean).join(" ");
  return [shipping?.name, a.line1, a.line2, city].filter(Boolean).map(esc).join(", ");
}

function values(data: EmailData): Record<string, string> {
  const seller = data.seller;
  return {
    store: esc(data.storeName),
    product: esc(data.product),
    image: httpsOnly(data.image),
    items: (data.lines ?? []).map((l) => `<div style="padding:4px 0">${esc(l.qty)} × ${esc(l.title)}, ${money(l.cents * l.qty)}</div>`).join(""),
    total: data.totalCents === undefined ? "" : money(data.totalCents),
    address: addressText(data.shipping),
    delivery: esc(data.delivery),
    download: httpsOnly(data.downloadUrl)
      ? `<a href="${httpsOnly(data.downloadUrl)}" style="color:inherit;font-weight:bold">${data.polish ? "Pobierz pliki" : "Download your files"}</a>`
      : "",
    consent: data.consent ? `${data.polish ? "Potwierdzenie Twojej zgody" : "Your consent"} (${esc(data.consent.at)}): ${esc(data.consent.text)}` : "",
    // no seller data yet (before the owner types it in): the line stays empty rather than showing a placeholder
    seller: seller?.business_name && seller.address ? [seller.business_name, seller.address, seller.nip ? `NIP ${seller.nip}` : ""].filter(Boolean).map(esc).join(", ") : "",
    contact: esc(data.contact),
    withdrawal_url: httpsOnly(data.withdrawalUrl),
    confirm_url: httpsOnly(data.confirmUrl),
    unsubscribe_url: httpsOnly(data.unsubscribeUrl),
    order_no: esc(data.orderNo),
  };
}

/** The filled e-mail, or null when the store has none that can be sent: the caller keeps the plain one. */
export function renderEmail(kind: EmailKind, template: unknown, data: EmailData): StoreEmail | null {
  const t = template as Partial<EmailTemplate> | undefined;
  if (typeof t?.html !== "string" || typeof t.subject !== "string" || !t.subject.trim()) return null;
  if (missingFields(kind, t.html, !!data.downloadUrl).length) return null;
  const filled = values(data);
  const plain: Record<string, string> = { store: data.storeName, product: data.product ?? "", total: filled.total, order_no: data.orderNo ?? "" };
  return {
    subject: t.subject.replace(/\{\{(\w+)\}\}/g, (_, k: string) => plain[k] ?? "").replace(/[\r\n]+/g, " ").slice(0, 150),
    html: t.html.replace(/\{\{(\w+)\}\}/g, (_, k: string) => filled[k] ?? ""),
    from_name: data.storeName.replace(/[<>"\r\n]/g, "").slice(0, 60),
  };
}
