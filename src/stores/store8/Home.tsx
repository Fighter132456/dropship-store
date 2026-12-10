// Tafla "Poranny blat": one big photo on a white frame (logo and cart sit on it), the headline, the products in a lookbook, one note, the answers.
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Store8Faq } from "./Faq";
import { fontVars } from "./fonts";
import { firstSentence } from "./text";
import styles from "./store8.module.css";

export async function Store8Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const items = products.map((product) => {
    const shot = photos(product)[0];
    return { product, img: shot?.url ?? null, alt: shot?.alt ?? product.title, about: firstSentence(product.description) };
  });
  const first = items[0];

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root}`}>
        <section className={styles.stage}>
          <div className={styles.frame}>
            {first?.img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={first.img} alt={first.alt} fetchPriority="high" />
            ) : null}
          </div>
        </section>
        <section className={styles.lead}>
          <h1>Rzeczy do kawy przelewowej, które trzymają blat w porządku.</h1>
          <div className={styles.side}>
            <p>Szklany dzbanek z filtrem, pojemnik z akacji na mieloną kawę i bambusowy kubek do domowego parzenia.</p>
            {first ? (
              <Link className={styles.go} href={`/products/${first.product.id}`}>
                {first.product.title} <span>{formatPrice(first.product.price_cents)}</span>
              </Link>
            ) : null}
          </div>
        </section>
        <section id="produkty" className={styles.shelf} aria-labelledby="blat-h">
          <h2 id="blat-h">Na blacie</h2>
          {items.length === 0 ? (
            <p className={styles.empty}>Produkty pojawią się wkrótce.</p>
          ) : (
            <div className={styles.strip}>
              {items.map(({ product, img, alt, about }) => (
                <Link key={product.id} className={styles.item} href={`/products/${product.id}`}>
                  <div className={styles.ph}>
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img} alt={alt} loading="lazy" />
                    ) : null}
                  </div>
                  <div className={styles.row}>
                    <h3>{product.title}</h3>
                    <span className={styles.price}>{formatPrice(product.price_cents)}</span>
                  </div>
                  {about ? <p>{about}</p> : null}
                </Link>
              ))}
            </div>
          )}
        </section>
        <section className={styles.note}>
          <h2>Kawa, filtr i kubek w jednym miejscu przy parzeniu.</h2>
          <div>
            <p>
              {tenant.name} zbiera kilka prostych rzeczy ze szkła, drewna akacjowego i bambusa. Czas dostawy i zasady zwrotu są przy każdym produkcie,
              obok przycisku.
            </p>
            <nav className={styles.links} aria-label="Informacje">
              <Link href="/#pytania">Pytania</Link>
              <Link href="#kontakt">Kontakt</Link>
              <Link href="/cart">Koszyk</Link>
            </nav>
          </div>
        </section>
        <Store8Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
