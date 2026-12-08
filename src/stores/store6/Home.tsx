// Ład, "Blat": spotlight home. The logo is the first word of a big serif headline, then one product per screen with the sides alternating,
// three large lines for who it is for, and the shared answers set as plain type. Refuses: hero + photo + button, trust strip, icon cards, kicker lines.
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Store6Faq } from "./Faq";
import { fontVars } from "./fonts";
import { firstSentence } from "./text";
import styles from "./store6.module.css";

export async function Store6Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <div className={styles.wrap}>
          <h1 className={styles.h1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/stores/store6/logo.svg" alt={tenant.name} width={240} height={120} />
            Porządek w małej kuchni.
          </h1>

          <div id="produkty" className={styles.products}>
            {products.length === 0 ? <p className={styles.empty}>Produkty pojawią się wkrótce.</p> : null}
            {products.map((product, i) => {
              const shot = photos(product)[0];
              const about = firstSentence(product.description);
              const lead = i === 0;
              return (
                <section key={product.id} className={`${lead ? styles.lead : styles.spot} ${!lead && i % 2 === 1 ? styles.r : ""}`} aria-label={product.title}>
                  <Link href={`/products/${product.id}`} className={styles.pic} aria-label={product.title}>
                    {shot ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={shot.url} alt={shot.alt ?? product.title} loading={i < 2 ? "eager" : "lazy"} />
                    ) : null}
                  </Link>
                  <div className={styles.info}>
                    <h2>{product.title}</h2>
                    {about ? <p>{about}</p> : null}
                    <div className={styles.buy}>
                      <span className={styles.price}>{formatPrice(product.price_cents)}</span>
                      <Link href={`/products/${product.id}`} className={styles.btn}>
                        Zobacz
                      </Link>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          <section className={styles.for} aria-label={`Dla kogo jest ${tenant.name}`}>
            <p className={styles.big}>Mała kuchnia w bloku.</p>
            <p className={styles.big}>Pierwszy tydzień po przeprowadzce.</p>
            <p className={styles.big}>Prezent na parapetówkę.</p>
            <p className={styles.txt}>{tenant.name} to kilka prostych rzeczy, które porządkują zlew, blat i ścianę. Bez remontu i bez wymiany szafek.</p>
          </section>

          <Store6Faq tenant={tenant} />
        </div>
      </main>
    </StoreShell>
  );
}
