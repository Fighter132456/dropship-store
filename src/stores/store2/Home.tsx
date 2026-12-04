// PawNest "Mapa wybiegu". THESIS: the shop is a dog's park map, not a product grid under a banner. OWN-WORLD: flat lobes of grass,
// sun, lilac and sky with ink capsules; one grotesque. STORY: see the dog on its bed, pick a place, buy. FIRST VIEWPORT: headline and
// yellow capsule button beside the photo in a swelling green lobe (photo first on a phone). FORM: zoo guide map, seed 02f87884.
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { MoodVideo } from "@/components/MoodVideo";
import { isPolishLegal } from "@/lib/legal-content";
import { Reveal } from "@/components/Reveal";
import { StoreShell } from "@/components/StoreShell";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { mainPhoto } from "@/lib/media";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Arrow } from "./Arrow";
import { placeOf } from "./places";
import styles from "./store.module.css";

export async function Store2Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const hero = tenant.theme_json.copy?.hero;
  const withPhoto = products.filter((p) => mainPhoto(p));
  const bed = withPhoto.find((p) => placeOf(p.title) === "Polana drzemek");
  const star = bed ?? withPhoto[0];

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className="flex-1">
        <section className={styles.hero}>
          <div>
            <h1>{hero?.headline}</h1>
            <p>{hero?.subheadline}</p>
            <Link href="#products" className={styles.button}>
              {hero?.cta_primary}
              <Arrow />
            </Link>
          </div>
          {star ? (
            <div className={styles.land}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mainPhoto(star)!.url} alt={mainPhoto(star)!.alt ?? star.title} fetchPriority="high" />
              </figure>
              {bed ? (
                <span className={styles.pin}>
                  <b />
                  Tu śpi pies
                </span>
              ) : null}
            </div>
          ) : null}
        </section>

        <section id="products" className={styles.sea}>
          <div className={styles.wrap}>
            <h2>Dokąd dziś, piesku?</h2>
            {products.length > 0 ? (
              <div className={styles.grid}>
                {products.map((product, index) => {
                  const photo = mainPhoto(product);
                  return (
                    <Reveal key={product.id} className={styles.cell} delay={(index % 2) * 0.08}>
                      <Link href={`/products/${product.id}`} className={styles.place}>
                        <figure>
                          {photo ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={photo.url} alt="" loading="lazy" />
                          ) : null}
                        </figure>
                        <div>
                          <span className={styles.where}>{placeOf(product.title)}</span>
                          <h3>{product.title}</h3>
                          <span className={styles.price}>{formatPrice(product.price_cents)}</span>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <p>Produkty pojawią się wkrótce.</p>
            )}
          </div>
        </section>

        <section aria-label="Zakupy w sklepie" className={styles.trust}>
          <ul>
            {(tenant.theme_json.trust_strip ?? []).map((item) => (
              <li key={item.id}>
                <strong>{item.label}</strong> {item.detail}
              </li>
            ))}
          </ul>
        </section>
        <MoodVideo video={tenant.theme_json.mood_video} polish={isPolishLegal(tenant)} />
        <div className={styles.faq}>
          <FaqSection tenant={tenant} />
        </div>
      </main>
    </StoreShell>
  );
}
