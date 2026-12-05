// Kreska "Arkusz porównania". THESIS: the shop is one printed table sheet. FIRST VIEWPORT: headline and one line, then the sheet itself:
// files are columns, facts are rows (cover, name, purpose, format, price). Under it three steps, then help in a drawing-style footer.
import { JsonLd } from "@/components/JsonLd";
import { StoreShell } from "@/components/StoreShell";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Store3Faq, store3FaqItems } from "./faq";
import { fontVars } from "./fonts";
import { Sheet } from "./Sheet";
import styles from "./store.module.css";

export async function Store3Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const hero = tenant.theme_json.copy?.hero;
  const faq = store3FaqItems(tenant, siteOrigin);
  const items = products.map((product, i) => ({ product, n: i + 1 }));

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(faq)} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className={`flex-1 ${fontVars} ${styles.root}`}>
        <div className={styles.w}>
          <section className={styles.intro}>
            <h1>{hero?.headline}</h1>
            <p>{hero?.subheadline}</p>
          </section>

          <section id="arkusz" className={styles.anchor} aria-label="Arkusz porównania plików">
            {items.length > 0 ? <Sheet items={items} /> : <p className={styles.empty}>Pliki pojawią się wkrótce.</p>}
          </section>

          <ol className={styles.steps} aria-label="Jak to działa">
            <li>
              <b>1</b>Wybierasz plik w arkuszu
            </li>
            <li>
              <b>2</b>Pobierasz go jako PDF
            </li>
            <li>
              <b>3</b>Drukujesz i wypełniasz długopisem
            </li>
          </ol>

          <Store3Faq items={faq} className={styles.faq} />
        </div>
      </main>
    </StoreShell>
  );
}
