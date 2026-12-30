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
  /** The withdrawal information and model form, written into the order e-mail itself: a linked page can change later. */
  withdrawal?: { title: string; body: string }[];
  confirmUrl?: string;
  unsubscribeUrl?: string;
  orderNo?: string;
  /** The store's primary colour (theme_json.colors.primary), used by the default template. */
  color?: string;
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

/** The store's primary colour with the text colour readable on it; a missing or odd value falls back to near-black. */
function brand(color: string | undefined): { bg: string; ink: string } {
  const bg = color && /^#[0-9a-f]{6}$/i.test(color) ? color : "#1a1a1a";
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(bg.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return { bg, ink: 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? "#111111" : "#ffffff" };
}

/**
 * A Polish store without its own template still says who sells and how to withdraw; the same fields as a store's own one.
 * Layout: brand bar, product photo, heavy headline, one button, three steps, PS, footer. No button or photo without a real address.
 */
function defaultTemplate(kind: EmailKind, data: EmailData): EmailTemplate {
  const { bg, ink } = brand(data.color);
  const heavy = "'Arial Black','Segoe UI Black',Arial,sans-serif";
  const p = (text: string) => `<p>${text}</p>`;
  const row = (html: string, style = "padding:0 24px") => `<tr><td style="background:#ffffff;${style}">${html}</td></tr>`;
  const button = (url: string, label: string) =>
    url
      ? row(
          `<a href="${url}" style="display:inline-block;background:${bg};color:${ink};font-weight:700;text-decoration:none;padding:15px 30px;border-radius:999px">${label}</a>` +
            `<div style="margin-top:12px;font-size:12px;line-height:18px;color:#666666;word-break:break-all">Przycisk nie działa? Skopiuj ten link:<br>${url}</div>`,
          "padding:12px 24px 24px;text-align:center",
        )
      : "";
  const steps = (title: string, items: [string, string][]) =>
    row(
      `<div style="background:#f4f4f5;border-radius:16px;padding:18px 18px 4px"><h2 style="margin:0 0 14px;font-family:${heavy};font-size:18px">${title}</h2>` +
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${items
          .map(
            ([head, text], i) =>
              `<tr><td width="42" valign="top" style="padding:0 0 14px"><div style="width:30px;height:30px;border-radius:15px;background:${bg};color:${ink};font-weight:700;line-height:30px;text-align:center">${i + 1}</div></td>` +
              `<td valign="top" style="padding:3px 0 14px;font-size:15px;line-height:22px"><strong>${head}</strong><br>${text}</td></tr>`,
          )
          .join("")}</table></div>`,
      "padding:0 24px 8px",
    );
  // no label with nothing behind it: the seller's data may not be typed in yet
  const seller = data.seller?.business_name && data.seller.address ? p("Sprzedawca: {{seller}}") : "";

  const page = (mail: { label: string; head: string; accent: string; rows: string[]; ps: string; reason: string }) =>
    `<div style="background:#ececee;padding:16px 8px;font-family:Arial,sans-serif;line-height:1.55;color:#1a1a1a">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;table-layout:fixed;word-break:break-word">` +
    `<tr><td style="background:${bg};color:${ink};border-radius:18px 18px 0 0;padding:18px 24px"><div style="font-family:${heavy};font-size:19px">{{store}}</div><div style="font-size:12px;opacity:.85">${mail.label}</div></td></tr>` +
    (httpsOnly(data.image) ? `<tr><td style="background:#ffffff"><img src="{{image}}" width="560" alt="{{product}}" style="display:block;width:100%;height:auto;border:0"></td></tr>` : "") +
    row(`<h1 style="margin:0;font-family:${heavy};font-size:28px;line-height:35px">${mail.head} <span style="display:inline-block;border-bottom:6px solid ${bg}">${mail.accent}</span></h1>`, "padding:26px 24px 8px") +
    mail.rows.join("") +
    row(`<div style="border-top:1px solid #e4e4e7;padding:16px 0 24px;font-size:14px;color:#555555"><strong>PS.</strong> ${mail.ps}</div>`, "padding:0 24px;border-radius:0 0 18px 18px") +
    `<tr><td style="padding:18px 16px;text-align:center;font-size:12px;line-height:19px;color:#666666">${mail.reason}${seller}</td></tr>` +
    `</table></div>`;

  if (kind === "signup")
    return {
      subject: "Potwierdź zapis w sklepie {{store}}",
      html: page({
        label: "Zapis na wiadomości",
        head: "Potwierdź swój",
        accent: "zapis",
        rows: [
          row(p("Ten adres wpisano w formularzu zapisu na wiadomości od sklepu {{store}}.")),
          button(httpsOnly(data.confirmUrl), "Potwierdzam zapis"),
          steps("Co dalej", [
            ["Potwierdź przyciskiem", "Bez tego nie dopiszemy adresu."],
            ["Czytaj, kiedy chcesz", "Wiadomości od sklepu przyjdą na ten adres."],
            ["Rezygnujesz jednym kliknięciem", "Link do wypisu masz na dole."],
          ]),
        ],
        ps: "Jeśli to pomyłka, po prostu zignoruj tę wiadomość.",
        reason: p('<a href="{{unsubscribe_url}}" style="color:#666666">Wypisz ten adres</a>'),
      }),
    };

  // a store states delivery as a whole sentence or as bare days
  const delivery = /^dostawa/i.test(data.delivery ?? "") ? "{{delivery}}" : "Dostawa: {{delivery}}";
  const files = httpsOnly(data.downloadUrl);
  const home = httpsOnly(data.withdrawalUrl) ? new URL(data.withdrawalUrl as string).origin : "";
  return {
    subject: "Potwierdzenie zamówienia {{order_no}} w sklepie {{store}}",
    html: page({
      label: "Zamówienie {{order_no}}",
      head: "Dziękujemy za",
      accent: "zamówienie",
      rows: [
        row(
          p("Numer zamówienia: {{order_no}}") +
            `<div style="border-left:5px solid ${bg};background:#f4f4f5;border-radius:4px 12px 12px 4px;padding:12px 16px">{{items}}<div style="padding-top:8px"><strong>Razem: {{total}}</strong></div></div>` +
            (data.shipping ? p("Adres dostawy: {{address}}") : "") +
            (data.shipping && data.delivery ? p(delivery) : "") +
            (files ? p("{{consent}}") : ""),
          "padding:0 24px 8px",
        ),
        files ? button(files, "Pobierz pliki") : button(home, "Wróć do sklepu"),
        steps(
          "Co teraz",
          files
            ? [
                ["Pobierz pliki", "Przyciskiem powyżej."],
                ["Zapisz je u siebie", "Na komputerze albo telefonie."],
                ["Masz pytanie?", "Napisz: {{contact}}"],
              ]
            : [
                ["Sprawdź adres", "Jeśli jest błąd, napisz jak najszybciej."],
                ["Zachowaj numer zamówienia", "Przyda się w każdej sprawie."],
                ["Masz pytanie?", "Napisz: {{contact}}"],
              ],
        ),
      ],
      ps: "Zachowaj tę wiadomość: to potwierdzenie Twojego zamówienia.",
      reason: p('<a href="{{withdrawal_url}}" style="color:#666666">Zasady zwrotów i odstąpienia od umowy</a>') + p("Pytania: {{contact}}"),
    }),
  };
}

/** Added under any order e-mail, the store's own or the default one. */
function withWithdrawal(html: string, sections: EmailData["withdrawal"]): string {
  if (!sections?.length) return html;
  const block =
    `<div style="max-width:560px;margin:0 auto;padding:16px 24px;background:#ffffff;color:#1a1a1a;font-family:Arial,sans-serif;font-size:13px;line-height:1.55;word-break:break-word">` +
    sections.map((s) => `<h2 style="margin:16px 0 6px;font-size:15px">${esc(s.title)}</h2><p style="margin:0">${esc(s.body).replace(/\n/g, "<br>")}</p>`).join("") +
    `</div>`;
  const end = html.lastIndexOf("</body>");
  return end < 0 ? html + block : html.slice(0, end) + block + html.slice(end);
}

/** The filled e-mail: the store's own, else the default Polish one; null = neither, the caller keeps the plain one. */
export function renderEmail(kind: EmailKind, template: unknown, data: EmailData): StoreEmail | null {
  const own = template as Partial<EmailTemplate> | undefined;
  const usable = typeof own?.html === "string" && typeof own.subject === "string" && !!own.subject.trim() && !missingFields(kind, own.html, !!data.downloadUrl).length;
  if (!usable && !data.polish) return null;
  const t = usable ? (own as EmailTemplate) : defaultTemplate(kind, data);
  const filled = values(data);
  const plain: Record<string, string> = { store: data.storeName, product: data.product ?? "", total: filled.total, order_no: data.orderNo ?? "" };
  const html = t.html.replace(/\{\{(\w+)\}\}/g, (_, k: string) => filled[k] ?? "");
  return {
    subject: t.subject.replace(/\{\{(\w+)\}\}/g, (_, k: string) => plain[k] ?? "").replace(/[\r\n]+/g, " ").slice(0, 150),
    html: kind === "order" ? withWithdrawal(html, data.withdrawal) : html,
    from_name: data.storeName.replace(/[<>"\r\n]/g, "").slice(0, 60),
  };
}
