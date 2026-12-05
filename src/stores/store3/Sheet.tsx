// The comparison sheet: products are columns, facts are rows. Desktop tables hold up to 3 files, phone tables up to 2
// (the last one may hold a single file and then spans the full width, so no cell is left alone).
import Link from "next/link";
import type { CSSProperties } from "react";
import { formatPrice } from "@/lib/format";
import { mainPhoto } from "@/lib/media";
import type { Product } from "@/types/store";
import styles from "./store.module.css";
import { chunk, firstSentence } from "./text";

type Item = { product: Product; n: number };

function Table({ items, className, label }: { items: Item[]; className: string; label: string }) {
  const style = { "--n": items.length } as CSSProperties;
  return (
    <div role="table" aria-label={label} className={`${styles.table} ${className}`} style={style}>
      <div role="row" className={styles.tr}>
        <div role="columnheader" className={`${styles.rh} ${styles.e}`} />
        {items.map(({ n }) => (
          <div role="columnheader" key={n} className={`${styles.c} ${styles.hd}`}>
            Plik {n}
          </div>
        ))}
      </div>
      <div role="row" className={styles.tr}>
        <div role="rowheader" className={styles.rh}>Okładka</div>
        {items.map(({ product }) => {
          const photo = mainPhoto(product);
          return (
            <div role="cell" key={product.id} className={styles.c}>
              <Link href={`/products/${product.id}`} className={styles.coverLink} tabIndex={-1} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {photo ? <img src={photo.url} alt="" loading="lazy" className={styles.cover} /> : <span className={styles.cover} />}
              </Link>
            </div>
          );
        })}
      </div>
      <div role="row" className={styles.tr}>
        <div role="rowheader" className={styles.rh}>Plik</div>
        {items.map(({ product }) => (
          <div role="cell" key={product.id} className={styles.c}>
            <h3 className={styles.name}>
              <Link href={`/products/${product.id}`}>{product.title}</Link>
            </h3>
          </div>
        ))}
      </div>
      <div role="row" className={styles.tr}>
        <div role="rowheader" className={styles.rh}>Do czego</div>
        {items.map(({ product }) => (
          <div role="cell" key={product.id} className={`${styles.c} ${styles.d}`}>
            {firstSentence(product.description)}
          </div>
        ))}
      </div>
      <div role="row" className={styles.tr}>
        <div role="rowheader" className={styles.rh}>Format</div>
        {items.map(({ product }) => (
          <div role="cell" key={product.id} className={styles.c}>
            A4, PDF do druku
          </div>
        ))}
      </div>
      <div role="row" className={styles.tr}>
        <div role="rowheader" className={styles.rh}>Cena</div>
        {items.map(({ product }) => (
          <div role="cell" key={product.id} className={`${styles.c} ${styles.pr}`}>
            <span>{formatPrice(product.price_cents)}</span>
          </div>
        ))}
      </div>
      <div role="row" className={`${styles.tr} ${styles.lastRow}`}>
        <div role="rowheader" className={`${styles.rh} ${styles.e}`} />
        {items.map(({ product }) => (
          <div role="cell" key={product.id} className={styles.c}>
            <Link href={`/products/${product.id}`} className={styles.button}>
              Zobacz plik
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Sheet({ items }: { items: Item[] }) {
  if (items.length <= 2) return <Table items={items} className={`${styles.onD} ${styles.onM}`} label="Porównanie plików" />;
  return (
    <>
      {chunk(items, 3).map((group, i) => (
        <Table key={`d${i}`} items={group} className={styles.onD} label="Porównanie plików" />
      ))}
      {chunk(items, 2).map((group, i) => (
        <Table key={`m${i}`} items={group} className={styles.onM} label="Porównanie plików" />
      ))}
    </>
  );
}
