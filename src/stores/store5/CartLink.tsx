"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { readCartSnapshot, subscribeCart } from "@/lib/cart-store";

function count(): number {
  return readCartSnapshot().reduce((sum, item) => sum + item.qty, 0);
}

export function CartLink({ className }: { className?: string }) {
  const n = useSyncExternalStore(subscribeCart, count, () => 0);
  return (
    <Link href="/cart" className={className}>
      Koszyk ({n})
    </Link>
  );
}
