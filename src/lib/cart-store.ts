import type { CartItem } from "@/types/store";

export const CART_KEY = "dropship-cart";

let cachedRaw: string | null = null;
let cachedItems: CartItem[] = [];

/** Stable snapshot for useSyncExternalStore — avoids React #185 infinite re-render. */
export function readCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_KEY) ?? "";
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedItems = Array.isArray(parsed) ? (parsed as CartItem[]) : [];
    return cachedItems;
  } catch {
    cachedRaw = "";
    cachedItems = [];
    return cachedItems;
  }
}

/** Entries of products the store no longer sells: the cart page hides them, so the header must not count them. */
export function knownItems(items: CartItem[], productIds: Iterable<string>): CartItem[] {
  const known = new Set(productIds);
  return items.filter((item) => known.has(item?.productId));
}

/** Empties the cart once per paid session: opening the confirmation again later must not drop a newer cart. */
export function clearPaidCart(sessionId: string): void {
  const done = `cart_paid_${sessionId}`;
  try {
    if (localStorage.getItem(done)) return;
    writeCart([]);
    localStorage.setItem(done, "1");
  } catch {
    // storage unavailable: there is no cart to empty either
  }
}

export function subscribeCart(onStoreChange: () => void): () => void {
  const handler = () => {
    cachedRaw = null;
    onStoreChange();
  };
  window.addEventListener("cart-updated", handler);
  return () => window.removeEventListener("cart-updated", handler);
}

export function writeCart(items: CartItem[]): void {
  const raw = JSON.stringify(items);
  localStorage.setItem(CART_KEY, raw);
  cachedRaw = raw;
  cachedItems = items;
  window.dispatchEvent(new Event("cart-updated"));
}
