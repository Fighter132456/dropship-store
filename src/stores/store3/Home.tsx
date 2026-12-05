// Rytm "Nocny zeszyt". THESIS: a well-made notebook on a dark desk. FIRST VIEWPORT: centred headline, one line, one button,
// an hour ruler 6:00-22:00. Trust strip, then the files as cream pages with whole A4 covers.
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { mainPhoto } from "@/lib/media";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

export async function Store3Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const hero = tenant.theme_json.copy?.hero;

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root}`}>
        <div className={styles.wrap}>
          <section className={styles.hero}>
            <h1>{hero?.headline}</h1>
            <p>{hero?.subheadline}</p>
            <Link href="#products" className={styles.button}>
              {hero?.cta_primary}
            </Link>
            <div className={styles.hours} aria-hidden="true" />
            <div className={styles.hrs} aria-hidden="true">
              <span>6:00</span>
              <span>22:00</span>
            </div>
          </section>

          <ul aria-label="Zakupy w sklepie" className={styles.trust}>
            {(tenant.theme_json.trust_strip ?? []).map((item) => (
              <li key={item.id}>
                <strong>{item.label}</strong> {item.detail}
              </li>
            ))}
          </ul>

          <section id="products" className={styles.products}>
            <h2>Pliki w sklepie</h2>
            {products.length > 0 ? (
              <div className={styles.grid}>
                {products.map((product) => {
                  const p = mainPhoto(product);
                  return (
                    <Link key={product.id} href={`/products/${product.id}`} className={styles.card}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p ? <img src={p.url} alt={product.title} loading="lazy" /> : <span className={styles.noPhoto} />}
                      <h3>{product.title}</h3>
                      <span className={styles.price}>{formatPrice(product.price_cents)}</span>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p>Pliki pojawią się wkrótce.</p>
            )}
          </section>

          <div className={styles.faq}>
            <FaqSection tenant={tenant} />
          </div>
        </div>
      </main>
    </StoreShell>
  );
}
