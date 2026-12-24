import type { CartItem } from "@/types/store";

/** Opens the Stripe payment page for these pieces (the cart and "Kup teraz" alike). Throws the reason when it cannot. */
export async function startCheckout(items: CartItem[], digitalConsent: boolean, failed: string): Promise<void> {
  const response = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items, digitalConsent }),
  });
  const data = (await response.json()) as { url?: string; error?: string };
  if (!response.ok || !data.url) throw new Error(data.error ?? failed);
  // funnel step for the marketing report; the Umami script sends it before the page leaves (no personal data)
  window.umami?.track("begin_checkout");
  window.location.assign(data.url);
}
