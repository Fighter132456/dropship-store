// Tork "Rozpiska", product "spec-card": a large photo on yellow and a black data card that overlaps it on a desktop, then the description.
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { BuyNowButton } from "@/components/BuyNowButton";
import { JsonLd } from "@/components/JsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { StoreShell } from "@/components/StoreShell";
import { isDigital } from "@/lib/digital";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import { productFacts } from "@/lib/product-facts";
import { buildProductBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { ProductViewProps } from "@/stores/types";
import { Store10Faq } from "./Faq";
import { fontVars } from "./fonts";
import { splitDescription, withoutCatalogueNote } from "./text";
import styles from "./store10.module.css";

export async function Store10Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);
  const split = splitDescription(product.description);
  const [lead = "", ...rest] = withoutCatalogueNote([split.lead, ...split.rest]);
  const shots = photos(product);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.pp}>
          <div className={styles.ppPic}>
            <ProductGallery media={shots} title={product.title} polish slideClassName={styles.slide} />
          </div>
          <div className={styles.card}>
            <h1>{product.title}</h1>
            <b className={styles.cardPrice}>{formatPrice(product.price_cents)}</b>
            <div className={styles.cardActs}>
              <BuyNowButton productId={product.id} polish className={`${styles.cta} ${styles.ctaYellow}`} digital={isDigital(product)} delivery={delivery} />
              <AddToCartButton productId={product.id} polish className={styles.ghostBtn} single={isDigital(product)} />
            </div>
            {returns ? (
              <dl className={styles.cardDl}>
                <div>
                  <dt>Zwrot</dt>
                  <dd>
                    <Link href="/refund-policy">{returns}</Link>
                  </dd>
                </div>
              </dl>
            ) : null}
          </div>
        </section>

        <section className={styles.desc}>
          <h2>Opis narzędzia</h2>
          <div className={styles.descBody}>
            {lead ? <p className={styles.descLead}>{lead}</p> : null}
            {rest.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            {safety.length > 0 ? (
              <section aria-labelledby="product-safety-heading" className={styles.safety}>
                <h3 id="product-safety-heading">Bezpieczeństwo produktu</h3>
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
            <Link href="/#spis" className={styles.back}>
              Wróć do wszystkich narzędzi
            </Link>
          </div>
        </section>

        <section className={styles.end}>
          <h2>Gotowe do zamówienia</h2>
          <BuyNowButton productId={product.id} polish className={`${styles.cta} ${styles.ctaDark}`} digital={isDigital(product)} />
        </section>
        <Store10Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
