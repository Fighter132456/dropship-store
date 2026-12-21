// Kubik "Walizka z góry", product "sticky-split": the picture sticks on the left, the buy card and the long description on the right.
import { AddToCartButton } from "@/components/AddToCartButton";
import { BuyNowButton } from "@/components/BuyNowButton";
import { JsonLd } from "@/components/JsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { StoreShell } from "@/components/StoreShell";
import { isDigital } from "@/lib/digital";
import { formatPrice } from "@/lib/format";
import { productFacts } from "@/lib/product-facts";
import { buildProductBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { ProductViewProps } from "@/stores/types";
import { Store14Faq } from "./Faq";
import { fontVars } from "./fonts";
import { nb, splitDescription } from "./text";
import styles from "./store14.module.css";

const upper = (t: string) => `${t.charAt(0).toUpperCase()}${t.slice(1)}`;

export async function Store14Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const split = splitDescription(product.description);
  const paras = [split.lead, ...split.rest].filter(Boolean);
  const digital = isDigital(product);
  const facts = productFacts(tenant, product);
  const media = (product.images_json ?? []).filter((m, i, all) => all.findIndex((o) => o.url === m.url) === i);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <div className={styles.wrap}>
          <div className={`${styles.shell} ${styles.prodShell}`}>
            <div className={`${styles.k} ${styles.gal}${media.length < 3 ? ` ${styles.solo}` : ""}`}>
              <ProductGallery media={media} title={product.title} polish slideClassName={styles.slide} />
            </div>
            <div className={`${styles.k} ${styles.g} ${styles.in}`}>
              <h1 className={styles.t}>{nb(product.title)}</h1>
              <p className={styles.pr}>{formatPrice(product.price_cents)}</p>
              <div className={styles.bt}>
                <BuyNowButton productId={product.id} polish className={styles.btn} digital={digital} />
                <AddToCartButton productId={product.id} polish className={`${styles.btn} ${styles.out}`} single={digital} />
              </div>
              <dl className={styles.facts}>
                <div>
                  <dt>Dostawa</dt>
                  <dd>{upper(facts.delivery)}</dd>
                </div>
                <div>
                  <dt>Zwrot</dt>
                  <dd>{upper(facts.returns)}</dd>
                </div>
                <div>
                  <dt>Płatność</dt>
                  <dd>Online, przy zamówieniu</dd>
                </div>
              </dl>
            </div>
            {paras.length > 0 ? (
              <article className={`${styles.k} ${styles.ds}`}>
                <h2>Po co Ci to</h2>
                {paras.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
                {facts.safety.length > 0 ? (
                  <dl className={styles.safety}>
                    {facts.safety.map((row) => (
                      <div key={row.label}>
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </article>
            ) : null}
            <section className={`${styles.k} ${styles.co} ${styles.s3}`}>
              <h2>Jak kupić</h2>
              <ol className={styles.st}>
                <li>
                  <h3>Dodaj</h3>
                  <p>Kliknij „Kup teraz” albo dodaj do koszyka.</p>
                </li>
                <li>
                  <h3>Zapłać</h3>
                  <p>Zamówienie opłacasz online.</p>
                </li>
                <li>
                  <h3>Spakuj się</h3>
                  <p>Wkładasz rzeczy na ich miejsce.</p>
                </li>
              </ol>
            </section>
          </div>
          <Store14Faq tenant={tenant} />
        </div>
      </main>
    </StoreShell>
  );
}
