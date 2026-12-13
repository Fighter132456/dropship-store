// Tork "Przegląd": lookbook home. First column with the headline and the button, a strip of white panels beside it, an enlarged detail, three steps, delivery, answers.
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
import { Store10Faq } from "./Faq";
import { fontVars } from "./fonts";
import { Strip } from "./Strip";
import { deliveryReturnsLine, firstSentence } from "./text";
import styles from "./store10.module.css";

export async function Store10Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns } = productFacts(tenant);
  const first = products[0];
  const firstShot = first ? photos(first)[0] : undefined;

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.hero}>
          <div className={styles.intro}>
            <h1>Wkrętaki do małych śrub i&nbsp;magnetyczna mata robocza</h1>
            <p>Widzisz, co dostajesz, zanim cokolwiek zamówisz.</p>
            {first ? (
              <Link className={styles.btn} href={`/products/${first.id}`}>
                Zobacz narzędzia
              </Link>
            ) : null}
          </div>
          {products.length === 0 ? (
            <p className={styles.empty}>Produkty pojawią się wkrótce.</p>
          ) : (
            <Strip>
              {products.map((product, i) => {
                const shot = photos(product)[0];
                return (
                  <Link key={product.id} href={`/products/${product.id}`} className={styles.panel}>
                    <span className={styles.ph}>
                      {shot ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={shot.url} alt={shot.alt ?? product.title} loading={i < 2 ? "eager" : "lazy"} />
                      ) : null}
                    </span>
                    <h2>{product.title}</h2>
                    <b>{formatPrice(product.price_cents)}</b>
                  </Link>
                );
              })}
            </Strip>
          )}
        </section>

        {firstShot ? (
          <section className={styles.close}>
            <div className={styles.zoom} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={firstShot.url} alt="" loading="lazy" />
            </div>
            <div className={styles.closeText}>
              <h2>Zobacz, co jest w&nbsp;zestawie</h2>
              <ul className={styles.kit}>
                {products.map((product) => {
                  const lead = firstSentence(product.description);
                  return (
                    <li key={product.id}>
                      <Link href={`/products/${product.id}`}>
                        <b>{product.title}</b>
                        {lead ? <span>{lead}</span> : null}
                        <em>{formatPrice(product.price_cents)}</em>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <p>{deliveryReturnsLine(delivery, returns)}</p>
            </div>
          </section>
        ) : null}

        <section id="jak" className={styles.steps}>
          <h2>Od zamówienia do śruby</h2>
          <ol>
            <li>
              <b>Wybierz narzędzie</b>
              <span>Przeczytaj opis i&nbsp;sprawdź cenę.</span>
            </li>
            <li>
              <b>Zamów i&nbsp;zapłać online</b>
              <span>Płatność online, bez wychodzenia ze sklepu.</span>
            </li>
            <li>
              <b>Odbierz przesyłkę</b>
              <span>I&nbsp;zabierz się do naprawy.</span>
            </li>
          </ol>
        </section>

        <section id="dostawa" className={styles.del}>
          <div>
            <h2>Dostawa i&nbsp;zwroty</h2>
            <p>{deliveryReturnsLine(delivery, returns)}</p>
            <p className={styles.delLinks}>
              <Link href="/refund-policy">Polityka zwrotów</Link>
              <Link href="/terms-of-service">Regulamin</Link>
            </p>
          </div>
        </section>

        <Store10Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
