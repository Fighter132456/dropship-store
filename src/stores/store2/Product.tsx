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
import { placeOf } from "./places";
import styles from "./store.module.css";

/** A green lobe with the whole photo or film in a white one inside it. */
const SLIDE =
  "aspect-square bg-[#79d052] p-[10%] rounded-[46%_54%_38%_62%/58%_44%_56%_42%] [&>*]:rounded-[30%_34%_28%_32%/32%_28%_34%_30%] [&>*]:bg-white [&>*]:p-[4%]";

export async function Store2Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${styles.pdp}`}>
        <Link href="/" className={styles.back}>
          ← Cała mapa
        </Link>
        <div className={styles.shot}>
          <ProductGallery media={product.images_json} title={product.title} polish slideClassName={SLIDE} />
          <span className={styles.pin}>
            <b />
            {placeOf(product.title)}
          </span>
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
