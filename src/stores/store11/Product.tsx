// Tabula "Półka z plikami", product "story": the cover and the buy block first, then the buyer's situation, what they get, how to start.
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { BuyNowButton } from "@/components/BuyNowButton";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { isDigital } from "@/lib/digital";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import { buildProductBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { ProductViewProps } from "@/stores/types";
import { Store11Faq } from "./Faq";
import { fontVars } from "./fonts";
import { nb, splitDescription } from "./text";
import styles from "./store11.module.css";

export async function Store11Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const split = splitDescription(product.description);
  const paras = [split.lead, ...split.rest].filter(Boolean);
  const shot = photos(product)[0];
  const digital = isDigital(product);
  const title = nb(product.title);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.phero}>
          <span className={styles.pic}>
            {shot ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={shot.url} alt={shot.alt ?? product.title} loading="eager" />
            ) : null}
          </span>
          <div className={styles.info}>
            <h1>{title}</h1>
            <b className={styles.pprice}>{formatPrice(product.price_cents)}</b>
            <div className={styles.pacts}>
              <BuyNowButton productId={product.id} polish className={`${styles.btn} ${styles.buy}`} digital={digital} />
              <AddToCartButton productId={product.id} polish className={`${styles.btn} ${styles.add}`} single={digital} />
            </div>
            <dl className={styles.facts}>
              <div>
                <dt>Forma</dt>
                <dd>Plik do pobrania</dd>
              </div>
              <div>
                <dt>Zasady zakupu i&nbsp;odstąpienia</dt>
                <dd>
                  <Link href="/terms-of-service">Regulamin</Link>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={`${styles.st} ${styles.s1}`}>
          <div className={styles.in}>
            <h2>Twoja sytuacja</h2>
            <p>Chcesz używać AI w&nbsp;pracy, ale nie masz gotowych, uporządkowanych materiałów i&nbsp;zaczynasz od&nbsp;zera. Bez nich tracisz czas na układanie planu, dziennika i&nbsp;poleceń od&nbsp;podstaw.</p>
          </div>
        </section>

        <div className={styles.pair}>
          <section className={`${styles.st} ${styles.s2}`}>
            <h2>Co dostajesz</h2>
            <div className={styles.copy}>
              {paras.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {shot ? (
              <div className={styles.crop} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.url} alt="" loading="lazy" />
              </div>
            ) : null}
          </section>
          <section className={`${styles.st} ${styles.s3}`}>
            <h2>Jak zacząć</h2>
            <ol>
              <li>
                <b>Kup plik</b>Kliknij „Kup teraz” i&nbsp;zapłać online.
              </li>
              <li>
                <b>Pobierz</b>Plik pobierasz po zakupie.
              </li>
              <li>
                <b>Wypełnij</b>Uzupełnij pola własnymi danymi.
              </li>
            </ol>
          </section>
        </div>

        <section className={styles.end}>
          <h2>{title}</h2>
          <div className={styles.endActs}>
            <b className={styles.pprice}>{formatPrice(product.price_cents)}</b>
            <BuyNowButton productId={product.id} polish className={`${styles.btn} ${styles.buy}`} digital={digital} />
            <AddToCartButton productId={product.id} polish className={`${styles.btn} ${styles.add}`} single={digital} />
          </div>
        </section>
        <Store11Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
