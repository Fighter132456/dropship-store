import { NextResponse } from "next/server";
import Stripe from "stripe";
import { fulfilPaidSession } from "@/lib/fulfil";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature" }, { status: 400 });
  }

  const body = await request.text();
  const stripe = getStripe();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") {
    return NextResponse.json({ received: true, ignored: event.type });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  // a completed session with a delayed payment method is not money yet
  if (session.payment_status === "unpaid") {
    return NextResponse.json({ received: true, skipped: "unpaid session" });
  }

  try {
    const { order, created } = await fulfilPaidSession(session);

    return NextResponse.json({
      received: true,
      order_id: order.order_id,
      created,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Order persistence failed";
    console.error("[stripe webhook]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
