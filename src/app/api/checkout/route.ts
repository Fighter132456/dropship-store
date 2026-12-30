import { NextResponse } from "next/server";
import Stripe from "stripe";
import { consentText, isDigital, splitMetadata } from "@/lib/digital";
import { isPolishLegal } from "@/lib/legal-content";
import { getProductsByIds } from "@/lib/products";
import { salesClosed } from "@/lib/sales";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { getTenant, getTenantId } from "@/lib/tenant";
import type { CheckoutItem } from "@/types/store";

type CheckoutBody = {
  items?: CheckoutItem[];
  /** The buyer ticked the digital-content consent (needed when the cart holds a file). */
  digitalConsent?: boolean;
};

export async function POST(request: Request) {
  // the buyer's language; Polish until the store is read
  let polish = true;
  try {
    const tenantId = await getTenantId();
    if (!tenantId) {
      return NextResponse.json({ error: "Nie udało się rozpoznać sklepu. Odśwież stronę i spróbuj ponownie." }, { status: 400 });
    }

    const tenant = await getTenant();
    if (!tenant) {
      console.error("[checkout] tenant could not be read");
      return NextResponse.json({ error: "Sklep chwilowo niedostępny. Spróbuj za chwilę." }, { status: 503 });
    }
    polish = isPolishLegal(tenant);

    const body = (await request.json()) as CheckoutBody;
    const items = body.items ?? [];

    if (items.length === 0) {
      return NextResponse.json({ error: polish ? "Koszyk jest pusty." : "Your cart is empty." }, { status: 400 });
    }

    if (salesClosed(process.env.STRIPE_SECRET_KEY, tenant.theme_json)) {
      return NextResponse.json({ error: polish ? "Ten sklep nie przyjmuje jeszcze płatności." : "This store is not taking payments yet." }, { status: 403 });
    }

    const productIds = items.map((item) => item.productId);
    const products = await getProductsByIds(productIds);
    const productMap = new Map(products.map((p) => [p.id, p]));

    const lineItems: Array<{
      price_data: {
        currency: string;
        product_data: { name: string };
        unit_amount: number;
      };
      quantity: number;
    }> = [];

    const digital = products.filter(isDigital);
    if (digital.length > 0) {
      if (body.digitalConsent !== true) {
        return NextResponse.json({ error: polish ? "Zaznacz zgodę na natychmiastowe dostarczenie pliku." : "Tick the consent to immediate delivery of the file." }, { status: 400 });
      }
      // never take money for a file that is not there
      const { data: files, error } = await createAdminClient().from("product_files").select("product_id").in("product_id", digital.map((p) => p.id));
      if (error) throw new Error(error.message);
      if ((files ?? []).length < digital.length) {
        return NextResponse.json({ error: polish ? "Ten plik nie jest jeszcze dostępny." : "This file is not available yet." }, { status: 409 });
      }
    }
    const ships = digital.length < productMap.size;
    // one copy of a file is all there is to buy
    const quantity = (item: CheckoutItem) => (isDigital(productMap.get(item.productId)) ? 1 : item.qty);

    for (const item of items) {
      const product = productMap.get(item.productId);
      if (!product || !Number.isInteger(item.qty) || item.qty < 1) {
        return NextResponse.json({ error: polish ? "Nie można kupić jednej z pozycji w koszyku. Odśwież stronę i spróbuj ponownie." : "One of the items in your cart cannot be bought. Reload the page and try again." }, { status: 400 });
      }

      lineItems.push({
        price_data: {
          currency: "pln",
          product_data: {
            name: product.title,
            metadata: { product_id: product.id },
          } as Stripe.Checkout.SessionCreateParams.LineItem.PriceData.ProductData,
          unit_amount: product.price_cents,
        },
        quantity: quantity(item),
      });
    }

    // return the buyer to the address they bought on: one deployment serves every store
    const appUrl = new URL(request.url).origin;
    const stripe = getStripe();

    const orderItems = items.map((item) => ({
      productId: item.productId,
      qty: quantity(item),
    }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      branding_settings: { display_name: tenant.name },
      line_items: lineItems,
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/cart`,
      // a cart of files only needs no address and no phone
      ...(ships
        ? {
            shipping_address_collection: {
              allowed_countries: ["PL", "DE", "CZ", "SK", "AT", "NL", "BE", "FR", "IT", "ES"] as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[],
            },
            phone_number_collection: { enabled: true },
            // prices include delivery: the payment page says so instead of leaving the cost out
            shipping_options: [{ shipping_rate_data: { type: "fixed_amount" as const, fixed_amount: { amount: 0, currency: "pln" }, display_name: polish ? "Dostawa (w cenie)" : "Delivery (included)" } }],
          }
        : {}),
      metadata: {
        tenant_id: tenantId,
        ...splitMetadata("order_items", JSON.stringify(orderItems)),
        ...(digital.length > 0 ? { digital_consent_at: new Date().toISOString(), digital_consent_text: consentText(polish) } : {}),
      },
    });

    if (!session.url) {
      return NextResponse.json({ error: polish ? "Nie udało się rozpocząć płatności. Spróbuj ponownie." : "Checkout failed. Please try again." }, { status: 500 });
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    // the cause (database, Stripe, settings) goes to the log; the buyer's screen gets no internals
    console.error("[checkout]", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: polish ? "Nie udało się rozpocząć płatności. Spróbuj ponownie." : "Checkout failed. Please try again." }, { status: 500 });
  }
}
