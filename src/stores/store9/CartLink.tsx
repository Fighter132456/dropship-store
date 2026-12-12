"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { readCartSnapshot, subscribeCart } from "@/lib/cart-store";
import styles from "./store9.module.css";

function count(): number {
  return readCartSnapshot().reduce((sum, item) => sum + item.qty, 0);
}

export function CartLink() {
  const n = useSyncExternalStore(subscribeCart, count, () => 0);
  return (
    <Link href="/cart" className={styles.cart}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 8h12l-1 12H7L6 8z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      Koszyk{n > 0 ? ` (${n})` : ""}
    </Link>
  );
}
