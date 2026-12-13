// Tork "Rozpiska": specsheet home. The featured tool on the yellow first screen, the problem and three steps, one spec sheet per tool (photo and data swap sides), delivery, the closing buy button, answers.
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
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
import { Store10Faq } from "./Faq";
import { fontVars } from "./fonts";
import { deliveryReturnsLine, firstSentence } from "./text";
import styles from "./store10.module.css";

export async function Store10Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const { delivery, returns } = productFacts(tenant);
  const [first] = products;
  const firstShot = first ? photos(first)[0] : undefined;

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <section className={styles.hero}>
          <span className={styles.giant} aria-hidden="true">
            {tenant.name}
          </span>
          {first ? (
            <>
              <Link href={`/products/${first.id}`} className={styles.heroPic} aria-label={first.title}>
                {firstShot ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={firstShot.url} alt={firstShot.alt ?? first.title} loading="eager" />
                ) : null}
                <span className={styles.badge}>Polecamy</span>
              </Link>
              <div className={styles.heroTxt}>
                <h1>{first.title}</h1>
                <div className={styles.buyrow}>
                  <b className={styles.price}>{formatPrice(first.price_cents)}</b>
                  <BuyNowButton productId={first.id} polish className={`${styles.cta} ${styles.ctaDark}`} digital={isDigital(first)} delivery={productFacts(tenant, first).delivery} />
                </div>
                {firstSentence(first.description) ? <p className={styles.lead}>{firstSentence(first.description)}</p> : null}
              </div>
            </>
          ) : (
            <div className={styles.heroTxt}>
              <h1>Małe wkrętaki i&nbsp;końcówki do&nbsp;drobnych napraw</h1>
              <p className={styles.lead}>Produkty pojawią się wkrótce.</p>
            </div>
          )}
        </section>

        <section id="jak" className={styles.why}>
          <h2>Śruba jest mała, a&nbsp;końcówka musi pasować</h2>
          <p>Śruby w&nbsp;małym sprzęcie mają drobne łby w&nbsp;różnych kształtach. Zwykły śrubokręt z&nbsp;szuflady może do&nbsp;nich nie pasować. Dlatego przy każdym narzędziu piszemy wprost: co jest w&nbsp;zestawie, ile kosztuje i&nbsp;jak je zwrócić.</p>
          <ol className={styles.steps}>
            <li>
              <b>Wybierz</b>Zestaw końcówek, wkrętak elektryczny albo końcówki trójkątne.
            </li>
            <li>
              <b>Zamów</b>Zapłać online, bez zakładania konta.
            </li>
            <li>
              <b>Dokręć</b>Odbierz paczkę i&nbsp;weź się za swoją śrubę.
            </li>
          </ol>
        </section>

        <section id="spis" className={styles.sheet}>
          <h2>Narzędzia i&nbsp;ich rozpiska</h2>
          {products.map((product, i) => {
            const shot = photos(product)[0];
            const href = `/products/${product.id}`;
            const about = firstSentence(product.description);
            const facts = productFacts(tenant, product);
            return (
              <article key={product.id} className={`${styles.spec} ${i % 2 ? styles.flip : ""}`}>
                <Link href={href} className={styles.pic} aria-label={product.title}>
                  {shot ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={shot.url} alt={shot.alt ?? product.title} loading={i === 0 ? "eager" : "lazy"} />
                  ) : null}
                </Link>
                <div className={styles.data}>
                  <h3>{product.title}</h3>
                  {about ? <p>{about}</p> : null}
                  <dl className={styles.dl}>
                    <div>
                      <dt>Cena</dt>
                      <dd className={styles.dprice}>{formatPrice(product.price_cents)}</dd>
                    </div>
                    {facts.delivery ? (
                      <div>
                        <dt>Dostawa</dt>
                        <dd>{facts.delivery}</dd>
                      </div>
                    ) : null}
                    {facts.returns ? (
                      <div>
                        <dt>Zwrot</dt>
                        <dd>{facts.returns}</dd>
                      </div>
                    ) : null}
                  </dl>
                  <div className={styles.acts}>
                    <BuyNowButton productId={product.id} polish className={`${styles.cta} ${styles.ctaYellow}`} digital={isDigital(product)} />
                    <AddToCartButton productId={product.id} polish className={styles.ghostBtn} single={isDigital(product)} />
                    <Link href={href} className={styles.more}>
                      Zobacz opis
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section id="dostawa" className={styles.ship}>
          <h2>Dostawa i&nbsp;zwroty</h2>
          <div>
            <p>{deliveryReturnsLine(delivery, returns)}</p>
            <p className={styles.shipLinks}>
              <Link href="/refund-policy">Polityka zwrotów</Link>
              <Link href="/terms-of-service">Regulamin</Link>
            </p>
          </div>
        </section>

        {first ? (
          <section className={styles.end}>
            <h2>Zamów to, czego brakuje do&nbsp;twojej śruby</h2>
            <BuyNowButton productId={first.id} polish className={`${styles.cta} ${styles.ctaDark}`} digital={isDigital(first)} />
          </section>
        ) : null}

        <Store10Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
