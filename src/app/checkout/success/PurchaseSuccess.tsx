"use client";

import Link from "next/link";
import { useEffect } from "react";
import { PurchaseTracker } from "@/components/PurchaseTracker";
import { clearPaidCart } from "@/lib/cart-store";
import { DOWNLOAD_LIMIT } from "@/lib/digital";
import type { Downloads } from "@/lib/downloads";

type PurchaseSuccessProps = {
  sessionId?: string;
  primaryColor: string;
  polish?: boolean;
  downloads?: Downloads | null;
};

export function PurchaseSuccess({ sessionId, primaryColor, polish = false, downloads }: PurchaseSuccessProps) {
  const files = downloads && !downloads.refusal ? downloads.items : [];
  // a made-up or another store's session id must not be told its payment went through
  const unpaid = downloads?.refusal === "unpaid" || downloads?.refusal === "not_found";
  const saving = downloads?.refusal === "pending";
  const paid = Boolean(downloads && (!downloads.refusal || saving));
  useEffect(() => {
    if (paid && sessionId) clearPaidCart(sessionId);
  }, [paid, sessionId]);
  return (
    <>
      <PurchaseTracker sessionId={sessionId} />
      <main className="mx-auto max-w-xl flex-1 px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">{unpaid ? (polish ? "Płatność nie została potwierdzona" : "Payment not confirmed") : polish ? "Płatność przyjęta" : "Payment successful"}</h1>
        {unpaid ? null : (
          <p className="mt-4 text-slate-600">
            {polish
              ? "Dziękujemy! Twoje zamówienie jest w trakcie realizacji. Wkrótce otrzymasz e-mail z potwierdzeniem."
              : "Thank you! Your order is being processed. You will receive a confirmation email shortly."}
          </p>
        )}
        {saving ? <p className="mt-4 text-slate-600">{polish ? "Zapisujemy zamówienie. Odśwież stronę za chwilę, żeby pobrać plik." : "The order is being saved. Reload in a moment to download the file."}</p> : null}
        {files.length > 0 ? (
          <ul className="mt-8 space-y-3">
            {files.map((file) => (
              <li key={file.itemId}>
                {file.left > 0 ? (
                  <a
                    href={`/api/download?session_id=${encodeURIComponent(sessionId ?? "")}&product=${file.productId}`}
                    className="flex min-h-12 items-center justify-center rounded-lg px-6 py-3 font-semibold text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {polish ? "Pobierz: " : "Download: "}
                    {file.title}
                  </a>
                ) : (
                  <p>{file.title}</p>
                )}
                <p className="mt-1 text-sm text-slate-600">
                  {polish ? `Pozostało pobrań: ${file.left} z ${DOWNLOAD_LIMIT}` : `Downloads left: ${file.left} of ${DOWNLOAD_LIMIT}`}
                </p>
              </li>
            ))}
            <li className="text-sm text-slate-600">{polish ? "Zachowaj adres tej strony: to Twój dostęp do pliku." : "Keep this page's address: it is your access to the file."}</li>
          </ul>
        ) : null}
        {sessionId ? (
          <p className="mt-2 text-xs text-slate-400">{polish ? "Nr ref." : "Ref:"} {sessionId.slice(0, 20)}…</p>
        ) : null}
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg px-6 py-3 text-sm font-semibold text-white"
          style={{ backgroundColor: primaryColor }}
        >
          {polish ? "Wróć do sklepu" : "Back to shop"}
        </Link>
      </main>
    </>
  );
}
