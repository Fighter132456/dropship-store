// Kalmo, "Żółta kartka": specsheet home. A headline and one line, then one sheet per product (square photo tile beside name, first sentence, price, button),
// then the shared answers. Refuses: trust strip, icon row, kicker, section numbers, reviews.
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Store7Faq } from "./Faq";
import { fontVars } from "./fonts";
import { firstSentence } from "./text";
import styles from "./store7.module.css";

export async function Store7Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <h1 className={styles.h1}>Porządek na biurku, zapisany na żółtej kartce.</h1>
        <p className={styles.leadText}>Organizery na długopisy i pudełko na wszystko, co leży luzem.</p>

        <div id="produkty">
          {products.length === 0 ? <p className={styles.empty}>Produkty pojawią się wkrótce.</p> : null}
          {products.map((product, i) => {
            const shot = photos(product)[0];
            const about = firstSentence(product.description);
            return (
              <article key={product.id} className={styles.sheet} aria-label={product.title}>
                <Link href={`/products/${product.id}`} className={styles.tile} aria-label={product.title}>
                  {shot ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={shot.url} alt={shot.alt ?? product.title} loading={i === 0 ? "eager" : "lazy"} />
                  ) : null}
                </Link>
                <div className={styles.info}>
                  <h2>{product.title}</h2>
                  {about ? <p>{about}</p> : null}
                  <div className={styles.buy}>
                    <span className={styles.price}>{formatPrice(product.price_cents)}</span>
                    <Link href={`/products/${product.id}`} className={styles.btn}>
                      Zobacz
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <Store7Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
