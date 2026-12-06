// Glina. THESIS: the photograph is the shop. No motif, no drawn scene: each product keeps the colour of its own picture and the page is a wall of
// them, as in a photographer's catalogue. Refuses: the hero + trust strip + card grid; a decorative world standing in for the product.
// OWN-WORLD: ink (#16191F) frame, three drenched tones taken from the pictures (night blue, bottle green, graphite), glaze-clay price colour,
// Familjen Grotesk display over Figtree, square corners, no shadows, no outlines; the products are the only colour.
// STORY: the visitor sees ceramics for coffee at once, picks a picture, reads price and delivery, buys. FIRST VIEWPORT: one headline line over a
// full-width wall of full-height photographs, each with its name and price on a band in its own tone; the cart and the way to every product are in it.
// FORM: photographic wall, then one chapter per product in three different arrangements (two pictures / strip / one large) so no two repeat.
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { isDigital } from "@/lib/digital";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import { productFacts } from "@/lib/product-facts";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { Product } from "@/types/store";
import type { HomeViewProps } from "@/stores/types";
import { fontVars } from "./fonts";
import { firstSentence, tone } from "./text";
import styles from "./store.module.css";

function Pictures({ product, variant }: { product: Product; variant: number }) {
  const shots = photos(product);
  // the wall already shows the first picture: a chapter shows the others (two, a strip of three, or one large); a single-picture product repeats it
  const take = variant === 1 ? shots.slice(1, 4) : variant === 2 ? shots.slice(1, 2) : shots.slice(1, 3);
  const list = take.length ? take : shots.slice(0, 1);
  return (
    <div className={`${styles.shots} ${styles[`shots${variant}`]}`}>
      {list.map((p, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={`${p.url}-${i}`} src={p.url} alt={p.alt ?? `${product.title}, zdjęcie ${i + 1}`} loading="lazy" />
      ))}
    </div>
  );
}

export async function Store5Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const hero = tenant.theme_json.copy?.hero;
  const facts = (tenant.theme_json.trust_strip ?? []).filter((f) => !/stopce/i.test(f.detail ?? ""));

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root}`}>
        <section className={styles.lead}>
          <h1>{hero?.headline}</h1>
          <div>
            <p>{hero?.subheadline}</p>
            {products.length > 0 ? (
              <Link href="/#sklep" className={styles.cta}>
                {hero?.cta_primary ?? "Zobacz produkty"}
              </Link>
            ) : null}
          </div>
        </section>

        <section id="sklep" className={styles.wall} aria-label="Produkty">
          {products.length === 0 ? <p className={styles.empty}>Produkty pojawią się wkrótce.</p> : null}
          {products.map((product, i) => {
            const shot = photos(product)[0];
            return (
              <Link key={product.id} href={`/products/${product.id}`} className={styles.tile} style={{ "--tone": tone(i) } as React.CSSProperties}>
                <span className={styles.shot}>
                  {shot ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={shot.url} alt={shot.alt ?? product.title} loading={i < 3 ? "eager" : "lazy"} />
                  ) : null}
                </span>
                <span className={styles.cap}>
                  <b>{product.title}</b>
                  <span className={styles.price}>{formatPrice(product.price_cents)}</span>
                </span>
              </Link>
            );
          })}
        </section>

        {products.map((product, i) => {
          const { delivery } = productFacts(tenant, product);
          const variant = i % 3;
          const about = firstSentence(product.description);
          return (
            <section key={product.id} className={`${styles.chapter} ${styles[`chapter${variant}`]}`} style={{ "--tone": tone(i) } as React.CSSProperties} aria-labelledby={`p-${product.id}`}>
              <div className={styles.chText}>
                <h2 id={`p-${product.id}`}>{product.title}</h2>
                {about ? <p>{about}</p> : null}
                {delivery ? <p className={styles.dim}>Dostawa: {delivery}</p> : null}
                <p className={`${styles.price} ${styles.big}`}>{formatPrice(product.price_cents)}</p>
                <div className={styles.buy}>
                  <AddToCartButton productId={product.id} polish className={styles.button} single={isDigital(product)} />
                  <Link href={`/products/${product.id}`} className={styles.more}>
                    Szczegóły produktu
                  </Link>
                </div>
              </div>
              <Pictures product={product} variant={variant} />
            </section>
          );
        })}

        {facts.length > 0 ? (
          <section className={styles.facts} aria-label="Zakupy">
            <dl>
              {facts.map((f) => (
                <div key={f.id}>
                  <dt>{f.label}</dt>
                  <dd>{f.detail}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <div id="faq" className={styles.help}>
          <FaqSection tenant={tenant} />
        </div>
      </main>
    </StoreShell>
  );
}
