import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { JsonLd } from "@/components/JsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { StoreShell } from "@/components/StoreShell";
import { formatPrice } from "@/lib/format";
import { DOWNLOAD_LIMIT, isDigital } from "@/lib/digital";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { productFacts } from "@/lib/product-facts";
import { buildProductBreadcrumbSchema, buildProductSchema } from "@/lib/schema";
import { getSiteOrigin } from "@/lib/site-url";
import type { ProductViewProps } from "@/stores/types";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

/** One frame for every cover: the whole A4 page is visible (contain), never cropped. */
const SLIDE = "aspect-[1/1.414] bg-white rounded-[4px] p-[2%] [&_img]:object-contain";

export async function Store3Product({ tenant, product }: ProductViewProps) {
  const siteOrigin = await getSiteOrigin(tenant);
  const email = getTenantSupportEmail(tenant);
  const { delivery, returns } = productFacts(tenant, product);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root}`}>
        {/* the dark desk spans the screen; the two columns keep their width inside it */}
        <div className={styles.pdp}>
          <Link href="/" className={styles.back}>
            ← Wszystkie pliki
          </Link>
          <div className={styles.shot}>
            <ProductGallery media={product.images_json} title={product.title} polish slideClassName={SLIDE} />
          </div>
          <div className={styles.buy}>
            <h1>{product.title}</h1>
            <p className={styles.price}>{formatPrice(product.price_cents)}</p>
            <AddToCartButton productId={product.id} polish className={styles.button} single={isDigital(product)} />
            <ul className={styles.facts}>
              {delivery ? <li>Plik: {delivery}</li> : null}
              <li>Zwroty: {returns}</li>
              <li>Płatność przez Stripe</li>
            </ul>
            {product.description
              ?.split(/\n{2,}/)
              .filter((para) => para.trim())
              .map((para, i) => <p key={i}>{para}</p>)}
            <section className={styles.how} aria-labelledby="how-heading">
              <h2 id="how-heading">Jak to działa</h2>
              <ol>
                <li>Płacisz przez Stripe Checkout i zaznaczasz zgodę na natychmiastowe dostarczenie pliku.</li>
                <li>Link do pobrania pojawia się na stronie potwierdzenia, a ten sam odnośnik dostajesz w e-mailu.</li>
                <li>Pobierasz plik PDF (do {DOWNLOAD_LIMIT} razy) i drukujesz w domu w pionowym formacie A4.</li>
              </ol>
              <p>
                Reklamacje opisuje <Link href="/refund-policy">polityka zwrotów i reklamacji</Link>. Pytania: <a href={`mailto:${email}`}>{email}</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
    </StoreShell>
  );
}
