// Glina, product page: the pictures on the left in the colour of the product, everything you buy with on the right in the first phone screen
// (name, price, button, delivery, returns). Below: the description, the safety facts, the shared answers, then the other products as the wall again.
import Link from "next/link";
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
import { fontVars } from "./fonts";
import { paragraphs, tone } from "./text";
import styles from "./store.module.css";

export async function Store5Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);
  const all = await getProductsForCurrentTenant();
  const index = Math.max(0, all.findIndex((p) => p.id === product.id));
  const others = all.map((p, i) => ({ product: p, i })).filter(({ product: p }) => p.id !== product.id);
  const notes = paragraphs(product.description);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root}`}>
        <section className={styles.pdp} style={{ "--tone": tone(index) } as React.CSSProperties}>
          <div className={styles.pdpPics}>
            <ProductGallery media={product.images_json} title={product.title} polish slideClassName={styles.slide} />
          </div>
          <div className={styles.pdpBuy}>
            <Link href="/#sklep" className={styles.back}>
              ← Wszystkie produkty
            </Link>
            <h1>{product.title}</h1>
            <p className={`${styles.price} ${styles.big}`}>{formatPrice(product.price_cents)}</p>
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

        <div className={styles.help}>
          {notes.length > 0 ? (
            <section className={styles.desc} aria-labelledby="opis-h">
              <h2 id="opis-h">Opis</h2>
              {notes.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </section>
          ) : null}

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

          <FaqSection tenant={tenant} />
        </div>

        {others.length > 0 ? (
          <section className={styles.wall} aria-labelledby="inne-h">
            <h2 id="inne-h" className={styles.wallHead}>
              Pozostałe produkty
            </h2>
            {others.map(({ product: p, i }) => {
              const shot = photos(p)[0];
              return (
                <Link key={p.id} href={`/products/${p.id}`} className={`${styles.tile} ${styles.tileLow}`} style={{ "--tone": tone(i) } as React.CSSProperties}>
                  <span className={styles.shot}>
                    {shot ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={shot.url} alt={shot.alt ?? p.title} loading="lazy" />
                    ) : null}
                  </span>
                  <span className={styles.cap}>
                    <b>{p.title}</b>
                    <span className={styles.price}>{formatPrice(p.price_cents)}</span>
                  </span>
                </Link>
              );
            })}
          </section>
        ) : null}
      </main>
    </StoreShell>
  );
}
