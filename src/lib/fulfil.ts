import type Stripe from "stripe";
import { triggerOrderFulfill } from "@/lib/n8n";
import { createPaidOrderFromSession } from "@/lib/orders";

/** Writes a paid session down once and tells n8n once, whoever arrives first: the Stripe webhook or the buyer's download page. */
export async function fulfilPaidSession(session: Stripe.Checkout.Session) {
  const result = await createPaidOrderFromSession(session);
  if (result.created) {
    try {
      await triggerOrderFulfill(result.order);
    } catch (err) {
      console.error("[fulfil] n8n trigger failed:", err);
    }
  }
  return result;
}
