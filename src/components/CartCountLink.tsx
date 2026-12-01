"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { readCartSnapshot, subscribeCart } from "@/lib/cart-store";

type CartCountLinkProps = {
  primaryColor: string;
  polish?: boolean;
};

function cartItemCount(): number {
  return readCartSnapshot().reduce((sum, item) => sum + item.qty, 0);
}

export function CartCountLink({ primaryColor, polish = false }: CartCountLinkProps) {
  const count = useSyncExternalStore(subscribeCart, cartItemCount, () => 0);

  return (
    <Link
      href="/cart"
      className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-[var(--radius,8px)] px-4 py-2 text-sm font-medium text-white"
      style={{ backgroundColor: primaryColor }}
    >
      {polish ? "Koszyk" : "Cart"} ({count})
    </Link>
  );
}
