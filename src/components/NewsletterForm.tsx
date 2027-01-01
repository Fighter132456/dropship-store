import Link from "next/link";
import { isPolishLegal } from "@/lib/legal-content";
import { consentSentence } from "@/lib/newsletter";
import type { Tenant } from "@/types/store";

/** Takes the store's own text colour and font, so it fits every look. No script: a plain form post. */
export function NewsletterForm({ tenant }: { tenant: Tenant }) {
  const polish = isPolishLegal(tenant);
  return (
    <section aria-labelledby="newsletter-title" className="border-t border-current/15 py-10">
      <form method="post" action="/api/newsletter" className="mx-auto flex w-full max-w-xl flex-col gap-3 px-4 text-sm">
        <h2 id="newsletter-title" className="text-lg font-semibold">
          {polish ? "Nowości i oferty na e-mail" : "News and offers by e-mail"}
        </h2>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="flex-1">
            <span className="sr-only">{polish ? "Twój e-mail" : "Your e-mail"}</span>
            <input type="email" name="email" required autoComplete="email" placeholder={polish ? "Twój e-mail" : "Your e-mail"} className="min-h-11 w-full border border-current/40 bg-transparent px-3 text-base" />
          </label>
          <button type="submit" className="min-h-11 border border-current px-5 font-semibold">
            {polish ? "Zapisz mnie" : "Sign me up"}
          </button>
        </div>
        <label className="flex items-start gap-2">
          <input type="checkbox" name="consent" value="yes" required className="mt-0.5 size-5 shrink-0" />
          <span>
            {consentSentence(tenant.name, polish)}{" "}
            <Link href="/privacy-policy" className="underline">{polish ? "Polityka prywatności" : "Privacy policy"}</Link>
          </span>
        </label>
        <p>
          {polish ? "Administratorem Twoich danych jest" : "Your data is controlled by"}: {tenant.theme_json.legal_entity?.business_name?.trim()}
        </p>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </form>
    </section>
  );
}
