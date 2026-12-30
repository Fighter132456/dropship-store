// Puco "Wieszak": masthead, editorial home. Featured product on navy, all the rest on a violet field, the buyer's need, delivery, answers.
import Link from "next/link";
import { BuyNowButton } from "@/components/BuyNowButton";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { isDigital } from "@/lib/digital";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import { productFacts } from "@/lib/product-facts";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Store13Faq } from "./Faq";
import { fontVars } from "./fonts";
import { firstSentence, nb } from "./text";
import styles from "./store13.module.css";

const upper = (t: string) => `${t.charAt(0).toUpperCase()}${t.slice(1)}`;

export async function Store13Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const [first, ...rest] = products;
  const firstShot = first ? photos(first)[0] : undefined;
  const lead = first ? firstSentence(first.description) : "";
  const facts = productFacts(tenant, first);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.hero}>
          <h1>Buty i&nbsp;ubrania w&nbsp;porządku</h1>
          {first ? (
            <div className={styles.band}>
              <div className={styles.stage}>
                <Link href={`/products/${first.id}`} className={styles.plate} aria-label={first.title}>
                  {firstShot ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={firstShot.url} alt={firstShot.alt ?? first.title} width={640} height={480} loading="eager" fetchPriority="high" />
                  ) : null}
                </Link>
              </div>
              <div className={styles.panel}>
                <p className={styles.t1}>{nb(first.title)}</p>
                <div className={styles.priceRow}>
                  <p className={styles.pr}>{formatPrice(first.price_cents)}</p>
                  <span className={styles.tag}>Polecamy</span>
                </div>
                <div className={styles.buy}>
                  <BuyNowButton productId={first.id} polish className={`${styles.btn} ${styles.lime}`} digital={isDigital(first)} delivery={`${facts.delivery}.`} />
                  <Link href={`/products/${first.id}`} className={`${styles.btn} ${styles.line}`}>
                    Zobacz opis
                  </Link>
                </div>
                {lead ? <p className={styles.d1}>{lead}</p> : null}
              </div>
            </div>
          ) : (
            <p className={styles.empty}>Produkty pojawią się wkrótce.</p>
          )}
        </section>

        {rest.length > 0 ? (
          <section id="rzeczy" className={styles.ed}>
            <h2>Szafa w&nbsp;porządku</h2>
            <div className={`${styles.grid} ${rest.length === 3 ? styles.three : ""}`}>
              {rest.map((product, i) => {
                const shot = photos(product)[0];
                return (
                  <article key={product.id} className={styles.it}>
                    <Link href={`/products/${product.id}`} className={styles.arch} aria-label={product.title}>
                      {shot ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={shot.url} alt={shot.alt ?? product.title} loading={i === 0 ? "eager" : "lazy"} />
                      ) : null}
                    </Link>
                    <div className={styles.body}>
                      <h3>
                        <Link href={`/products/${product.id}`}>{nb(product.title)}</Link>
                      </h3>
                      <p className={styles.about}>{firstSentence(product.description)}</p>
                      <p className={styles.itPr}>{formatPrice(product.price_cents)}</p>
                      <div className={styles.buy}>
                        <BuyNowButton productId={product.id} polish className={`${styles.btn} ${styles.lime}`} digital={isDigital(product)} />
                        <Link href={`/products/${product.id}`} className={`${styles.btn} ${styles.outline}`}>
                          Zobacz opis
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        <section className={styles.need}>
          <div className={styles.in}>
            <h2>Chcesz zadbać o&nbsp;buty i&nbsp;ubrania</h2>
            <p>W&nbsp;Puco znajdziesz szczotkę i&nbsp;gąbki nano do czyszczenia butów, kulki do ich odświeżania oraz rolkę żelową do zbierania sierści i&nbsp;kłaczków z&nbsp;ubrań.</p>
            <p className={styles.stake}>Bez własnych przyborów sam szukasz, czym to zrobić.</p>
            <ol className={styles.steps}>
              <li>
                <span className={styles.num} aria-hidden="true">1</span>
                <span>
                  <b>Wybierz rzecz</b>
                  do butów albo do ubrań
                </span>
              </li>
              <li>
                <span className={styles.num} aria-hidden="true">2</span>
                <span>
                  <b>Zapłać online</b>
                  przez Stripe Checkout
                </span>
              </li>
              <li>
                <span className={styles.num} aria-hidden="true">3</span>
                <span>
                  <b>Odbierz paczkę</b>
                  i&nbsp;zadbaj o&nbsp;to, co masz
                </span>
              </li>
            </ol>
          </div>
        </section>

        <section id="dostawa" className={styles.dr}>
          <h2>Dostawa i&nbsp;zwroty</h2>
          <p>
            {facts.delivery}. {upper(facts.returns)}.
          </p>
          <nav aria-label="Zasady">
            <Link href="/refund-policy">Zwroty</Link>
            <Link href="/terms-of-service">Regulamin</Link>
          </nav>
          {first ? <BuyNowButton productId={first.id} polish className={`${styles.btn} ${styles.lime}`} digital={isDigital(first)} /> : null}
        </section>

        <Store13Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
