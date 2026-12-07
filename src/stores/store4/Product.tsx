// Tala "Wrzos i len", product page: on a phone the white card (name, price, button, delivery, returns) comes first, so the button is never under the fixed cookie bar; the big photo frame follows. On desktop the card overlaps the frame.
// Under it the full description, the safety facts when the owner has entered them, the questions.
import Link from "next/link";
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
import { Store4Faq } from "./Faq";
import { fontVars } from "./fonts";
import { paragraphs } from "./text";
import styles from "./store.module.css";

/** One frame for every supplier photo: the whole product is visible (contain), never cropped. */
const SLIDE = styles.slide;

export async function Store4Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);
  const notes = paragraphs(product.description);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.page}`}>
        <div className={styles.pdp}>
          <div className={styles.stage}>
            <div className={styles.shot}>
              <ProductGallery media={product.images_json} title={product.title} polish slideClassName={SLIDE} />
            </div>
            <section className={styles.spec} aria-label="Zamówienie">
              <Link href="/#lista" className={styles.back}>
                ← Wszystkie produkty
              </Link>
              <h1>{product.title}</h1>
              <p className={styles.price}>{formatPrice(product.price_cents)}</p>
              <AddToCartButton productId={product.id} polish className={styles.button} single={isDigital(product)} />
              <ul className={styles.facts}>
                {delivery ? (
                  <li>
                    <b>Dostawa:</b> {delivery}
                  </li>
                ) : null}
                <li>
                  <b>Zwroty:</b> {returns}
                </li>
              </ul>
            </section>
          </div>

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

          <div className={styles.faqWrap}>
            <Store4Faq tenant={tenant} />
          </div>
        </div>
      </main>
    </StoreShell>
  );
}
