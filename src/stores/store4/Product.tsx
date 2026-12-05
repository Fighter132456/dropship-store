import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { JsonLd } from "@/components/JsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { StoreShell } from "@/components/StoreShell";
import { isDigital } from "@/lib/digital";
import { formatPrice } from "@/lib/format";
import { productFacts } from "@/lib/product-facts";
import { buildProductBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { ProductViewProps } from "@/stores/types";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

/** One frame for every supplier photo: white card, whole product visible on the linen background. */
const SLIDE = "aspect-square bg-white rounded-[14px] p-[4%]";

export async function Store4Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.pdp}`}>
        <Link href="/" className={styles.back}>
          ← Wszystkie produkty
        </Link>
        <div className={styles.shot}>
          <ProductGallery media={product.images_json} title={product.title} polish slideClassName={SLIDE} />
        </div>
        <div className={styles.buy}>
          <h1>{product.title}</h1>
          <p className={styles.price}>{formatPrice(product.price_cents)}</p>
          <AddToCartButton productId={product.id} polish className={styles.button} single={isDigital(product)} />
          <ul className={styles.facts}>
            {delivery ? <li>Dostawa: {delivery}</li> : null}
            <li>{returns}</li>
            <li>Płatność przez Stripe</li>
          </ul>
          {product.description
            ?.split(/\n{2,}/)
            .filter((para) => para.trim())
            .map((para, i) => <p key={i}>{para}</p>)}
          <p className={styles.sku}>SKU: {product.sku}</p>
          {safety.length > 0 ? (
            <section aria-labelledby="product-safety-heading" className={styles.safety}>
              <h2 id="product-safety-heading">Bezpieczeństwo produktu</h2>
              <dl>
                {safety.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}: </dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}
        </div>
      </main>
    </StoreShell>
  );
}
