import type { CartItem, CheckoutItem } from "@/types/store";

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

export const MAX_QTY = 99;
/** Stripe Checkout takes at most this many lines in payment mode. */
export const MAX_LINES = 100;
const PRODUCT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The checkout's reading of what a browser (or anything else) sent: only id and quantity are kept; null = refuse. */
export function parseCheckoutItems(raw: unknown): CheckoutItem[] | null {
  if (!Array.isArray(raw) || raw.length > MAX_LINES) return null;
  const items = new Map<string, CheckoutItem>();
  for (const entry of raw as unknown[]) {
    const { productId, qty } = (entry ?? {}) as Record<string, unknown>;
    if (typeof productId !== "string" || !PRODUCT_ID.test(productId) || items.has(productId)) return null;
    if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null;
    items.set(productId, { productId, qty });
  }
  return [...items.values()];
}

/** The cart with this product at the given quantity; zero or less takes it out. */
export function withQty(items: CartItem[], productId: string, qty: number): CartItem[] {
  if (qty <= 0) return items.filter((item) => item.productId !== productId);
  const next = Math.min(MAX_QTY, Math.floor(qty));
  return items.some((item) => item.productId === productId)
    ? items.map((item) => (item.productId === productId ? { ...item, qty: next } : item))
    : [...items, { productId, qty: next }];
}

/** Adds pieces of a product and says how many the cart now holds of it. A file (`single`) is bought once. */
export function addToCart(productId: string, pieces: number, single = false): number {
  const items = readCartSnapshot();
  const had = items.find((item) => item.productId === productId)?.qty ?? 0;
  const next = single ? 1 : Math.min(MAX_QTY, had + pieces);
  writeCart(withQty(items, productId, next));
  return next;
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
