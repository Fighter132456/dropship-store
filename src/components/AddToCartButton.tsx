"use client";

import { useState } from "react";
import { readCartSnapshot, writeCart } from "@/lib/cart-store";

type AddToCartButtonProps = {
  productId: string;
  primaryColor?: string;
  polish?: boolean;
  /** Replaces the whole default look: a store that draws its own button. */
  className?: string;
};

export function AddToCartButton({
  productId,
  primaryColor = "#2563eb",
  polish = false,
  className,
}: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  function handleAdd() {
    const cart = [...readCartSnapshot()];
    const existing = cart.find((item) => item.productId === productId);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ productId, qty: 1 });
    }

    writeCart(cart);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={className ?? "min-h-12 rounded-[var(--radius,8px)] px-8 py-3 text-base font-semibold text-white transition hover:opacity-90"}
      style={className ? undefined : { backgroundColor: primaryColor }}
    >
      {added
        ? polish
          ? "Dodano!"
          : "Added!"
        : polish
          ? "Dodaj do koszyka"
          : "Add to cart"}
    </button>
  );
}
