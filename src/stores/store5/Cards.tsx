import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { photos } from "@/lib/media";
import type { Product } from "@/types/store";
import { firstSentence } from "./text";
import styles from "./store.module.css";

function Card({ product, shape, lead, eager }: { product: Product; shape: "a" | "b" | "c" | "wide"; lead?: boolean; eager?: boolean }) {
  const shot = photos(product)[0];
  const about = lead ? firstSentence(product.description) : "";
  return (
    <Link href={`/products/${product.id}`} className={`${styles.card} ${styles[`shape_${shape}`]} ${lead ? styles.leadCard : ""}`}>
      <span className={styles.frame}>
        {shot ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shot.url} alt={shot.alt ?? product.title} loading={eager ? "eager" : "lazy"} />
        ) : null}
      </span>
      <span className={styles.cap}>
        <h3>{product.title}</h3>
        <span className={styles.price}>{formatPrice(product.price_cents)}</span>
      </span>
      {about ? <span className={styles.about}>{about}</span> : null}
      <span className={styles.btn}>Zobacz</span>
    </Link>
  );
}

/** Products in uneven groups of three (big card on alternating sides); one left over runs wide, two sit side by side: never an orphan. */
export function Spread({ products, eagerFirst = false }: { products: Product[]; eagerFirst?: boolean }) {
  const groups: Product[][] = [];
  for (let i = 0; i < products.length; i += 3) groups.push(products.slice(i, i + 3));
  return (
    <div className={styles.spread}>
      {groups.map((g, gi) => {
        const eager = eagerFirst && gi === 0;
        if (g.length === 3) {
          return (
            <div key={gi} className={`${styles.group} ${gi % 2 ? styles.flip : ""}`}>
              <Card product={g[0]!} shape="a" lead eager={eager} />
              <Card product={g[1]!} shape="b" />
              <Card product={g[2]!} shape="c" />
            </div>
          );
        }
        if (g.length === 2) {
          return (
            <div key={gi} className={`${styles.group} ${styles.pair}`}>
              <Card product={g[0]!} shape="c" eager={eager} />
              <Card product={g[1]!} shape="c" />
            </div>
          );
        }
        return (
          <div key={gi} className={`${styles.group} ${styles.single}`}>
            <Card product={g[0]!} shape="wide" eager={eager} />
          </div>
        );
      })}
    </div>
  );
}
