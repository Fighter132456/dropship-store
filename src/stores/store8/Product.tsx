// Ranek "Spis rzeczy", product "sticky-split": photos on sage, a wood field with the data and the buy button that stays in place, then the description.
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
import { Store8Faq } from "./Faq";
import { fontVars } from "./fonts";
import { returnsLine, splitDescription } from "./text";
import styles from "./store8.module.css";

export async function Store8Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns: facts, safety } = productFacts(tenant, product);
  const returns = isDigital(product) ? facts : returnsLine(tenant.theme_json.returns_days);
  const { lead, rest } = splitDescription(product.description);
  const shots = photos(product);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main} ${styles.after}`}>
        <section className={styles.split}>
          <div className={styles.pdpPic}>
            <ProductGallery media={shots} title={product.title} polish slideClassName={styles.slide} />
          </div>
          <div className={styles.pdpData}>
            <h1>{product.title}</h1>
            <dl className={`${styles.spec} ${styles.specBig}`}>
              <dt>Cena</dt>
              <dd className={styles.price}>{formatPrice(product.price_cents)}</dd>
              {delivery ? (
                <>
                  <dt>Dostawa</dt>
                  <dd>{delivery}</dd>
                </>
              ) : null}
              {returns ? (
                <>
                  <dt>Zwrot</dt>
                  <dd>
                    <Link href="/refund-policy">{returns}</Link>
                  </dd>
                </>
              ) : null}
            </dl>
            <AddToCartButton productId={product.id} polish className={styles.add} single={isDigital(product)} />
          </div>
        </section>

        <section className={styles.desc}>
          <h2>Opis</h2>
          <div>
            {lead ? <p className={styles.lead}>{lead}</p> : null}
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
              Wróć do spisu wszystkich rzeczy
            </Link>
          </div>
        </section>
        <Store8Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
