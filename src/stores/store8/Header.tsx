"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { readCartSnapshot, subscribeCart } from "@/lib/cart-store";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store8.module.css";

function count(): number {
  return readCartSnapshot().reduce((sum, item) => sum + item.qty, 0);
}

/** In-hero header: no bar. Logo left, cart right; on the home page they sit on the first photo frame, elsewhere in a thin row. */
export function Store8Header({ tenant }: { tenant: Tenant }) {
  const n = useSyncExternalStore(subscribeCart, count, () => 0);
  const onHome = usePathname() === "/";
  return (
    <div className={`${fontVars} ${styles.root} ${onHome ? styles.hbarHome : styles.hbar}`}>
      <div className={styles.hrow}>
        <Link href="/" aria-label={`${tenant.name}, strona główna`} className={styles.mark}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store8/logo.svg" alt="" width={132} height={71} />
        </Link>
        <Link href="/cart" className={styles.cart}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          Koszyk{n > 0 ? ` (${n})` : ""}
        </Link>
      </div>
    </div>
  );
}
