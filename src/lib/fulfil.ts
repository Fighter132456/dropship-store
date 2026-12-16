import type Stripe from "stripe";
import { orderEmail } from "@/lib/email-data";
import { triggerOrderFulfill } from "@/lib/n8n";
import { createPaidOrderFromSession } from "@/lib/orders";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Writes a paid session down once and tells n8n once, whoever arrives first: the Stripe webhook or the buyer's download page.
 * The send is claimed in the database first; a failed one is given back, so the next arrival tries again.
 */
export async function fulfilPaidSession(session: Stripe.Checkout.Session) {
  const result = await createPaidOrderFromSession(session);
  const orders = () => createAdminClient().from("orders");
  const claim = await orders().update({ fulfil_sent_at: new Date().toISOString() }).eq("id", result.order.order_id).is("fulfil_sent_at", null).select("id");
  if (claim.error) throw new Error(claim.error.message);
  if (claim.data.length > 0) {
    try {
      const origin = session.success_url ? new URL(session.success_url).origin : "";
      const email = origin ? await orderEmail(result.order, origin) : null;
      await triggerOrderFulfill({ ...result.order, ...(email ? { email } : {}) });
    } catch (err) {
      console.error("[fulfil] n8n trigger failed:", err);
      // no answer in time is not a failure: n8n may still be working, and a second send could order the goods twice
      if ((err as Error)?.name !== "TimeoutError") {
        await orders().update({ fulfil_sent_at: null }).eq("id", result.order.order_id);
      }
    }
  }
  return result;
}
