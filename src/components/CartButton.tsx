"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { readCartSnapshot, subscribeCart } from "@/lib/cart-store";

type CartButtonProps = {
  polish?: boolean;
  /** The store's colours and shape; without it a filled dark button. */
  className?: string;
};

const count = (): number => readCartSnapshot().reduce((sum, item) => sum + item.qty, 0);

/** The cart as a button nobody misses: an icon, the word and how many pieces are in it. */
export function CartButton({ polish = true, className }: CartButtonProps) {
  const pieces = useSyncExternalStore(subscribeCart, count, () => 0);
  const label = polish ? "Koszyk" : "Cart";
  return (
    <Link href="/cart" data-cart-button aria-label={`${label}: ${pieces}`} className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap px-4 font-semibold ${className ?? "rounded-[var(--radius,8px)] bg-slate-900 text-white"}`}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" />
        <circle cx="10" cy="20" r="1.4" />
        <circle cx="17" cy="20" r="1.4" />
      </svg>
      {label}
      <span aria-hidden="true" className="min-w-6 rounded-full bg-white px-1.5 text-center text-sm font-bold text-slate-900">
        {pieces}
      </span>
    </Link>
  );
}
