// Ład, product page "sticky-split": the gallery stays in view on the left while the name, price, button and delivery/returns lines sit on the right.
// On a phone the picture is capped so the name, price and button fit in the first screen. The description does not repeat delivery or returns.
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
import { Store6Faq } from "./Faq";
import { fontVars } from "./fonts";
import { splitDescription } from "./text";
import styles from "./store6.module.css";

export async function Store6Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);
  const { lead, rest } = splitDescription(product.description);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <div className={styles.wrap}>
          <section className={styles.pdp}>
            <div className={styles.pdpPics}>
              <ProductGallery media={product.images_json} title={product.title} polish slideClassName={styles.slide} />
            </div>
            <div className={styles.pdpInfo}>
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
              <div className={styles.desc}>
                {lead ? <p className={styles.descLead}>{lead}</p> : null}
                {rest.map((para, i) => (
                  <p key={i}>{para}</p>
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
            </div>
          </section>
          <Store6Faq tenant={tenant} />
        </div>
      </main>
    </StoreShell>
  );
}
