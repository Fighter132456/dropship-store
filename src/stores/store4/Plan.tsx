import Link from "next/link";
import type { CSSProperties } from "react";
import { mainPhoto } from "@/lib/media";
import type { Product } from "@/types/store";
import styles from "./store.module.css";

export type PlanItem = { product: Product; n: number };

/** Most points a plan draws; the legend under it lists every product. */
const MAX_PINS = 8;

/** Pin positions [left %, top %] by how many products the plan holds: by order, so nothing drawn belongs to one product. */
function positions(count: number): [number, number][] {
  if (count === 1) return [[50, 42]];
  if (count === 2) return [[22, 42], [78, 42]];
  if (count === 3) return [[15, 40], [85, 40], [50, 42]];
  const top = Math.ceil(count / 2);
  const row = (n: number, y: number): [number, number][] =>
    Array.from({ length: n }, (_, i): [number, number] => [n === 1 ? 50 : 12 + (76 * i) / (n - 1), y]);
  return [...row(top, 30), ...row(count - top, 70)];
}

export const sheetNo = (n: number) => String(n).padStart(2, "0");

/** The desk seen from above: one link per product (photo, number, always its name). On a phone the points fall into a zigzag column. */
export function Plan({ items, compact = false }: { items: PlanItem[]; compact?: boolean }) {
  const shown = items.slice(0, MAX_PINS);
  const spots = positions(shown.length);
  return (
    <div className={`${styles.plan} ${compact ? styles.planCompact : ""}`}>
      <svg className={styles.cable} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90 C20 86 26 74 40 76 S62 94 100 84" fill="none" stroke="#B07F55" strokeWidth="1.4" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className={styles.laptop} viewBox="0 0 200 130" aria-hidden="true" fill="none" stroke="#5C665F" strokeWidth="2" strokeDasharray="5 4" strokeLinejoin="round">
        <rect x="30" y="6" width="140" height="84" rx="6" />
        <path d="M6 98 H194 L182 124 H18 Z" />
        <path d="M84 110 H116" strokeLinecap="round" />
      </svg>
      {shown.map(({ product, n }, i) => {
        const photo = mainPhoto(product);
        const [x, y] = spots[i];
        return (
          <Link key={product.id} href={`/products/${product.id}`} className={styles.pin} style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}>
            <span className={styles.ph}>
              <span className={styles.num}>{sheetNo(n)}</span>
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo.url} alt="" loading={compact ? "lazy" : "eager"} />
              ) : null}
            </span>
            <span className={styles.leader} aria-hidden="true" />
            <span className={styles.lb}>{product.title}</span>
          </Link>
        );
      })}
    </div>
  );
}
