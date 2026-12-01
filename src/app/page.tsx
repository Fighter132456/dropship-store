import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { PawNestHome } from "@/components/PawNestHome";
import { ProductCard } from "@/components/ProductCard";
import { StoreHero } from "@/components/StoreHero";
import { StoreShell } from "@/components/StoreShell";
import { TrustStrip } from "@/components/TrustStrip";
import { TenantNotFound } from "@/components/TenantNotFound";
import { isPolishLegal } from "@/lib/legal-content";
import { getFaqItems } from "@/lib/faq-content";
import { getProductsForCurrentTenant } from "@/lib/products";
import { homePageH1, homePageTitle, tenantOgImageUrl } from "@/lib/seo-meta";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import { getTenant } from "@/lib/tenant";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenant();
  if (!tenant) {
    return { title: "Store not found" };
  }

  const description =
    tenant.theme_json.copy?.meta_home_description ??
    (() => {
      const tagline =
        tenant.theme_json.copy?.tagline ??
        "Sklep internetowy — dostawa, zwroty i kontakt w sekcji FAQ.";
      return `${tagline} Odpowiedzi na pytania o wysyłkę, zwroty i obsługę klienta.`;
    })();

  const siteOrigin = await getSiteOrigin(tenant);
  const title = homePageTitle(tenant);
  const ogImage = tenantOgImageUrl(tenant, siteOrigin);

  return {
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "pl_PL",
      ...(ogImage ? { images: [{ url: ogImage, alt: `${tenant.name} logo` }] } : {}),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function HomePage() {
  const tenant = await getTenant();

  if (!tenant) {
    return <TenantNotFound />;
  }

  const siteOrigin = await getSiteOrigin(tenant);
  const faqItems = getFaqItems(tenant, siteOrigin);
  const faqSchema = buildFaqPageSchema(faqItems);

  const products = await getProductsForCurrentTenant();
  const itemListSchema =
    products.length > 0 ? buildItemListSchema(products, siteOrigin) : null;
  const homeH1 = homePageH1(tenant);
  const primary = tenant.theme_json.colors?.primary ?? "#2563eb";
  const polish = isPolishLegal(tenant);
  const valueLine =
    tenant.theme_json.copy?.hero?.subheadline ?? tenant.theme_json.copy?.tagline;

  if (tenant.slug === "store2") {
    return (
      <StoreShell tenant={tenant}>
        <JsonLd data={faqSchema} />
        {itemListSchema ? <JsonLd data={itemListSchema} /> : null}
        <PawNestHome tenant={tenant} products={products} homeH1={homeH1} primary={primary} />
      </StoreShell>
    );
  }

  const hasHero = Boolean(tenant.theme_json.copy?.hero?.headline);
  const heroProduct = products.find((p) => p.images_json.length > 0);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={faqSchema} />
      {itemListSchema ? <JsonLd data={itemListSchema} /> : null}
      {hasHero ? (
        <>
          <StoreHero tenant={tenant} heroProduct={heroProduct} homeH1={homeH1} primary={primary} />
          <TrustStrip items={tenant.theme_json.trust_strip ?? []} primary={primary} />
        </>
      ) : null}
      <main id="products" className="mx-auto w-full max-w-6xl flex-1 scroll-mt-4 px-4 py-8">
        {hasHero ? (
          <h2 className="mb-6 text-3xl font-semibold">{polish ? "Nasze produkty" : "Our products"}</h2>
        ) : (
          <>
            <h1 className="max-w-3xl text-3xl font-bold leading-tight">{homeH1}</h1>
            {valueLine ? (
              <p className="mb-6 mt-2 max-w-2xl text-base leading-relaxed text-slate-600">
                {valueLine}
              </p>
            ) : (
              <div className="mb-6" />
            )}
          </>
        )}
        {products.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex w-[calc((100%-1rem)/2)] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] [&>*]:w-full"
              >
                <ProductCard product={product} primaryColor={primary} polish={polish} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-600">
            {polish ? "Produkty pojawią się wkrótce." : "No products available yet."}
          </p>
        )}
        <FaqSection tenant={tenant} />
      </main>
    </StoreShell>
  );
}
