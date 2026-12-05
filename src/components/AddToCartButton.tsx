"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { QtyStepper } from "@/components/QtyStepper";
import { addToCart } from "@/lib/cart-store";

type AddToCartButtonProps = {
  productId: string;
  primaryColor?: string;
  polish?: boolean;
  /** Replaces the whole default look: a store that draws its own button. */
  className?: string;
  /** A file: one copy is all there is to buy, so no quantity is asked. */
  single?: boolean;
};

export function AddToCartButton({
  productId,
  primaryColor = "#2563eb",
  polish = false,
  className,
  single = false,
}: AddToCartButtonProps) {
  const [qty, setQty] = useState(1);
  /** Set by each press: how many of this product the cart holds now. */
  const [added, setAdded] = useState<{ inCart: number } | null>(null);

  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!added || held) return;
    const timer = setTimeout(() => setAdded(null), 8000);
    return () => clearTimeout(timer);
  }, [added, held]);

  function handleAdd() {
    setAdded({ inCart: addToCart(productId, qty, single) });
    setQty(1);
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={handleAdd}
        className={className ?? "min-h-12 rounded-[var(--radius,8px)] px-8 py-3 text-base font-semibold text-white transition hover:opacity-90"}
        style={className ? undefined : { backgroundColor: primaryColor }}
      >
        {polish ? "Dodaj do koszyka" : "Add to cart"}
      </button>
      {/* under the button: above it, it pushed the button off a phone's first screen */}
      {single ? null : (
        <div className="self-start">
          <QtyStepper value={qty} onChange={setQty} polish={polish} />
        </div>
      )}
      <div role="status" className="fixed inset-x-3 top-3 z-[60] sm:left-auto sm:w-96">
        {added ? (
          <div className="rounded-xl bg-slate-900 p-4 text-white shadow-2xl" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
            <div className="flex items-start justify-between gap-3">
              <p className="font-semibold">
                {polish ? "Dodano do koszyka" : "Added to cart"}
                {single ? null : (
                  <span className="block text-sm font-normal text-slate-300">
                    {polish ? `Tego produktu w koszyku: ${added.inCart} szt.` : `Of this product in the cart: ${added.inCart}`}
                  </span>
                )}
              </p>
              <button type="button" onClick={() => {
                setAdded(null);
                setHeld(false);
              }} className="-m-2 h-11 w-11 text-xl" aria-label={polish ? "Zamknij" : "Close"}>
                ×
              </button>
            </div>
            <Link href="/cart" className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-white px-4 font-semibold text-slate-900">
              {polish ? "Przejdź do koszyka" : "Go to cart"}
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
