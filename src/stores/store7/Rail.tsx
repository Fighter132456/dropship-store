"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { readCartSnapshot, subscribeCart } from "@/lib/cart-store";
import styles from "./store7.module.css";

function count(): number {
  return readCartSnapshot().reduce((sum, item) => sum + item.qty, 0);
}

export function Rail({ name }: { name: string }) {
  const n = useSyncExternalStore(subscribeCart, count, () => 0);
  return (
    <header className={styles.rail}>
      <Link href="/" className={styles.mark} aria-label={`${name}, strona główna`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/stores/store7/logo.svg" alt="" width={180} height={53} />
      </Link>
      <nav className={styles.railNav} aria-label="Menu">
        <Link href="/#produkty">Produkty</Link>
        <Link href="/#pytania">Pytania</Link>
        <Link href="#kontakt">Kontakt</Link>
      </nav>
      <Link href="/cart" className={styles.cart}>
        Koszyk ({n})
      </Link>
    </header>
  );
}
