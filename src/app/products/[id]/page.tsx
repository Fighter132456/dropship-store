import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isPolishLegal } from "@/lib/legal-content";
import { mainPhoto } from "@/lib/media";
import { getProductForCurrentTenant } from "@/lib/products";
import { productMetaDescription } from "@/lib/seo-meta";
import { getTenant } from "@/lib/tenant";
import { storeViews } from "@/stores";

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
    return { title: isPolishLegal(tenant) ? "Nie znaleziono strony" : "Product not found" };
  }

  // already at most 155 characters and cut at a word boundary (see productMetaDescription)
  const description = productMetaDescription(product, tenant);

  return {
    title: product.title,
    description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title: product.title,
      description,
      type: "website",
      url: `/products/${product.id}`,
      locale: "pl_PL",
      ...(mainPhoto(product) ? { images: [{ url: mainPhoto(product)!.url }] } : {}),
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

  const { Product } = storeViews(tenant.slug);
  return <Product tenant={tenant} product={product} />;
}
