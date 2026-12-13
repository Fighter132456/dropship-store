"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { readCartSnapshot, subscribeCart } from "@/lib/cart-store";
import styles from "./store10.module.css";

function count(): number {
  return readCartSnapshot().reduce((sum, item) => sum + item.qty, 0);
}

export function CartLink() {
  const n = useSyncExternalStore(subscribeCart, count, () => 0);
  return (
    <Link href="/cart" className={styles.cart}>
      Koszyk{n > 0 ? ` (${n})` : ""}
    </Link>
  );
}
