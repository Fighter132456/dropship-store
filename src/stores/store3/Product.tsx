// Kreska "Arkusz porównania", product page: the file card is a table. Left the cover (and extra pages), right a table of rows:
// file, price, button, format, after purchase, returns, description. Under it the other files in the same sheet.
// On a phone the order is file, price and button first, then the cover, then the other rows.
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { JsonLd } from "@/components/JsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { StoreShell } from "@/components/StoreShell";
import { DOWNLOAD_LIMIT, isDigital } from "@/lib/digital";
import { formatPrice } from "@/lib/format";
import { productFacts } from "@/lib/product-facts";
import { getProductsForCurrentTenant } from "@/lib/products";
import { buildProductBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { ProductViewProps } from "@/stores/types";
import { Store3Faq, store3FaqItems } from "./faq";
import { fontVars } from "./fonts";
import { Sheet } from "./Sheet";
import { paragraphs } from "./text";
import styles from "./store.module.css";

/** One frame for every cover: the whole A4 page is visible (contain), never cropped. */
const SLIDE = `${styles.slide}`;

export async function Store3Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { returns } = productFacts(tenant, product);
  const faq = store3FaqItems(tenant, siteOrigin);
  const all = await getProductsForCurrentTenant();
  const others = all.map((p, i) => ({ product: p, n: i + 1 })).filter(({ product: p }) => p.id !== product.id);
  const notes = paragraphs(product.description);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root}`}>
        <div className={`${styles.w} ${styles.pdp}`}>
          <Link href="/#arkusz" className={styles.back}>
            ← Arkusz plików
          </Link>

          <div className={styles.card}>
            <div className={styles.shot}>
              <ProductGallery media={product.images_json} title={product.title} polish slideClassName={SLIDE} />
            </div>

            <div className={styles.rows}>
              <div className={`${styles.row} ${styles.rName}`}>
                <span className={styles.rh}>Plik</span>
                <div className={styles.cell}>
                  <h1>{product.title}</h1>
                </div>
              </div>
              <div className={`${styles.row} ${styles.rPrice}`}>
                <span className={styles.rh}>Cena</span>
                <div className={`${styles.cell} ${styles.pr}`}>
                  <span>{formatPrice(product.price_cents)}</span>
                </div>
              </div>
              <div className={`${styles.row} ${styles.rBuy}`}>
                <span className={`${styles.rh} ${styles.e}`} />
                <div className={styles.cell}>
                  <AddToCartButton productId={product.id} polish className={styles.button} single={isDigital(product)} />
                </div>
              </div>
              <div className={`${styles.row} ${styles.rMore}`}>
                <span className={styles.rh}>Format</span>
                <div className={styles.cell}>A4, PDF do druku</div>
              </div>
              <div className={`${styles.row} ${styles.rMore}`}>
                <span className={styles.rh}>Po zakupie</span>
                <div className={styles.cell}>Pobierasz plik jako PDF (do {DOWNLOAD_LIMIT} razy) i drukujesz w domu.</div>
              </div>
              <div className={`${styles.row} ${styles.rMore}`}>
                <span className={styles.rh}>Zwroty</span>
                <div className={styles.cell}>
                  {returns}. Szczegóły: <Link href="/refund-policy">polityka zwrotów i reklamacji</Link>.
                </div>
              </div>
              {notes.length > 0 ? (
                <div className={`${styles.row} ${styles.rMore} ${styles.rLast}`}>
                  <span className={styles.rh}>Opis</span>
                  <div className={`${styles.cell} ${styles.desc}`}>
                    {notes.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {others.length > 0 ? (
            <section className={styles.compare} aria-labelledby="porownaj-h">
              <h2 id="porownaj-h">Porównaj z drugim plikiem</h2>
              <Sheet items={others} />
            </section>
          ) : null}

          <Store3Faq items={faq} className={styles.faq} />
        </div>
      </main>
    </StoreShell>
  );
}
