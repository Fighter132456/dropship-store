// Opora "Karta sprzętu": specsheet home. Headline and a round mat with every product, then one full-width card per product (photo plate, dark data panel), problem, steps, delivery, answers.
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import { productFacts } from "@/lib/product-facts";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Store9Faq } from "./Faq";
import { fontVars } from "./fonts";
import { deliveryReturnsLine, firstSentence, nb } from "./text";
import styles from "./store9.module.css";

export async function Store9Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns } = productFacts(tenant);
  const mat = products.slice(0, 3);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={`${styles.w} ${styles.lead}`}>
          <h1>Gumy oporowe do&nbsp;ćwiczeń w&nbsp;mieszkaniu</h1>
          <div className={styles.cta}>
            <a className={styles.btn} href="#sprzet">
              Zobacz sprzęt
            </a>
          </div>
          {mat.length > 0 ? (
            <div className={styles.mat} data-n={mat.length}>
              {mat.map((product, i) => {
                const shot = photos(product)[0];
                return (
                  <Link key={product.id} href={`/products/${product.id}`} aria-label={product.title}>
                    {shot ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={shot.url} alt="" loading={i === 0 ? "eager" : "lazy"} />
                    ) : null}
                  </Link>
                );
              })}
            </div>
          ) : null}
          <div className={styles.sub}>
            <p>Prosty sprzęt, który czeka w&nbsp;domu na wieczorny trening. Bez dojazdu i&nbsp;bez karnetu.</p>
          </div>
        </section>

        <section id="sprzet" className={`${styles.w} ${styles.sheets}`} aria-label="Sprzęt">
          {products.length === 0 ? <p className={styles.empty}>Produkty pojawią się wkrótce.</p> : null}
          {products.map((product, i) => {
            const shot = photos(product)[0];
            const href = `/products/${product.id}`;
            const about = firstSentence(product.description);
            return (
              <article key={product.id} className={`${styles.sh} ${i % 2 === 1 ? styles.rv : ""}`}>
                <Link href={href} className={styles.ph} aria-label={product.title}>
                  {shot ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={shot.url} alt={shot.alt ?? product.title} loading="lazy" />
                  ) : null}
                </Link>
                <div className={styles.data}>
                  <dl>
                    <dt>Sprzęt</dt>
                    <dd className={styles.n}>{nb(product.title)}</dd>
                    {about ? (
                      <>
                        <dt>Opis</dt>
                        <dd className={styles.d}>{nb(about)}</dd>
                      </>
                    ) : null}
                    <dt>Cena</dt>
                    <dd className={styles.pr}>{formatPrice(product.price_cents)}</dd>
                  </dl>
                  <Link href={href} className={styles.btn}>
                    Zobacz szczegóły
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        <section className={`${styles.w} ${styles.prob}`}>
          <h2>Wieczorem nie chce się już wychodzić z&nbsp;domu.</h2>
          <p>
            Dojazd i&nbsp;karnet zjadają czas po&nbsp;pracy. Ćwiczenie nie powinno zależeć od&nbsp;tego, czy zdążysz na&nbsp;siłownię. Gdy sprzęt leży w&nbsp;szafce, jest pod ręką, kiedy masz chwilę.
          </p>
        </section>

        <section id="kroki" className={`${styles.w} ${styles.stepsBox}`}>
          <h2>Jak zacząć</h2>
          <ol className={styles.steps}>
            <li>
              <b>1</b>Wybierz gumę oporową
            </li>
            <li>
              <b>2</b>Zamów i&nbsp;zapłać online
            </li>
            <li>
              <b>3</b>Ćwicz w&nbsp;domu
              <p className={styles.after}>Po&nbsp;wszystkim ćwiczysz w&nbsp;domu, zamiast dojeżdżać na&nbsp;siłownię.</p>
            </li>
          </ol>
        </section>

        <section id="dostawa" className={styles.del}>
          <div className={styles.w}>
            <h2>Dostawa i&nbsp;zwroty</h2>
            <p>{deliveryReturnsLine(delivery, returns) || "Koszt i termin dostawy zobaczysz w koszyku, zanim zapłacisz."}</p>
            <p className={styles.delLinks}>
              <Link href="/refund-policy">Polityka zwrotów</Link>
              <Link href="/terms-of-service">Regulamin</Link>
            </p>
          </div>
        </section>

        <Store9Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
