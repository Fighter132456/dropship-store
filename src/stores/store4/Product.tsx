// Tala "Plan biurka", product page: a drawing sheet. The photo is the drawing; everything you buy with sits in the title block under it
// (number, name, price, quantity and button, delivery, returns). Below: technical description, notes (FAQ), the other points of the plan.
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { StoreShell } from "@/components/StoreShell";
import { isDigital } from "@/lib/digital";
import { formatPrice } from "@/lib/format";
import { productFacts } from "@/lib/product-facts";
import { getProductsForCurrentTenant } from "@/lib/products";
import { buildProductBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { ProductViewProps } from "@/stores/types";
import { fontVars } from "./fonts";
import { Plan, sheetNo } from "./Plan";
import { paragraphs } from "./text";
import styles from "./store.module.css";

/** One frame for every supplier photo: whole product visible, never cropped, on the same pale ground. */
const SLIDE = `${styles.slide}`;

export async function Store4Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);
  const all = await getProductsForCurrentTenant();
  const index = all.findIndex((p) => p.id === product.id);
  const n = index >= 0 ? index + 1 : 1;
  const others = all.map((p, i) => ({ product: p, n: i + 1 })).filter(({ product: p }) => p.id !== product.id);
  const notes = paragraphs(product.description);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.sheet}`}>
        <div className={`${styles.w} ${styles.pdp}`}>
          <div className={styles.strap}>
            <Link href="/#plan" className={styles.back}>
              ← Plan biurka
            </Link>
            <span className={styles.mono}>Arkusz {sheetNo(n)} · Detal</span>
          </div>

          <div className={styles.drawing}>
            <span className={`${styles.mono} ${styles.viewA}`}>widok A</span>
            <ProductGallery media={product.images_json} title={product.title} polish slideClassName={SLIDE} />
          </div>

          <section className={styles.block} aria-label="Tabliczka rysunku">
            <div className={styles.cNr}>
              <span className={styles.mono}>Nr</span>
              <span className={styles.no}>{sheetNo(n)}</span>
            </div>
            <div className={styles.cName}>
              <span className={styles.mono}>Nazwa</span>
              <h1>{product.title}</h1>
            </div>
            <div className={styles.cPrice}>
              <span className={styles.mono}>Cena</span>
              <p className={styles.price}>{formatPrice(product.price_cents)}</p>
            </div>
            <div className={styles.cBuy}>
              <span className={styles.mono}>Ilość</span>
              <AddToCartButton productId={product.id} polish className={styles.button} single={isDigital(product)} />
            </div>
            {delivery ? (
              <div className={styles.cRow}>
                <span className={styles.mono}>Dostawa</span>
                <p>{delivery}</p>
              </div>
            ) : null}
            <div className={styles.cRow}>
              <span className={styles.mono}>Zwroty</span>
              <p>{returns}</p>
            </div>
          </section>

          {notes.length > 0 ? (
            <section className={styles.spec} aria-labelledby="opis-h">
              <div className={styles.lh}>
                <h2 id="opis-h">Opis techniczny</h2>
                <span className={styles.mono}>SKU {product.sku}</span>
              </div>
              <ol>
                {notes.map((para, i) => (
                  <li key={i} data-n={`${i + 1}.`}>
                    {para}
                  </li>
                ))}
              </ol>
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

          <div className={styles.notes}>
            <FaqSection tenant={tenant} />
          </div>

          {others.length > 0 ? (
            <section className={styles.more} aria-labelledby="inne-h">
              <div className={styles.lh}>
                <h2 id="inne-h">Inne punkty z planu</h2>
                <span className={styles.mono}>wróć na plan</span>
              </div>
              <Plan items={others} compact />
            </section>
          ) : null}
        </div>
      </main>
    </StoreShell>
  );
}
