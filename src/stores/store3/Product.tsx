import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { JsonLd } from "@/components/JsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { StoreShell } from "@/components/StoreShell";
import { formatPrice } from "@/lib/format";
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
  const { delivery, returns } = productFacts(tenant, product);

  return (
    <StoreShell tenant={tenant}>
      <JsonLd data={[buildProductSchema(product, tenant, siteOrigin), buildProductBreadcrumbSchema(tenant, product, siteOrigin)]} />
      <main className={`flex-1 ${fontVars} ${styles.root} ${styles.pdp}`}>
        <Link href="/" className={styles.back}>
          ← Wszystkie pliki
        </Link>
        <div className={styles.shot}>
          <ProductGallery media={product.images_json} title={product.title} polish slideClassName={SLIDE} />
        </div>
        <div className={styles.buy}>
          <h1>{product.title}</h1>
          <p className={styles.price}>{formatPrice(product.price_cents)}</p>
          <AddToCartButton productId={product.id} polish className={styles.button} />
          <ul className={styles.facts}>
            {delivery ? <li>Plik: {delivery}</li> : null}
            <li>Zwroty: {returns}</li>
            <li>Płatność przez Stripe</li>
          </ul>
          {product.description
            ?.split(/\n{2,}/)
            .filter((para) => para.trim())
            .map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </main>
    </StoreShell>
  );
}
