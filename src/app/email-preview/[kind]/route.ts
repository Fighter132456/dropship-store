import { firstPhoto, storeEmail, storeFields } from "@/lib/email-data";
import { getProductsForCurrentTenant } from "@/lib/products";
import { getSiteOrigin } from "@/lib/site-url";
import { getTenant } from "@/lib/tenant";

export const dynamic = "force-dynamic";

const page = (status: number, html: string) =>
  new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src https:" } });
const note = (status: number, text: string) => page(status, `<!doctype html><meta charset="utf-8"><title>E-mail</title><p>${text}</p>`);

/** The store's e-mail with an example order: what the owner, the judge and the tests look at. Nothing is sent. */
export async function GET(_request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  const tenant = await getTenant();
  if (!tenant || (kind !== "order" && kind !== "signup")) return note(404, "Nie ma takiej strony.");
  const origin = await getSiteOrigin(tenant);
  const products = await getProductsForCurrentTenant();
  const product = products[0];
  const files = product?.kind === "digital";
  const email = storeEmail(tenant, kind, {
    ...storeFields(tenant, origin),
    product: product?.title,
    image: firstPhoto(product?.images_json),
    ...(kind === "order"
      ? {
          lines: product ? [{ title: product.title, qty: 1, cents: product.price_cents }] : [],
          totalCents: product?.price_cents ?? 0,
          orderNo: "PRZYKLAD",
          ...(files
            ? { delivery: undefined, downloadUrl: `${origin}/`, consent: { at: "przykład", text: "zgoda na dostarczenie pliku" } }
            : { shipping: { name: "Jan Przykładowy", address: { line1: "ul. Przykładowa 1", postal_code: "00-001", city: "Warszawa" } } }),
        }
      : { confirmUrl: `${origin}/newsletter`, unsubscribeUrl: `${origin}/newsletter` }),
  });
  if (!email) return note(404, "Ten sklep nie ma jeszcze własnego maila: wysyłany jest zwykły.");
  return page(200, email.html);
}
