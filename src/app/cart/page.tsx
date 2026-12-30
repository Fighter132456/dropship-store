import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { StoreShell } from "@/components/StoreShell";
import { isPolishLegal } from "@/lib/legal-content";
import { productFacts } from "@/lib/product-facts";
import { getProductsForCurrentTenant } from "@/lib/products";
import { salesClosed } from "@/lib/sales";
import { noIndexMetadata } from "@/lib/seo-meta";
import { getTenant } from "@/lib/tenant";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenant();
  const title = tenant && isPolishLegal(tenant) ? "Koszyk" : "Cart";
  return noIndexMetadata(title);
}

export default async function CartPage() {
  const tenant = await getTenant();
  if (!tenant) notFound();

  const products = await getProductsForCurrentTenant();
  const primary = tenant.theme_json.colors?.primary ?? "#2563eb";
  const polish = isPolishLegal(tenant);

  return (
    <StoreShell tenant={tenant}>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold">{polish ? "Koszyk" : "Cart"}</h1>
        <CartView products={products} primaryColor={primary} polish={polish} delivery={productFacts(tenant).delivery} closed={salesClosed(process.env.STRIPE_SECRET_KEY, tenant.theme_json)} />
      </main>
    </StoreShell>
  );
}
