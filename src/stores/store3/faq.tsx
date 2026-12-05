import Link from "next/link";
import type { FaqItemContent } from "@/lib/faq-content";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { DOWNLOAD_LIMIT } from "@/lib/digital";
import type { Tenant } from "@/types/store";

/** FAQ of a store that sells files only: one text for the page and for the FAQPage schema, no delivery or shipping words. */
export function store3FaqItems(tenant: Tenant, siteOrigin: string): FaqItemContent[] {
  const email = getTenantSupportEmail(tenant);
  return [
    {
      id: "file",
      question: "Co dostaję po zakupie?",
      schemaAnswer: "Plik PDF w pionowym formacie A4, który drukujesz w domu na własnej drukarce. Nic nie przychodzi pocztą.",
    },
    {
      id: "download",
      question: "Jak pobrać plik?",
      schemaAnswer: `Po zapłacie link do pobrania pojawia się na stronie potwierdzenia, a ten sam odnośnik dostajesz w e-mailu. Każdy plik możesz pobrać do ${DOWNLOAD_LIMIT} razy.`,
    },
    {
      id: "returns",
      question: "Czy mogę odstąpić od umowy?",
      schemaAnswer: `Przed zapłatą prosimy o osobną zgodę na natychmiastowe dostarczenie pliku; po jego dostarczeniu nie można odstąpić od umowy. Reklamacje opisuje polityka zwrotów i reklamacji (${siteOrigin}/refund-policy).`,
    },
    {
      id: "contact",
      question: "Jak skontaktować się ze sklepem?",
      schemaAnswer: `Napisz na ${email}, podając numer zamówienia, jeśli dotyczy. Odpowiadamy w dni robocze, zwykle w ciągu 1–2 dni.`,
    },
    {
      id: "legal",
      question: "Gdzie są regulamin i polityka prywatności?",
      schemaAnswer: `Regulamin: ${siteOrigin}/terms-of-service. Polityka prywatności: ${siteOrigin}/privacy-policy.`,
    },
  ];
}

export function Store3Faq({ items, className }: { items: FaqItemContent[]; className: string }) {
  return (
    <section id="faq" aria-labelledby="faq-heading" className={className}>
      <h2 id="faq-heading">Najczęstsze pytania</h2>
      {items.map((item) => (
        <details key={item.id}>
          <summary>{item.question}</summary>
          <p>
            {item.id === "returns" ? (
              <>
                Przed zapłatą prosimy o osobną zgodę na natychmiastowe dostarczenie pliku; po jego dostarczeniu nie można odstąpić od umowy.
                Reklamacje opisuje <Link href="/refund-policy">polityka zwrotów i reklamacji</Link>.
              </>
            ) : item.id === "legal" ? (
              <>
                <Link href="/terms-of-service">Regulamin</Link> i <Link href="/privacy-policy">polityka prywatności</Link>.
              </>
            ) : (
              item.schemaAnswer
            )}
          </p>
        </details>
      ))}
    </section>
  );
}
