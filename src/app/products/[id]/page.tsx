import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { formatPrice } from "@/lib/format";
import { getProductForCurrentTenant } from "@/lib/products";
import { productMetaDescription } from "@/lib/seo-meta";
import { buildProductBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import { getTenant } from "@/lib/tenant";
import { isPolishLegal } from "@/lib/legal-content";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const tenant = await getTenant();
  if (!tenant) {
    return { title: "Product" };
  }

  const product = await getProductForCurrentTenant(id);
  if (!product) {
    return { title: "Product not found" };
  }

  const description = productMetaDescription(product, tenant).slice(0, 160);

  return {
    title: product.title,
    description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title: product.title,
      description,
      type: "website",
      locale: "pl_PL",
      ...(product.images_json[0]?.url ? { images: [{ url: product.images_json[0].url }] } : {}),
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const tenant = await getTenant();

  if (!tenant) {
    notFound();
  }

  const product = await getProductForCurrentTenant(id);
  if (!product) {
    notFound();
  }

  const primary = tenant.theme_json.colors?.primary ?? "#2563eb";
  const image = product.images_json[0];
  const siteOrigin = await getSiteOrigin(tenant);
  const productSchema = buildProductSchema(product, tenant, siteOrigin);
  const breadcrumbSchema = buildProductBreadcrumbSchema(tenant, product, siteOrigin);
  const polish = isPolishLegal(tenant);

  const theme = tenant.theme_json;
  const regions = theme.shipping?.regions ?? [];
  const minDays = regions.length ? Math.min(...regions.map((r) => r.days_min)) : null;
  const maxDays = regions.length ? Math.max(...regions.map((r) => r.days_max)) : null;
  const deliveryLine =
    theme.shipping?.display_pl ??
    (minDays !== null && maxDays !== null && Number.isFinite(minDays) && Number.isFinite(maxDays)
      ? polish
        ? `${minDays}–${maxDays} dni roboczych`
        : `${minDays}–${maxDays} business days`
      : null);
  const returnsDays =
    typeof theme.returns_days === "number" && theme.returns_days > 0 ? theme.returns_days : 14;
  const ps = theme.product_safety;
  const join = (a?: string, b?: string) => [a, b].filter(Boolean).join(", ");
  const safety = [
    {
      label: polish ? "Producent" : "Manufacturer",
      value: join(ps?.manufacturer?.trim(), ps?.manufacturer_address?.trim()),
    },
    {
      label: polish ? "Podmiot odpowiedzialny w UE" : "EU responsible person",
      value: join(ps?.eu_responsible_person?.trim(), ps?.eu_responsible_address?.trim()),
    },
  ].filter((row) => row.value);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[productSchema, breadcrumbSchema]} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-3 md:py-8">
        <Link href="/" className="mb-1 inline-flex min-h-11 items-center pr-3 md:mb-4 text-sm text-slate-600 hover:text-slate-900">
          {polish ? "← Wróć do sklepu" : "← Back to products"}
        </Link>

        <div className="grid gap-4 md:gap-8 md:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden md:aspect-square rounded-[var(--radius,12px)] bg-[var(--surface,#f1f5f9)] md:sticky md:top-4 md:self-start">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image.url}
                alt={image.alt ?? `${product.title} — zdjęcie produktu`}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>

          <div className="flex flex-col gap-3 md:gap-4">
            <h1 className="text-2xl font-semibold leading-tight md:text-3xl">{product.title}</h1>
            <p className="text-3xl font-bold" style={{ color: primary }}>
              {formatPrice(product.price_cents)}
            </p>
            <AddToCartButton productId={product.id} primaryColor={primary} polish={polish} />
            <ul className="space-y-1 rounded-[var(--radius,8px)] bg-[var(--surface,#fff)] p-4 text-sm text-slate-700">
              {deliveryLine ? (
                <li>
                  <strong>{polish ? "Dostawa:" : "Delivery:"}</strong> {deliveryLine}
                </li>
              ) : null}
              <li>
                <strong>{polish ? "Zwroty:" : "Returns:"}</strong>{" "}
                {polish ? `${returnsDays} dni na zwrot` : `${returnsDays} days to return`}
              </li>
            </ul>
            {product.description ? (
              <div className="space-y-3 leading-relaxed text-slate-700">
                {product.description
                  .split(/\n{2,}/)
                  .filter((para) => para.trim())
                  .map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
              </div>
            ) : null}
            <p className="text-sm text-[var(--muted,#64748b)]">SKU: {product.sku}</p>
            {safety.length > 0 ? (
              <section
                aria-labelledby="product-safety-heading"
                className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700"
              >
                <h2 id="product-safety-heading" className="mb-2 font-semibold">
                  {polish ? "Bezpieczeństwo produktu" : "Product safety"}
                </h2>
                <dl className="space-y-1">
                  {safety.map((row) => (
                    <div key={row.label}>
                      <dt className="inline font-medium">{row.label}: </dt>
                      <dd className="inline">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}
          </div>
        </div>
      </main>
    </StoreShell>
  );
}
