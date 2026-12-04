import { NextResponse } from "next/server";
import { downloadsForSession, takeDownload } from "@/lib/downloads";
import { isPolishLegal } from "@/lib/legal-content";
import { getTenant } from "@/lib/tenant";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MESSAGES = {
  not_found: [404, "Nie ma takiego pliku w tym zamówieniu.", "There is no such file in this order."],
  unpaid: [402, "To zamówienie nie jest opłacone.", "This order is not paid."],
  pending: [409, "Zapisujemy zamówienie. Odśwież stronę za chwilę.", "The order is being saved. Reload the page in a moment."],
  cancelled: [403, "To zamówienie zostało anulowane lub zwrócone.", "This order was cancelled or refunded."],
  limit: [429, "Limit pobrań tego pliku jest wykorzystany. Napisz do obsługi sklepu.", "The download limit of this file is used up. Write to the store's support."],
  error: [500, "Nie udało się przygotować pliku. Spróbuj ponownie.", "The file could not be prepared. Try again."],
} as const;

export async function GET(request: Request) {
  const tenant = await getTenant();
  const refuse = (why: keyof typeof MESSAGES) => {
    const [status, pl, en] = MESSAGES[why];
    return new NextResponse(!tenant || isPolishLegal(tenant) ? pl : en, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  };
  if (!tenant) return refuse("not_found");

  const params = new URL(request.url).searchParams;
  try {
    const downloads = await downloadsForSession(params.get("session_id") ?? "", tenant.id);
    if (downloads.refusal) return refuse(downloads.refusal);
    const item = downloads.items.find((i) => i.productId === params.get("product"));
    if (!item) return refuse("not_found");
    const taken = await takeDownload(item);
    if ("refusal" in taken) return refuse(taken.refusal);
    return new NextResponse(null, { status: 303, headers: { Location: taken.url, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
  } catch (err) {
    console.error("[download]", err instanceof Error ? err.message : err);
    return refuse("error");
  }
}
