import type { Metadata } from "next";
import { TenantNotFound } from "@/components/TenantNotFound";
import { getProductsForCurrentTenant } from "@/lib/products";
import { homePageTitle, tenantOgImageUrl } from "@/lib/seo-meta";
import { getSiteOrigin } from "@/lib/site-url";
import { getTenant } from "@/lib/tenant";
import { storeViews } from "@/stores";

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
      url: "/",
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

  const { Home } = storeViews(tenant.slug);
  return <Home tenant={tenant} products={await getProductsForCurrentTenant()} />;
}
