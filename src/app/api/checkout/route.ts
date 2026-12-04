import { NextResponse } from "next/server";
import Stripe from "stripe";
import { isPolishLegal } from "@/lib/legal-content";
import { getProductsByIds } from "@/lib/products";
import { salesClosed } from "@/lib/sales";
import { getStripe } from "@/lib/stripe";
import { getTenant, getTenantId } from "@/lib/tenant";
import type { CheckoutItem } from "@/types/store";

type CheckoutBody = {
  items?: CheckoutItem[];
};

export async function POST(request: Request) {
  try {
    const tenantId = await getTenantId();
    if (!tenantId) {
      return NextResponse.json({ error: "Tenant context missing" }, { status: 400 });
    }

    const body = (await request.json()) as CheckoutBody;
    const items = body.items ?? [];

    if (items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const tenant = await getTenant();
    if (!tenant) {
      console.error("[checkout] tenant could not be read");
      return NextResponse.json({ error: "Sklep chwilowo niedostępny. Spróbuj za chwilę." }, { status: 503 });
    }
    if (salesClosed(process.env.STRIPE_SECRET_KEY, tenant.theme_json)) {
      const polish = isPolishLegal(tenant);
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

    for (const item of items) {
      const product = productMap.get(item.productId);
      if (!product || !Number.isInteger(item.qty) || item.qty < 1) {
        return NextResponse.json({ error: "Invalid cart item" }, { status: 400 });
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
        quantity: item.qty,
      });
    }

    // return the buyer to the address they bought on: one deployment serves every store
    const appUrl = new URL(request.url).origin;
    const stripe = getStripe();

    const orderItems = items.map((item) => ({
      productId: item.productId,
      qty: item.qty,
    }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/cart`,
      shipping_address_collection: {
        allowed_countries: ["PL", "DE", "CZ", "SK", "AT", "NL", "BE", "FR", "IT", "ES"],
      },
      phone_number_collection: { enabled: true },
      metadata: {
        tenant_id: tenantId,
        order_items: JSON.stringify(orderItems),
      },
    });

    if (!session.url) {
      return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    // the cause (database, Stripe, settings) goes to the log; the buyer's screen gets no internals
    console.error("[checkout]", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Nie udało się rozpocząć płatności. Spróbuj ponownie." }, { status: 500 });
  }
}
