// Tabula "Półka z plikami": index home. Featured file on a red field, the buyer's need, all files on a yellow shelf, three steps, the closing button, answers.
import Link from "next/link";
import { BuyNowButton } from "@/components/BuyNowButton";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { isDigital } from "@/lib/digital";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Store11Faq } from "./Faq";
import { fontVars } from "./fonts";
import { firstSentence, nb } from "./text";
import styles from "./store11.module.css";

export async function Store11Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const [first] = products;
  const firstShot = first ? photos(first)[0] : undefined;
  const lead = first ? firstSentence(first.description) : "";

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.hero}>
          <h1>Pliki do&nbsp;pobrania i&nbsp;wypełnienia: AI w&nbsp;Twojej pracy</h1>
          {first ? (
            <>
              <div className={styles.stack}>
                <Link href={`/products/${first.id}`} className={styles.pic} aria-label={first.title}>
                  {firstShot ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={firstShot.url} alt={firstShot.alt ?? first.title} width={420} height={594} loading="eager" fetchPriority="high" />
                  ) : null}
                </Link>
                <div className={styles.sticker}>
                  <span>Polecamy</span>
                  <strong>{formatPrice(first.price_cents)}</strong>
                </div>
              </div>
              {lead ? <p className={styles.lead}>{lead}</p> : null}
              <div className={styles.heroBuy}>
                <p className={styles.heroName}>{nb(first.title)}</p>
                <BuyNowButton productId={first.id} polish className={`${styles.btn} ${styles.buy}`} digital={isDigital(first)} />
                <p className={styles.termsOnce}>
                  <Link href="/terms-of-service">Regulamin</Link>
                </p>
              </div>
            </>
          ) : (
            <p className={styles.lead}>Pliki pojawią się wkrótce.</p>
          )}
        </section>

        <section className={styles.need}>
          <div>
            <h2 className={styles.big}>Chcesz używać AI w&nbsp;pracy w&nbsp;uporządkowany sposób.</h2>
            <p className={`${styles.big} ${styles.bigY}`}>Zacznij od&nbsp;czystej kartki.</p>
          </div>
          <p className={styles.paper}>Chcesz używać AI w&nbsp;pracy, ale nie masz gotowych, uporządkowanych materiałów i&nbsp;zaczynasz od&nbsp;zera. Tu dostajesz pliki, które wypełniasz sam: arkusze planu wdrożenia AI w&nbsp;małej firmie, 60 kart dziennika testowania promptów i&nbsp;szkielety poleceń do&nbsp;pracy biurowej.<br /><br />Bez nich tracisz czas na układanie planu, dziennika i&nbsp;poleceń od&nbsp;podstaw.<br />Z&nbsp;AI da się pracować w&nbsp;porządku, krok po&nbsp;kroku.</p>
        </section>

        <section id="pliki" className={styles.shelf}>
          <h2>Wszystkie pliki na&nbsp;jednej półce</h2>
          <div className={styles.row}>
            {products.map((product, i) => {
              const shot = photos(product)[0];
              const about = firstSentence(product.description);
              return (
                <article key={product.id} className={styles.it}>
                  <div className={styles.stand}>
                    <Link href={`/products/${product.id}`} className={styles.pic} aria-label={product.title}>
                      {shot ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={shot.url} alt={shot.alt ?? product.title} loading={i === 0 ? "eager" : "lazy"} />
                      ) : null}
                    </Link>
                  </div>
                  <h3 className={styles.nm}>
                    <Link href={`/products/${product.id}`}>{nb(product.title)}</Link>
                  </h3>
                  <p className={styles.about}>{about}</p>
                  <div className={styles.acts}>
                    <strong className={styles.price}>{formatPrice(product.price_cents)}</strong>
                    <BuyNowButton productId={product.id} polish className={`${styles.btn} ${styles.buy}`} digital={isDigital(product)} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="jak" className={styles.steps}>
          <h2>Jak zacząć</h2>
          <ol>
            <li>
              <b>Wybierz</b>Planer, dziennik albo szkielety poleceń.
            </li>
            <li>
              <b>Zapłać i&nbsp;pobierz</b>Płacisz online, plik pobierasz po zakupie.
            </li>
            <li>
              <b>Wypełnij</b>Po swojemu, w&nbsp;swojej pracy.
            </li>
          </ol>
          {first ? <BuyNowButton productId={first.id} polish className={`${styles.btn} ${styles.blue}`} digital={isDigital(first)} /> : null}
        </section>

        {first ? (
          <section className={styles.end}>
            <h2>Zacznij od&nbsp;jednego pliku.</h2>
            <BuyNowButton productId={first.id} polish className={`${styles.btn} ${styles.buy}`} digital={isDigital(first)} />
          </section>
        ) : null}

        <Store11Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
