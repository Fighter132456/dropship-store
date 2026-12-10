// Kalmo "Lampa": masthead, a big headline, then product photos in a sideways lookbook row, one statement, the answers.
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { getFaqItems } from "@/lib/faq-content";
import { photos } from "@/lib/media";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Store7Faq } from "./Faq";
import { fontVars } from "./fonts";
import { Rail } from "./Rail";
import { firstSentence } from "./text";
import styles from "./store7.module.css";

export async function Store7Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const items = products.map((product) => {
    const shot = photos(product)[0];
    return { product, img: shot?.url ?? null, alt: shot?.alt ?? product.title, about: firstSentence(product.description) };
  });

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <h1 className={styles.h1}>Białe rzeczy na biurko. Nic ponad to.</h1>
        <p className={styles.sub}>Organizery, które trzymają długopisy i drobiazgi w jednym miejscu.</p>
        <div id="produkty" className={styles.shelf}>
          {items.length === 0 ? <p className={styles.empty}>Produkty pojawią się wkrótce.</p> : <Rail items={items} />}
        </div>
        <section className={styles.night}>
          <p>Długopisy w jednym miejscu, blat wolny na resztę dnia.</p>
          <span>Dostawa i zwroty są opisane przy każdym produkcie, obok przycisku kupna.</span>
        </section>
        <Store7Faq tenant={tenant} />
      </main>
    </StoreShell>
  );
}
