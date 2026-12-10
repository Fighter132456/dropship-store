"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/store";
import styles from "./store7.module.css";

export type RailItem = { product: Product; img: string | null; alt: string; about: string };

function Chevron({ dir }: { dir: "l" | "r" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "l" ? "M12.5 4L6.5 10l6 6" : "M7.5 4l6 6-6 6"} />
    </svg>
  );
}

/** Product cards in one scroll-snap row; arrow buttons on desktop scroll by one card. */
export function Rail({ items }: { items: RailItem[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  function sync() {
    const el = row.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }
  function go(dir: 1 | -1) {
    const el = row.current;
    const card = el?.querySelector("a");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 24), behavior: "smooth" });
  }

  return (
    <>
      <div className={styles.arrows}>
        <button type="button" className={styles.arrow} onClick={() => go(-1)} disabled={edge.start} aria-label="Poprzednie">
          <Chevron dir="l" />
        </button>
        <button type="button" className={styles.arrow} onClick={() => go(1)} disabled={edge.end} aria-label="Następne">
          <Chevron dir="r" />
        </button>
      </div>
      <div className={styles.rail} ref={row} onScroll={sync}>
        {items.map(({ product, img, alt, about }, i) => (
          <Link key={product.id} href={`/products/${product.id}`} className={styles.item}>
            <div className={styles.plate}>
              {img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={img} alt={alt} loading={i < 2 ? "eager" : "lazy"} />
              ) : null}
            </div>
            <div className={styles.row}>
              <span className={styles.t}>{product.title}</span>
              <span className={styles.p}>{formatPrice(product.price_cents)}</span>
            </div>
            {about ? <p className={styles.d}>{about}</p> : null}
            <span className={styles.btn}>Zobacz produkt</span>
          </Link>
        ))}
      </div>
    </>
  );
}
