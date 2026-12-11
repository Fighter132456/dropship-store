// Ranek "Spis rzeczy": specsheet home. Intro, problem and plan, then one full-width row per product (photo on sage, data on wood), delivery, answers.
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
import { Store8Faq } from "./Faq";
import { fontVars } from "./fonts";
import { deliveryReturnsLine, firstSentence } from "./text";
import styles from "./store8.module.css";

export async function Store8Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns } = productFacts(tenant);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.intro}>
          <h1>Dzbanek i&nbsp;kubki do porannej kawy</h1>
          <div className={styles.sub}>
            <p>Szklany dzbanek z&nbsp;filtrem do kawy przelewowej i&nbsp;kubki: wybierasz, zamawiasz, parzysz.</p>
            <a className={styles.btn} href="#spis">
              Zobacz dzbanek i&nbsp;kubki
            </a>
          </div>
        </section>

        <section id="jak" className={styles.why}>
          <h2>Rano szukasz dzbanka i&nbsp;kubka zamiast parzyć kawę.</h2>
          <p>Każdy poranek zaczyna się od szukania. Wiemy, jak to irytuje, zanim w&nbsp;ogóle poczujesz zapach kawy.</p>
          <p>Bez stałego miejsca na sprzęt tracisz rano czas. Gdy dzbanek i&nbsp;kubek stoją na swoim miejscu, parzysz kawę od razu.</p>
          <p>Wymiary, wagę i&nbsp;materiał każdego produktu podajemy z&nbsp;karty dostawcy.</p>
          <ul className={styles.steps}>
            <li>
              <b>Wybierz</b>rzecz, której brakuje.
            </li>
            <li>
              <b>Zamów</b>i&nbsp;zapłać online.
            </li>
            <li>
              <b>Postaw</b>na&nbsp;blacie i&nbsp;parz.
            </li>
          </ul>
        </section>

        {products.length === 0 ? <p className={styles.empty}>Produkty pojawią się wkrótce.</p> : null}
        {products.map((product, i) => {
          const shot = photos(product)[0];
          const href = `/products/${product.id}`;
          const about = firstSentence(product.description);
          return (
            <article key={product.id} id={i === 0 ? "spis" : undefined} className={`${styles.row} ${i === 0 ? styles.rowFirst : ""}`}>
              <Link href={href} className={styles.ph} aria-label={product.title}>
                {shot ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={shot.url} alt={shot.alt ?? product.title} loading={i === 0 ? "eager" : "lazy"} />
                ) : null}
              </Link>
              <div className={styles.data}>
                <h2>{product.title}</h2>
                {about ? <p>{about}</p> : null}
                <dl className={styles.spec}>
                  <dt>Cena</dt>
                  <dd>{formatPrice(product.price_cents)}</dd>
                </dl>
                <Link href={href} className={styles.btn}>
                  Zobacz szczegóły
                </Link>
              </div>
            </article>
          );
        })}

        <section id="dostawa" className={styles.del}>
          <h2>Dostawa i&nbsp;zwroty</h2>
          <div>
            <p>{deliveryReturnsLine(delivery, returns)}</p>
            <p className={styles.delLinks}>
              <Link href="/refund-policy">Polityka zwrotów</Link>
              <Link href="/terms-of-service">Regulamin</Link>
            </p>
          </div>
        </section>

        <Store8Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
