// Tork "Przegląd", product "story": a white field with the big photo, name, price and button on the first screen, then a close-up with the description, then three steps.
import Link from "next/link";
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
import { Store10Faq } from "./Faq";
import { fontVars } from "./fonts";
import { splitDescription, withoutCatalogueNote } from "./text";
import styles from "./store10.module.css";

export async function Store10Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns, safety } = productFacts(tenant, product);
  const split = splitDescription(product.description);
  const paras = withoutCatalogueNote([split.lead, ...split.rest]);
  const shots = photos(product);
  const detail = shots[0];

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.pdp}>
          <div className={styles.pdpPic}>
            <ProductGallery media={shots} title={product.title} polish slideClassName={styles.slide} />
          </div>
          <div className={styles.pdpData}>
            <h1>{product.title}</h1>
            <p className={styles.price}>{formatPrice(product.price_cents)}</p>
            <AddToCartButton productId={product.id} polish className={styles.add} single={isDigital(product)} />
            <ul className={styles.facts}>
              {delivery ? <li>{delivery}</li> : null}
              {returns ? (
                <li>
                  <Link href="/refund-policy">{returns}</Link>
                </li>
              ) : null}
            </ul>
          </div>
        </section>

        <section className={styles.close}>
          {detail ? (
            <div className={styles.zoom} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={detail.url} alt="" loading="lazy" />
            </div>
          ) : null}
          <div className={styles.closeText}>
            <h2>Z&nbsp;bliska</h2>
            {paras.map((para, i) => (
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
            <Link href="/" className={styles.back}>
              Wróć do wszystkich narzędzi
            </Link>
          </div>
        </section>

        <section className={`${styles.steps} ${styles.stepsDark}`}>
          <h2>Jak zamówić</h2>
          <ol>
            <li>
              <b>Dodaj do koszyka</b>
            </li>
            <li>
              <b>Zapłać online</b>
            </li>
            <li>
              <b>Odbierz przesyłkę</b>
            </li>
          </ol>
        </section>
        <Store10Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
