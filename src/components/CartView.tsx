"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { CartItem, Product } from "@/types/store";
import { QtyStepper } from "@/components/QtyStepper";
import { knownItems, readCartSnapshot, subscribeCart, withQty, writeCart } from "@/lib/cart-store";
import { startCheckout } from "@/lib/checkout-client";
import { consentText, isDigital } from "@/lib/digital";
import { formatPrice } from "@/lib/format";

type CartViewProps = {
  products: Product[];
  primaryColor?: string;
  polish?: boolean;
  /** The store takes no payment yet: say so before the buyer tries. */
  closed?: boolean;
};

export function CartView({ products, primaryColor = "#2563eb", polish = false, closed = false }: CartViewProps) {
  const checkoutFailed = polish ? "Nie udało się rozpocząć płatności" : "Checkout failed";
  const items = useSyncExternalStore(subscribeCart, readCartSnapshot, () => []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);

  const productMap = new Map(products.map((p) => [p.id, p]));

  // coming back from the payment page with the browser's back button restores this page as it was left
  useEffect(() => {
    const restore = () => setLoading(false);
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  useEffect(() => {
    // an empty list may be a failed read, never a reason to empty the cart
    const stored = readCartSnapshot();
    if (!products.length) return;
    const files = new Set(products.filter(isDigital).map((p) => p.id));
    const kept = knownItems(stored, products.map((p) => p.id));
    const fixed = kept.map((item) => (files.has(item.productId) && item.qty !== 1 ? { ...item, qty: 1 } : item));
    if (fixed.length !== stored.length || fixed.some((item, i) => item !== kept[i])) writeCart(fixed);
  }, [products, items]);

  const lines = items
    .map((item) => {
      const product = productMap.get(item.productId);
      if (!product) return null;
      // one copy of a file is all there is to buy
      const qty = isDigital(product) ? 1 : item.qty;
      return { item: { ...item, qty }, product, lineTotal: product.price_cents * qty };
    })
    .filter(Boolean) as Array<{
    item: CartItem;
    product: Product;
    lineTotal: number;
  }>;

  const totalCents = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const needsConsent = lines.some((line) => isDigital(line.product));

  /** An edit of the cart: an error of the last attempt no longer describes it. */
  function edit(productId: string, qty: number) {
    setError(null);
    writeCart(withQty(readCartSnapshot(), productId, qty));
  }

  async function handleCheckout() {
    setLoading(true);
    setError(null);

    try {
      await startCheckout(lines.map((line) => line.item), needsConsent && consent, checkoutFailed);
    } catch (err) {
      setError(err instanceof Error ? err.message : checkoutFailed);
      setLoading(false);
    }
  }

  if (lines.length === 0) {
    return (
      // one way back: a large button in the shop's own colour, on the shop's own background
      <div className="flex flex-col items-center gap-6 px-4 py-12 text-center">
        <p className="text-lg">{polish ? "Twój koszyk jest pusty." : "Your cart is empty."}</p>
        <Link
          href="/"
          className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-lg px-6 py-3 text-base font-semibold text-white"
          style={{ backgroundColor: primaryColor }}
        >
          {polish ? "Zobacz produkty" : "View products"}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="-mt-2 flex justify-end">
        <Link href="/" className="inline-flex min-h-11 items-center px-2 text-sm underline" style={{ color: primaryColor }}>
          {polish ? "Kontynuuj zakupy" : "Continue shopping"}
        </Link>
      </div>
      <fieldset disabled={loading} className="min-w-0">
      <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {lines.map(({ item, product, lineTotal }) => (
          <li key={product.id} className="space-y-3 p-4 text-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium">{product.title}</p>
                <p className="text-sm text-slate-600">
                  {formatPrice(product.price_cents)} × {item.qty}
                </p>
              </div>
              <p className="whitespace-nowrap font-semibold">{formatPrice(lineTotal)}</p>
            </div>
            <div className="flex items-center justify-between gap-4">
              {isDigital(product) ? <span /> : <QtyStepper value={item.qty} polish={polish} label={product.title} onChange={(qty) => edit(product.id, qty)} />}
              <button type="button" className="min-h-11 px-2 text-sm text-slate-600 underline" aria-label={`${polish ? "Usuń" : "Remove"}: ${product.title}`} onClick={() => edit(product.id, 0)}>
                {polish ? "Usuń" : "Remove"}
              </button>
            </div>
          </li>
        ))}
      </ul>
      </fieldset>

      {lines.some((line) => !isDigital(line.product)) ? (
        // prices include delivery: checkout adds nothing, and the terms promise the cost is shown before payment
        <p className="flex justify-between gap-4 px-4 text-sm">
          <span>{polish ? "Dostawa" : "Delivery"}</span>
          <span>{polish ? "w cenie produktu" : "included in the price"}</span>
        </p>
      ) : null}

      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
        <span className="text-lg font-semibold">{polish ? "Razem" : "Total"}</span>
        <span className="text-xl font-bold">{formatPrice(totalCents)}</span>
      </div>

      {needsConsent ? (
        <label className="flex min-h-11 items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{consentText(polish)}</span>
        </label>
      ) : null}

      {closed ? <p className="text-sm">{polish ? "Ten sklep nie przyjmuje jeszcze płatności." : "This store is not taking payments yet."}</p> : null}

      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading || closed || (needsConsent && !consent)}
        className="w-full rounded-lg px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
        style={{ backgroundColor: primaryColor }}
      >
        {loading
          ? polish
            ? "Przekierowanie do Stripe…"
            : "Redirecting to Stripe…"
          : polish
            ? "Zapłać przez Stripe"
            : "Checkout with Stripe"}
      </button>
      {/* under the button, its room kept: an error moves nothing */}
      <p role="alert" className="!mt-2 min-h-10 text-sm text-red-600">
        {error}
      </p>
    </div>
  );
}
