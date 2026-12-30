import type { Metadata } from "next";
import type { Product, Tenant } from "@/types/store";
import { isDigital } from "@/lib/digital";
import { formatPrice } from "@/lib/format";
import { isPolishLegal } from "@/lib/legal-content";
import type { LegalPageId } from "@/lib/legal-content";
import { legalPageTitle } from "@/lib/legal-content";
import { statedReturnDays } from "@/themes/facts";
import { cutSnippet } from "@/lib/snippet";

export function tenantOgImageUrl(tenant: Tenant, siteOrigin: string): string | undefined {
  const image = tenant.theme_json.og_image ?? tenant.theme_json.logo;
  // share previews cannot draw SVG; without a raster picture they get the text card
  if (!image || /\.svg(\?|$)/i.test(image)) {
    return undefined;
  }
  return image.startsWith("http") ? image : `${siteOrigin}${image}`;
}

export function homePageTitle(tenant: Tenant): string {
  const custom = tenant.theme_json.copy?.meta_home_title;
  if (custom) {
    return custom;
  }
  // only Store 1 sells pet goods without its own title; every other store is described by its own tagline
  if (tenant.slug === "store1") {
    return `${tenant.name} — akcesoria dla psów i kotów`;
  }
  const tagline = tenant.theme_json.copy?.tagline?.replace(/[.\s]+$/, "");
  return tagline ? `${tenant.name} — ${tagline}` : tenant.name;
}

export function homePageH1(tenant: Tenant): string {
  const hero = tenant.theme_json.copy?.hero;
  if (hero?.subheadline) {
    return hero.subheadline;
  }
  if (hero?.headline) {
    return hero.headline;
  }
  return isPolishLegal(tenant) ? "Produkty" : "Products";
}

const META_DESCRIPTION_MAX = 155;

export function productMetaDescription(product: Product, tenant: Tenant): string {
  const price = formatPrice(product.price_cents);
  const days = statedReturnDays(tenant.theme_json.returns_days);
  const tail = isPolishLegal(tenant)
    ? isDigital(product)
      ? `${product.title} — plik PDF do druku, od ${price}. Pobierasz od razu po zapłacie w ${tenant.name}.`
      : `${product.title} — od ${price}. Kup w ${tenant.name}. Wysyłka PL i UE${days ? `, zwrot ${days} dni` : ""}.`
    : `${product.title} — from ${price}. Shop at ${tenant.name}.`;
  // a fixed tail that alone exceeds the limit is cut at a word boundary too, never mid-word
  if (tail.length > META_DESCRIPTION_MAX) {
    return cutSnippet(tail, META_DESCRIPTION_MAX);
  }
  // the "… " joiner is 2 characters; the snippet gets whatever room the fixed tail leaves
  const snippet = cutSnippet(product.description ?? "", META_DESCRIPTION_MAX - tail.length - 2);
  if (!snippet) {
    return tail;
  }
  const lead = /[.!?]$/.test(snippet) ? `${snippet} ` : `${snippet}… `;
  return `${lead}${tail}`;
}

export function buildLegalMetadata(
  tenant: Tenant,
  page: LegalPageId,
  pathname: string,
): Metadata {
  const title = legalPageTitle(tenant, page);
  const polish = isPolishLegal(tenant);
  const description = polish
    ? `${title} sklepu ${tenant.name} (${tenant.domain}).`
    : `${title} for ${tenant.name} (${tenant.domain}).`;
  // a page's openGraph replaces the layout's whole, so the picture is named again; metadataBase completes the addresses
  const ogImage = tenantOgImageUrl(tenant, "");

  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      title: `${title} · ${tenant.name}`,
      description,
      type: "website",
      url: pathname,
      locale: polish ? "pl_PL" : "en_US",
      ...(ogImage ? { images: [{ url: ogImage, alt: `${tenant.name} logo` }] } : {}),
    },
    robots: { index: true, follow: true },
  };
}

export function noIndexMetadata(title: string): Metadata {
  return {
    title,
    robots: { index: false, follow: false },
  };
}
