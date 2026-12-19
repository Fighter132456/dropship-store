// Puco "Wieszak", product "story": the picture and the buy card first, then three short parts: why, how it helps, what you get.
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
import { Store13Faq } from "./Faq";
import { fontVars } from "./fonts";
import { nb, splitDescription } from "./text";
import styles from "./store13.module.css";

const upper = (t: string) => `${t.charAt(0).toUpperCase()}${t.slice(1)}`;
const HEADS = ["Po co Ci to", "Jak to rozwiązuje", "Co dostajesz"];

export async function Store13Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const split = splitDescription(product.description);
  const paras = [split.lead, ...split.rest].filter(Boolean);
  const digital = isDigital(product);
  const facts = productFacts(tenant, product);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.top}>
          <div className={styles.band}>
            <div className={styles.stage}>
              <div className={styles.plate}>
                <ProductGallery media={product.images_json} title={product.title} polish slideClassName={styles.slide} />
              </div>
            </div>
            <div className={styles.panel}>
              <h1>{nb(product.title)}</h1>
              <div className={styles.buyRow}>
              <p className={styles.pr}>{formatPrice(product.price_cents)}</p>
              <div className={styles.buyCol}>
                <BuyNowButton productId={product.id} polish className={`${styles.btn} ${styles.lime}`} digital={digital} delivery={`${facts.delivery}.`} />
                <AddToCartButton productId={product.id} polish className={`${styles.btn} ${styles.line}`} single={digital} />
              </div>
              </div>
              <ul className={styles.facts}>
                <li>{upper(facts.returns)}</li>
              </ul>
            </div>
          </div>
        </section>

        <article className={styles.story}>
          {paras.length >= 3 ? (
            [paras.slice(0, 1), paras.slice(1, 2), paras.slice(2)].map((group, i) => (
              <section key={i} className={i === 2 ? styles.gets : undefined}>
                <h2>{HEADS[i]}</h2>
                {group.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </section>
            ))
          ) : paras.length > 0 ? (
            <section className={styles.gets}>
              <h2>Opis</h2>
              {paras.map((para, j) => (
                <p key={j}>{para}</p>
              ))}
            </section>
          ) : null}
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

        <section className={styles.end}>
          <h2>Zadbaj o&nbsp;to, co już masz</h2>
          <BuyNowButton productId={product.id} polish className={`${styles.btn} ${styles.lime}`} digital={digital} />
        </section>
        <Store13Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
