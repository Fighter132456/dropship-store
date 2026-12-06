// Glina, product page "story": picture, name, price, button and delivery/returns in the first phone screen; below, a long page: the description
// in large type, the other photographs one per row, product facts, the shared answers, then the other products.
import { AddToCartButton } from "@/components/AddToCartButton";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { StoreShell } from "@/components/StoreShell";
import { isDigital } from "@/lib/digital";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import { productFacts } from "@/lib/product-facts";
import { getProductsForCurrentTenant } from "@/lib/products";
import { buildProductBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { ProductViewProps } from "@/stores/types";
import { Spread } from "./Cards";
import { fontVars } from "./fonts";
import { splitDescription } from "./text";
import styles from "./store.module.css";

export async function Store5Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);
  const all = await getProductsForCurrentTenant();
  const others = all.filter((p) => p.id !== product.id);
  const { lead, rest } = splitDescription(product.description);
  const more = photos(product).slice(1);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.pdp}>
          <div className={styles.pdpPics}>
            <ProductGallery media={product.images_json} title={product.title} polish slideClassName={styles.slide} />
          </div>
          <div className={styles.buy}>
            <h1>{product.title}</h1>
            <p className={styles.pdpPrice}>{formatPrice(product.price_cents)}</p>
            <AddToCartButton productId={product.id} polish className={styles.button} single={isDigital(product)} />
            <dl className={styles.lines}>
              {delivery ? (
                <div>
                  <dt>Dostawa</dt>
                  <dd>{delivery}</dd>
                </div>
              ) : null}
              <div>
                <dt>Zwroty</dt>
                <dd>{returns}</dd>
              </div>
            </dl>
          </div>
        </section>

        <div className={styles.story}>
          {lead ? <p className={styles.leadText}>{lead}</p> : null}
          {rest.map((para, i) => (
            <p key={i} className={styles.para}>
              {para}
            </p>
          ))}
          {more.map((p, i) => (
            <div key={`${p.url}-${i}`} className={`${styles.frame} ${i % 2 ? styles.land : styles.port}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.url} alt={p.alt ?? `${product.title}, zdjęcie ${i + 2}`} loading="lazy" />
            </div>
          ))}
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

        <div className={styles.light}>
          <FaqSection tenant={tenant} />
        </div>

        {others.length > 0 ? (
          <section className={styles.more} aria-labelledby="inne-h">
            <h2 id="inne-h">Do tego stołu</h2>
            <Spread products={others} />
          </section>
        ) : null}
      </main>
    </StoreShell>
  );
}
