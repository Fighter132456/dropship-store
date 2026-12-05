// Tala "Dzień na biurku". THESIS: a calm, light home office, not a gadget catalogue. FIRST VIEWPORT: headline, one line, one button
// beside a large photo of a product on a real desk. Trust strip under it, then the products as framed cards on a linen background.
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

export async function Store4Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const hero = tenant.theme_json.copy?.hero;
  const star = products.find((p) => mainPhoto(p));
  const photo = star ? mainPhoto(star) : null;

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root}`}>
        <div className={styles.wrap}>
          <section className={styles.hero}>
            <div>
              <h1>{hero?.headline}</h1>
              <p>{hero?.subheadline}</p>
              <Link href="#products" className={styles.button}>
                {hero?.cta_primary}
              </Link>
            </div>
            {star && photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo.url} alt={photo.alt ?? star.title} fetchPriority="high" className={styles.heroImg} />
            ) : null}
          </section>

          <ul aria-label="Zakupy w sklepie" className={styles.trust}>
            {(tenant.theme_json.trust_strip ?? []).map((item) => (
              <li key={item.id}>
                <i aria-hidden="true" />
                <span>
                  <strong>{item.label}</strong> {item.detail}
                </span>
              </li>
            ))}
          </ul>

          <section id="products" className={styles.products}>
            <h2>Na biurku</h2>
            {products.length > 0 ? (
              <div className={styles.grid}>
                {products.map((product) => {
                  const p = mainPhoto(product);
                  return (
                    <Link key={product.id} href={`/products/${product.id}`} className={styles.card}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p ? <img src={p.url} alt="" loading="lazy" /> : <span className={styles.noPhoto} />}
                      <h3>{product.title}</h3>
                      <span className={styles.price}>{formatPrice(product.price_cents)}</span>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p>Produkty pojawią się wkrótce.</p>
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
