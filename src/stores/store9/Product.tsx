// Opora "Karta sprzętu", product "sticky-split": photo plate that stays in place on a desktop, then name, price, buy button, delivery and returns tiles, dark "Co dostajesz" panel, steps.
import Link from "next/link";
import { BuyNowButton } from "@/components/BuyNowButton";
import { AddToCartButton } from "@/components/AddToCartButton";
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
import { Store9Faq } from "./Faq";
import { fontVars } from "./fonts";
import { nb, splitDescription, withoutCatalogueNote } from "./text";
import styles from "./store9.module.css";

export async function Store9Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);
  const split = splitDescription(product.description);
  const paras = withoutCatalogueNote([split.lead, ...split.rest]);
  const shots = photos(product);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <div className={`${styles.w} ${styles.sp}`}>
          <div className={styles.pdpPic}>
            <ProductGallery media={shots} title={product.title} polish slideClassName={styles.slide} />
          </div>
          <div className={styles.pdpData}>
            <h1>{nb(product.title)}</h1>
            <p className={styles.price}>{formatPrice(product.price_cents)}</p>
            <div className={styles.buyRow}>
              <BuyNowButton productId={product.id} polish className={styles.add} digital={isDigital(product)} />
              <AddToCartButton productId={product.id} polish className={styles.addAlt} single={isDigital(product)} />
            </div>
            {delivery || returns ? (
              <div className={styles.facts}>
                {delivery ? (
                  <p>
                    <b>Dostawa</b>
                    {delivery}
                  </p>
                ) : null}
                {returns ? (
                  <p>
                    <b>Zwrot</b>
                    <Link href="/refund-policy">{returns}</Link>
                  </p>
                ) : null}
              </div>
            ) : null}
            {paras.length > 0 ? (
              <section className={styles.panel} aria-labelledby="co-dostajesz">
                <h2 id="co-dostajesz">Co dostajesz</h2>
                {paras.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </section>
            ) : null}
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
            <ol className={styles.stepsP}>
              <li>
                <b>1</b>Zamów i&nbsp;zapłać online
              </li>
              <li>
                <b>2</b>Odbierz paczkę
              </li>
              <li>
                <b>3</b>Ćwicz na&nbsp;podłodze w&nbsp;domu
              </li>
            </ol>
            <Link href="/#sprzet" className={styles.back}>
              Wróć do całego sprzętu
            </Link>
          </div>
        </div>
        <Store9Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
