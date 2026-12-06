// Glina, "Szałwiowy stół": editorial home. A big serif line, then the products laid out like a magazine spread (one large, two smaller, sides
// alternating), a short closing note and the shared answers. Refuses: hero + photo + button, trust strip, icon cards, kicker lines.
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { getFaqItems } from "@/lib/faq-content";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Spread } from "./Cards";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

export async function Store5Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const hero = tenant.theme_json.copy?.hero;

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.main}`}>
        <div className={styles.head}>
          <h1>{hero?.headline}</h1>
          <p>{hero?.subheadline}</p>
        </div>

        <section id="produkty" className={styles.products} aria-label="Produkty">
          {products.length === 0 ? <p className={styles.empty}>Produkty pojawią się wkrótce.</p> : <Spread products={products} eagerFirst />}
        </section>

        <section className={styles.end}>
          <h2>Do popołudniowej herbaty i porannej kawy.</h2>
          <p>{tenant.name} wybiera ceramikę do codziennego picia kawy i herbaty. Czas dostawy i zasady zwrotu są przy każdym produkcie, obok przycisku.</p>
        </section>

        <div className={styles.light}>
          <FaqSection tenant={tenant} />
        </div>
      </main>
    </StoreShell>
  );
}
