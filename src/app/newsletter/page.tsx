import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SignupTracker } from "@/components/SignupTracker";
import { StoreShell } from "@/components/StoreShell";
import { isPolishLegal } from "@/lib/legal-content";
import { getTenant } from "@/lib/tenant";

export const metadata: Metadata = { title: "Newsletter", robots: { index: false, follow: false }, referrer: "no-referrer" };

const TEXT = {
  sent: ["Sprawdź skrzynkę i kliknij link w wiadomości, żeby potwierdzić zapis.", "Check your inbox and click the link in the message to confirm."],
  confirmed: ["Zapis potwierdzony. Dziękujemy.", "Signup confirmed. Thank you."],
  unsubscribed: ["Wypisaliśmy Twój adres. Nie będziemy już pisać.", "Your address is removed. We will not write again."],
  invalid: ["Podaj poprawny adres e-mail i zaznacz zgodę.", "Enter a valid e-mail address and tick the consent."],
  unknown: ["Ten link jest nieaktualny. Zapisz się jeszcze raz.", "This link is out of date. Please sign up again."],
  busy: ["Teraz nie możemy wysłać wiadomości. Spróbuj za kilka godzin.", "We cannot send the message now. Try again in a few hours."],
  error: ["Nie udało się. Spróbuj jeszcze raz za chwilę.", "That did not work. Please try again in a moment."],
  confirm: ["Potwierdź, że chcesz dostawać od nas e-maile.", "Confirm that you want to receive our e-mails."],
  unsubscribe: ["Chcesz się wypisać?", "Do you want to unsubscribe?"],
} as const;

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<{ done?: string; a?: string; t?: string }> }) {
  const tenant = await getTenant();
  if (!tenant) notFound();
  const { done, a, t } = await searchParams;
  const polish = isPolishLegal(tenant);
  // a link only shows a button: mail scanners open links, and that must not sign anyone up or off
  const ask = t && (a === "confirm" || a === "unsubscribe") ? a : null;
  const key = ask ?? (done && done in TEXT ? (done as keyof typeof TEXT) : "unknown");

  return (
    <StoreShell tenant={tenant} signup={false}>
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 text-center">
        {key === "confirmed" ? <SignupTracker /> : null}
        <p role="status" className="text-lg">{TEXT[key][polish ? 0 : 1]}</p>
        {ask ? (
          <form method="post" action="/api/newsletter" className="mt-6">
            <input type="hidden" name="action" value={ask} />
            <input type="hidden" name="t" value={t} />
            <button type="submit" className="min-h-11 border border-current px-6">
              {ask === "confirm" ? (polish ? "Potwierdzam zapis" : "Confirm signup") : polish ? "Wypisz mnie" : "Unsubscribe me"}
            </button>
          </form>
        ) : null}
        <p className="mt-8">
          <Link href="/" className="underline">{polish ? "Wróć do sklepu" : "Back to the store"}</Link>
        </p>
      </main>
    </StoreShell>
  );
}
