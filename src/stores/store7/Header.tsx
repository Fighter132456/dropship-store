"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { readCartSnapshot, subscribeCart } from "@/lib/cart-store";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store7.module.css";

function count(): number {
  return readCartSnapshot().reduce((sum, item) => sum + item.qty, 0);
}

/** Masthead: the logo centred, the menu under it. Not a bar, not sticky. */
export function Store7Header({ tenant }: { tenant: Tenant }) {
  const n = useSyncExternalStore(subscribeCart, count, () => 0);
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <header className={styles.mast}>
        <Link href="/" aria-label={`${tenant.name}, strona główna`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.logo} src="/stores/store7/logo.svg" alt="" width={300} height={89} />
        </Link>
        <nav className={styles.nav} aria-label="Menu">
          <Link href="/#produkty">Produkty</Link>
          <Link href="/#pytania">Pytania</Link>
          <Link href="#kontakt">Kontakt</Link>
          <Link href="/cart" className={styles.cart}>
            Koszyk{n > 0 ? ` (${n})` : ""}
          </Link>
        </nav>
      </header>
    </div>
  );
}
