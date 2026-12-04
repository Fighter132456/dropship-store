// Kudlo "Makatka". THESIS: a kitchen hanging stitched for a home with animals, not a product grid under a banner. OWN-WORLD: white
// linen, red and cobalt cross stitch, a wooden hoop, dashed seams. STORY: read the motto, see the cat in the tunnel, pick, buy.
// FIRST VIEWPORT: stitched motto and red button beside the hoop (hoop first on a phone). FORM: embroidery sampler, seed 005aa1d3.
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { MoodVideo } from "@/components/MoodVideo";
import { Reveal } from "@/components/Reveal";
import { StoreShell } from "@/components/StoreShell";
import { getFaqItems } from "@/lib/faq-content";
import { formatPrice } from "@/lib/format";
import { isPolishLegal } from "@/lib/legal-content";
import { mainPhoto, photos } from "@/lib/media";
import { buildFaqPageSchema, buildItemListSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { HomeViewProps } from "@/stores/types";
import { Stitched } from "./Stitched";
import styles from "./store.module.css";

export async function Store1Home({ tenant, products }: HomeViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const polish = isPolishLegal(tenant);
  const hero = tenant.theme_json.copy?.hero;
  const star = products.find((p) => mainPhoto(p));
  // one big place and fours beside and below it fill the rows exactly; other counts get an even, centred set
  const lead = products.length % 4 === 1 && products.length > 1;

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={buildFaqPageSchema(getFaqItems(tenant, siteOrigin))} />
      {products.length > 0 ? <JsonLd data={buildItemListSchema(products, siteOrigin)} /> : null}
      <main className="flex-1">
        <section className={styles.hero}>
          <div>
            <h1>
              <Stitched text={hero?.headline ?? tenant.name} />
            </h1>
            <p>{hero?.subheadline}</p>
            <Link href="#products" className={styles.button}>
              {hero?.cta_primary ?? "Zobacz produkty"}
            </Link>
          </div>
          {star ? (
            <div className={styles.hoop}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mainPhoto(star)!.url} alt={mainPhoto(star)!.alt ?? star.title} fetchPriority="high" />
              </figure>
            </div>
          ) : null}
        </section>

        <section id="products" className={styles.cloth}>
          <div className={`${styles.edge} ${styles.edgeWhite}`} aria-hidden="true" />
          <div className={styles.wrap}>
            <h2>{polish ? "Do zabawy, do miski, do sierści" : "Products"}</h2>
            {products.length > 0 ? (
              <div className={lead ? styles.grid : styles.row}>
                {products.map((product, index) => {
                  // the hoop already shows this product's main photo: its card takes the next shot, so the page never repeats a picture
                  const photo = (product === star && photos(product)[1]) || mainPhoto(product);
                  return (
                    <Reveal key={product.id} className={lead && index === 0 ? `${styles.cell} ${styles.lead}` : styles.cell} delay={(index % 4) * 0.06}>
                      <Link href={`/products/${product.id}`} className={styles.card}>
                        <figure>
                          {photo ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={photo.url} alt="" loading="lazy" />
                          ) : null}
                        </figure>
                        <h3>{product.title}</h3>
                        <span className={styles.price}>{formatPrice(product.price_cents)}</span>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <p className={styles.empty}>{polish ? "Produkty pojawią się wkrótce." : "No products available yet."}</p>
            )}
          </div>
        </section>

        <ul aria-label="Zakupy w sklepie" className={styles.trust}>
          {(tenant.theme_json.trust_strip ?? []).map((item) => (
            <li key={item.id}>
              <strong>{item.label}</strong>
              {item.detail}
            </li>
          ))}
        </ul>
        <MoodVideo video={tenant.theme_json.mood_video} polish={polish} />
        <div className={styles.faq}>
          <FaqSection tenant={tenant} />
        </div>
      </main>
    </StoreShell>
  );
}
