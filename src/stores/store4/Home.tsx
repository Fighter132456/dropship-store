// Tala "Wrzos i len". Masthead (in the header), the claim, tall photo frames (one per product), then a plum band that lists every product with its price.
import Link from "next/link";
import type { CSSProperties } from "react";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { mainPhoto } from "@/lib/media";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Store4Faq } from "./Faq";
import { fontVars } from "./fonts";
import { firstSentence } from "./text";
import styles from "./store.module.css";

/** Desktop columns so the last row is never a lone card. */
function columns(count: number): number {
  if (count <= 3) return Math.max(count, 1);
  return count % 3 === 1 && count % 2 === 0 ? 2 : 3;
}

export async function Store4Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const hero = tenant.theme_json.copy?.hero;
  const gridStyle = { "--cols": columns(products.length) } as CSSProperties;

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.page}`}>
        <h1 className={styles.claim}>{hero?.headline}</h1>

        {products.length > 0 ? (
          <section className={styles.tri} style={gridStyle} aria-label="Produkty">
            {products.map((product, i) => {
              const photo = mainPhoto(product);
              return (
                <Link key={product.id} href={`/products/${product.id}`} className={styles.card}>
                  <span className={styles.fr}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {photo ? <img src={photo.url} alt="" loading={i === 0 ? "eager" : "lazy"} /> : null}
                  </span>
                  <h2 className={styles.cardTitle}>{product.title}</h2>
                </Link>
              );
            })}
          </section>
        ) : (
          <p className={styles.empty}>Produkty pojawią się wkrótce.</p>
        )}

        {products.length > 0 ? (
          <section id="lista" className={styles.band} aria-labelledby="lista-h">
            <div className={styles.bandIn}>
              <h2 id="lista-h">Wszystko, co stoi na biurku {tenant.name}.</h2>
              {products.map((product) => {
                const desc = firstSentence(product.description);
                return (
                  <article key={product.id} className={styles.row}>
                    <h3>{product.title}</h3>
                    {desc ? <p className={styles.d}>{desc}</p> : <span />}
                    <p className={styles.p}>{formatPrice(product.price_cents)}</p>
                    <Link href={`/products/${product.id}`} className={styles.b} aria-label={`Zobacz: ${product.title}`}>
                      Zobacz
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        <div className={styles.faqWrap}>
          <Store4Faq tenant={tenant} />
        </div>
      </main>
    </StoreShell>
  );
}
