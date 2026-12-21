// Kubik "Walizka z góry": editorial home inside the suitcase shell. Header "in-hero" (mark + cart are the first compartment).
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
import { Store14Faq } from "./Faq";
import { fontVars } from "./fonts";
import { firstSentence, nb, splitDescription } from "./text";
import styles from "./store14.module.css";

const upper = (t: string) => `${t.charAt(0).toUpperCase()}${t.slice(1)}`;

export async function Store14Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const [first, ...rest] = products;
  const firstShot = first ? photos(first)[0] : undefined;
  const firstParts = first ? splitDescription(first.description) : { lead: "", rest: [] as string[] };
  const firstText = [firstParts.lead, firstParts.rest[0]].filter(Boolean).join(" ");
  const facts = productFacts(tenant, first);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <div className={styles.wrap}>
          <div className={`${styles.shell} ${styles.homeShell}`}>
            <section className={`${styles.k} ${styles.g} ${styles.h}`}>
              <h1>Organizery i&nbsp;torby na wyjazd</h1>
              <p className={styles.sub}>Każda rzecz we własnej przegródce: ubrania, kable, kosmetyki i&nbsp;buty osobno.</p>
            </section>

            {first ? (
              <article className={styles.ft}>
                <Link href={`/products/${first.id}`} className={`${styles.k} ${styles.fp}`} aria-label={first.title}>
                  {firstShot ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={firstShot.url} alt={firstShot.alt ?? first.title} width={640} height={640} loading="eager" fetchPriority="high" />
                  ) : null}
                </Link>
                <div className={`${styles.k} ${styles.g} ${styles.fl}`}>
                  <span className={styles.chip}>Polecamy</span>
                  <h2 className={styles.t}>{nb(first.title)}</h2>
                  <div className={styles.buy}>
                    <p className={styles.pr}>{formatPrice(first.price_cents)}</p>
                    <BuyNowButton productId={first.id} polish className={styles.btn} digital={isDigital(first)} delivery={`${facts.delivery}.`} />
                  </div>
                  {firstText ? <p className={styles.d}>{firstText}</p> : null}
                </div>
              </article>
            ) : (
              <p className={`${styles.k} ${styles.g} ${styles.empty}`}>Produkty pojawią się wkrótce.</p>
            )}

            {rest.length > 0 ? (
              <div id="rzeczy" className={`${styles.trio} ${rest.length === 3 ? styles.three : ""}`}>
                {rest.map((product, i) => {
                  const shot = photos(product)[0];
                  return (
                    <article key={product.id} className={styles.pc}>
                      <Link href={`/products/${product.id}`} className={`${styles.k} ${styles.pp}`} aria-label={product.title}>
                        {shot ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={shot.url} alt={shot.alt ?? product.title} loading={i === 0 ? "eager" : "lazy"} />
                        ) : null}
                      </Link>
                      <div className={`${styles.k} ${styles.g} ${styles.pl}`}>
                        <h3 className={styles.t}>
                          <Link href={`/products/${product.id}`}>{nb(product.title)}</Link>
                        </h3>
                        <div className={styles.buy}>
                          <p className={styles.pr}>{formatPrice(product.price_cents)}</p>
                          <BuyNowButton productId={product.id} polish className={styles.btn} digital={isDigital(product)} />
                        </div>
                        <p className={styles.d}>{firstSentence(product.description)}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : null}

            <section className={`${styles.k} ${styles.co} ${styles.pb}`}>
              <h2>Rzeczy luzem w&nbsp;walizce</h2>
              <div>
                <p>Żeby znaleźć koszulkę albo czyste skarpetki, przekopujesz całą walizkę. Ładowarki i&nbsp;kable giną na dnie. Brudne buty albo wylany szampon mogą zabrudzić czyste ubrania.</p>
                <p>
                  <strong>Bez przegródek za każdym razem układasz wszystko sam od zera.</strong>
                </p>
              </div>
            </section>
          </div>

          <section className={styles.sh} aria-labelledby="kroki-h">
            <h2 id="kroki-h">Od wyboru do spakowanej walizki</h2>
            <ol className={styles.st}>
              <li>
                <h3>Wybierz</h3>
                <p>Zdecyduj, co chcesz uporządkować: ubrania, kable, kosmetyki albo buty.</p>
              </li>
              <li>
                <h3>Zapłać</h3>
                <p>Zamówienie opłacasz online przez Stripe Checkout.</p>
              </li>
              <li>
                <h3>Spakuj się</h3>
                <p>Paczka przychodzi do Ciebie. Każda grupa rzeczy trafia do swojej przegródki.</p>
              </li>
            </ol>
          </section>

          <section id="dostawa" className={styles.cta}>
            <h2>Dostawa i&nbsp;zwroty</h2>
            <p>
              {facts.delivery}. {upper(facts.returns)}.
            </p>
            {first ? <BuyNowButton productId={first.id} polish className={`${styles.btn} ${styles.lime}`} digital={isDigital(first)} /> : null}
          </section>

          <Store14Faq tenant={tenant} />
        </div>
      </main>
    </StoreShell>
  );
}
