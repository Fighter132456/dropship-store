"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { addToCart } from "@/lib/cart-store";
import { startCheckout } from "@/lib/checkout-client";

type BuyNowButtonProps = {
  productId: string;
  polish?: boolean;
  /** The store's own look of the button; without it a plain dark one. */
  className?: string;
  /** A file needs its consent ticked before payment: the button leads to the cart, where the box is. */
  digital?: boolean;
  /** The delivery line from `productFacts`, shown under the button so the cost is known before payment. */
  delivery?: string | null;
};

/** "Kup teraz": one piece, straight to the payment page, the cart is left as it was. */
export function BuyNowButton({ productId, polish = true, className, digital = false, delivery }: BuyNowButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // coming back from the payment page with the browser's back button restores this page as it was left
  useEffect(() => {
    const restore = () => setLoading(false);
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  async function buy() {
    setError(null);
    setLoading(true);
    if (digital) {
      addToCart(productId, 1, true);
      router.push("/cart");
      return;
    }
    const failed = polish ? "Nie udało się rozpocząć płatności" : "Checkout failed";
    try {
      await startCheckout([{ productId, qty: 1 }], false, failed);
    } catch (err) {
      setError(err instanceof Error ? err.message : failed);
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button type="button" onClick={buy} disabled={loading} data-buy-now className={className ?? "min-h-12 rounded-[var(--radius,8px)] bg-slate-900 px-8 py-3 text-base font-semibold text-white disabled:opacity-60"}>
        {loading ? (polish ? "Otwieram płatność…" : "Opening payment…") : polish ? "Kup teraz" : "Buy now"}
      </button>
      {delivery ? (
        // the terms link rides on the delivery line; without a delivery line no extra row
        // takes room from the first screen (terms stay reachable from the footer and checkout)
        <p className="text-sm">
          {`${delivery} `}
          <Link href="/terms-of-service" className="underline">
            {polish ? "Regulamin" : "Terms"}
          </Link>
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm font-semibold">
          {error}
        </p>
      ) : null}
    </div>
  );
}
