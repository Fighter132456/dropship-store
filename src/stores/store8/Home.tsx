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
import { firstSentence, returnsLine } from "./text";
import styles from "./store8.module.css";

export async function Store8Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery } = productFacts(tenant);
  const returns = returnsLine(tenant.theme_json.returns_days);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main} ${styles.after}`}>
        <section className={styles.intro}>
          <h1>Dzbanek i&nbsp;kubki do porannej kawy</h1>
          <div className={styles.sub}>
            <p>Szklany dzbanek z&nbsp;filtrem i&nbsp;kubki, dzięki którym poranna kawa ma swoje miejsce na blacie.</p>
            <a className={styles.btn} href="#spis">
              Przejrzyj spis
            </a>
          </div>
        </section>

        <section id="jak" className={styles.why}>
          <h2>Rano nie masz porządku przy stanowisku do parzenia.</h2>
          <p>
            Sprzęt jest rozrzucony, a&nbsp;kawa trzymana w&nbsp;kilku miejscach. Wiemy, jak to jest, gdy kawa miała być chwilą spokoju, a&nbsp;jest pierwszym bałaganem
            dnia. Tak być nie musi. Bez porządku każdy poranek zaczyna się od szukania; gdy dzbanek i&nbsp;kubek stoją na swoim miejscu przy stanowisku, zaczyna się od
            parzenia.
          </p>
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
            <p>
              {delivery ? `Dostawa: ${delivery}. ` : ""}
              {returns ? `Zwroty: ${returns}. ` : ""}
              Zasady zwrotów opisuje polityka zwrotów.
            </p>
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
