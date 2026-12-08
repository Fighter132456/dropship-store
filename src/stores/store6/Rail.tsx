"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { readCartSnapshot, subscribeCart } from "@/lib/cart-store";
import styles from "./store6.module.css";

function count(): number {
  return readCartSnapshot().reduce((sum, item) => sum + item.qty, 0);
}

/** One right-aligned row of links; the logo sits on its own line under it everywhere except the home page (there it is the first word of the headline). */
export function Rail({ name }: { name: string }) {
  const n = useSyncExternalStore(subscribeCart, count, () => 0);
  const home = usePathname() === "/";
  return (
    <header className={styles.top}>
      <nav className={styles.topNav} aria-label="Menu">
        <Link href="/#produkty">Produkty</Link>
        <Link href="/#pytania">Pytania</Link>
        <Link href="/cart" className={styles.cart}>
          Koszyk ({n})
        </Link>
      </nav>
      {home ? null : (
        <Link href="/" className={styles.mark} aria-label={`${name}, strona główna`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store6/logo.svg" alt="" width={96} height={48} />
        </Link>
      )}
    </header>
  );
}
