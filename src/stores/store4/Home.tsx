// Tala "Plan biurka". THESIS: the shop is a drawing sheet of a desk seen from above. FIRST VIEWPORT: sheet label, headline, then the plan
// itself: every product is a point with its photo, number and name. Under it the legend (one strip per product), then help as notes on the sheet.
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
import { Plan, sheetNo } from "./Plan";
import { firstSentence } from "./text";
import styles from "./store.module.css";

export async function Store4Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const hero = tenant.theme_json.copy?.hero;
  const items = products.map((product, i) => ({ product, n: i + 1 }));

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.sheet}`}>
        <div className={styles.w}>
          <section className={styles.top}>
            <span className={styles.mono}>{hero?.eyebrow}</span>
            <h1>{hero?.headline}</h1>
            <p>{hero?.subheadline}</p>
            <div className={styles.dim} aria-hidden="true">
              <span className={styles.mono}>blat</span>
              <i />
            </div>
            <div id="plan" className={styles.anchor}>
              {items.length > 0 ? <Plan items={items} /> : <p className={styles.empty}>Produkty pojawią się wkrótce.</p>}
            </div>
            <div className={styles.cap}>
              <span className={styles.mono}>Wybierz punkt na planie</span>
              <span className={styles.mono}>albo przewiń do legendy ↓</span>
            </div>
          </section>

          <section id="legenda" className={styles.legend} aria-labelledby="legenda-h">
            <div className={styles.lh}>
              <h2 id="legenda-h">Legenda</h2>
              <span className={styles.mono}>rzeczy zaznaczone na planie</span>
            </div>
            {items.map(({ product, n }) => {
              const photo = mainPhoto(product);
              const desc = firstSentence(product.description);
              return (
                <article key={product.id} className={styles.strip}>
                  <span className={styles.no}>{sheetNo(n)}</span>
                  <span className={styles.frame} data-label="Detal">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {photo ? <img src={photo.url} alt="" loading="lazy" /> : null}
                  </span>
                  <div className={styles.txt}>
                    <h3>
                      <Link href={`/products/${product.id}`} className={styles.cover}>
                        {product.title}
                      </Link>
                    </h3>
                    {desc ? <p>{desc}</p> : null}
                  </div>
                  <div className={styles.by}>
                    <span className={styles.price}>{formatPrice(product.price_cents)}</span>
                    <span className={styles.button} aria-hidden="true">
                      Zobacz rzecz
                    </span>
                  </div>
                </article>
              );
            })}
          </section>

          <div className={styles.notes}>
            <FaqSection tenant={tenant} />
          </div>
        </div>
      </main>
    </StoreShell>
  );
}
