import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { JsonLd } from "@/components/JsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { StoreShell } from "@/components/StoreShell";
import { isDigital } from "@/lib/digital";
import { formatPrice } from "@/lib/format";
import { isPolishLegal } from "@/lib/legal-content";
import { productFacts } from "@/lib/product-facts";
import { buildProductBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { ProductViewProps } from "@/stores/types";
import styles from "./store.module.css";

/** The photo sewn into a frame: red running stitch inside a cobalt hem. */
const SLIDE = "aspect-square bg-white p-3 border-[14px] border-solid border-[#163a8a] outline-[3px] outline-dashed outline-[#c1121f] -outline-offset-[20px] [&>*]:p-3";

export async function Store1Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const polish = isPolishLegal(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${styles.pdp}`}>
        <Link href="/" className={styles.back}>
          {polish ? "← Wróć do sklepu" : "← Back to products"}
        </Link>
        <div className={styles.shot}>
          <ProductGallery media={product.images_json} title={product.title} polish={polish} slideClassName={SLIDE} />
        </div>
        <div className={styles.buy}>
          <h1>{product.title}</h1>
          <p className={styles.price}>{formatPrice(product.price_cents)}</p>
          <AddToCartButton productId={product.id} polish={polish} className={styles.button} single={isDigital(product)} />
          <ul className={styles.facts}>
            {delivery ? <li>{polish ? "Dostawa" : "Delivery"}: {delivery}</li> : null}
            <li>{returns}</li>
            <li>{polish ? "Płatność przez Stripe" : "Payment by Stripe"}</li>
          </ul>
          {product.description
            ?.split(/\n{2,}/)
            .filter((para) => para.trim())
            .map((para, i) => <p key={i}>{para}</p>)}
          <p className={styles.sku}>SKU: {product.sku}</p>
          {safety.length > 0 ? (
            <section aria-labelledby="product-safety-heading" className={styles.safety}>
              <h2 id="product-safety-heading">{polish ? "Bezpieczeństwo produktu" : "Product safety"}</h2>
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
