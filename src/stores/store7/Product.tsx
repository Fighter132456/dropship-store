// Kalmo "Lampa", product "story": photo and purchase first, then the story, the other photos full width, the other products.
import { AddToCartButton } from "@/components/AddToCartButton";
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
import { Store7Faq } from "./Faq";
import { fontVars } from "./fonts";
import { Rail } from "./Rail";
import { firstSentence, splitDescription } from "./text";
import styles from "./store7.module.css";

export async function Store7Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);
  const { lead, rest } = splitDescription(product.description);
  const shots = photos(product);
  const others = (await getProductsForCurrentTenant())
    .filter((p) => p.id !== product.id)
    .map((p) => {
      const shot = photos(p)[0];
      return { product: p, img: shot?.url ?? null, alt: shot?.alt ?? p.title, about: firstSentence(p.description) };
    });

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.pdp}>
          <div className={`${styles.plate} ${styles.pdpPic}`}>
            <ProductGallery media={shots.slice(0, 1)} title={product.title} polish slideClassName={styles.slide} />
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
          </div>
        </section>

        <section className={styles.story}>
          {lead ? <p className={styles.storyLead}>{lead}</p> : null}
          {rest.map((para, i) => (
            <p key={i} className={styles.storyText}>
              {para}
            </p>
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
        </section>

        {shots.length > 1 ? (
          <div className={styles.more}>
            {shots.slice(1).map((shot) => (
              <div key={shot.url} className={styles.plate}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.url} alt={shot.alt ?? product.title} loading="lazy" />
              </div>
            ))}
          </div>
        ) : null}

        {others.length > 0 ? (
          <div id="produkty" className={styles.shelf}>
            <h2 className={styles.moreH}>Pozostałe produkty</h2>
            <Rail items={others} />
          </div>
        ) : null}
        <Store7Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
