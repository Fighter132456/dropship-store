import type { Tenant } from "@/types/store";
import { shippingText } from "@/themes/facts";

/** Shown on the page and in the FAQ schema: one text, so they cannot disagree. No product facts here: products change. */
export const PET_SIZING_ANSWER =
  "Wymiary, jeśli je znamy, podajemy w opisie produktu. Przed zakupem zmierz psa (obwód klatki piersiowej dla szelek, długość ciała dla legowiska) i porównaj z opisem. W razie wątpliwości napisz do obsługi — pomożemy wybrać rozmiar.";

export type FaqItemContent = {
  id: string;
  question: string;
  /** Plain text for FAQPage JSON-LD; must match visible FAQ copy. */
  schemaAnswer: string;
};

export function getTenantSupportEmail(tenant: Tenant): string {
  return tenant.theme_json.support_email ?? `support-${tenant.slug}@fighter132456.pl`;
}

function refundPolicyUrl(siteOrigin: string): string {
  return `${siteOrigin}/refund-policy`;
}

function termsUrl(siteOrigin: string): string {
  return `${siteOrigin}/terms-of-service`;
}

function privacyUrl(siteOrigin: string): string {
  return `${siteOrigin}/privacy-policy`;
}

function deliverySchemaAnswer(tenant: Tenant): string {
  if (tenant.theme_json.legal_flags?.digital_only) {
    return "To pliki do pobrania: dostęp dostajesz od razu po zapłacie, na stronie potwierdzenia i w e-mailu. Nic nie wysyłamy pocztą.";
  }
  const display =
    shippingText(tenant.theme_json.shipping) ??
    "Standardowa wysyłka na teren Polski i UE zwykle trwa 7–14 dni roboczych od potwierdzenia płatności.";
  return `${/[.!?]$/.test(display.trim()) ? display.trim() : `${display.trim()}.`} Dokładny termin zależy od magazynu i przewoźnika — numer śledzenia otrzymasz e-mailem po nadaniu paczki.`;
}

function defaultFaqItems(tenant: Tenant, siteOrigin: string): FaqItemContent[] {
  const supportEmail = getTenantSupportEmail(tenant);

  return [
    {
      id: "delivery",
      question: "Jak długo trwa dostawa?",
      schemaAnswer: deliverySchemaAnswer(tenant),
    },
    {
      id: "returns",
      question: "Jak mogę zwrócić produkt lub odstąpić od umowy?",
      schemaAnswer: tenant.theme_json.legal_flags?.digital_only
        ? `Przed zapłatą prosimy o zgodę na natychmiastowe dostarczenie pliku; po jego dostarczeniu nie można odstąpić od umowy. Reklamacje opisujemy w polityce zwrotów i reklamacji (${refundPolicyUrl(siteOrigin)}).`
        : `Szczegóły zwrotów, reklamacji i odstąpienia od umowy opisujemy w polityce zwrotów i reklamacji (${refundPolicyUrl(siteOrigin)}). Przed wysyłką zwrotu zapoznaj się z warunkami i skontaktuj się z nami, jeśli masz wątpliwości.`,
    },
    {
      id: "contact",
      question: "Jak skontaktować się z obsługą sklepu?",
      schemaAnswer: `Napisz na ${supportEmail}. Odpowiadamy w dni robocze, zwykle w ciągu 1–2 dni.`,
    },
    {
      id: "terms",
      question: "Na jakich warunkach kupuję w tym sklepie?",
      schemaAnswer: `Obowiązują regulamin sklepu (${termsUrl(siteOrigin)}). Zawiera on informacje o zamówieniach, płatnościach i odpowiedzialności sprzedawcy.`,
    },
    {
      id: "privacy",
      question: "Jak chronione są moje dane osobowe?",
      schemaAnswer: `Zasady przetwarzania danych, w tym w celach realizacji zamówienia i analityki, opisuje polityka prywatności (${privacyUrl(siteOrigin)}).`,
    },
  ];
}

function pawnestFaqItems(tenant: Tenant, siteOrigin: string): FaqItemContent[] {
  const supportEmail = getTenantSupportEmail(tenant);

  return [
    {
      id: "delivery",
      question: "Jak długo trwa dostawa PawNest?",
      schemaAnswer: deliverySchemaAnswer(tenant),
    },
    {
      id: "returns",
      question: "Jak zwrócić akcesorium dla pupila?",
      schemaAnswer: `Zasady odstąpienia i zwrotu opisuje polityka zwrotów (${refundPolicyUrl(siteOrigin)}). Przy produktach higienicznych lub montowanych na ścianie skontaktuj się z nami przed odesłaniem paczki — podpowiemy, co uwzględnić w zgłoszeniu.`,
    },
    {
      id: "contact",
      question: "Jak napisać do obsługi PawNest?",
      schemaAnswer: `${tenant.theme_json.copy?.contact_intro ?? "Napisz na " + supportEmail + "."} Adres: ${supportEmail}. Odpowiadamy w dni robocze, zwykle w ciągu 1–2 dni.`,
    },
    {
      id: "pet-sizing",
      question: "Jak dobrać rozmiar szelek lub legowiska?",
      schemaAnswer:
        PET_SIZING_ANSWER,
    },
  ];
}

export function getFaqIntro(tenant: Tenant): string {
  if (tenant.slug === "store2") {
    return "Krótkie odpowiedzi o dostawie, zwrotach oraz legowiskach, matach do lizania i szelkach dla psa. Pełne informacje prawne znajdziesz w linkowanych dokumentach.";
  }
  return "Krótkie odpowiedzi o dostawie, zwrotach i kontakcie. Pełne informacje prawne znajdziesz w linkowanych dokumentach.";
}

export function getFaqItems(tenant: Tenant, siteOrigin: string): FaqItemContent[] {
  if (tenant.slug === "store2" && !tenant.theme_json.legal_flags?.digital_only) {
    return pawnestFaqItems(tenant, siteOrigin);
  }
  return defaultFaqItems(tenant, siteOrigin);
}

export function getDeliveryFaqParagraph(tenant: Tenant): string {
  if (tenant.theme_json.legal_flags?.digital_only) return deliverySchemaAnswer(tenant);
  const display =
    shippingText(tenant.theme_json.shipping) ??
    "Standardowa wysyłka na teren Polski i UE zwykle trwa 7–14 dni roboczych od potwierdzenia płatności.";
  return `${/[.!?]$/.test(display.trim()) ? display.trim() : `${display.trim()}.`} Dokładny termin zależy od magazynu i przewoźnika — numer śledzenia otrzymasz e-mailem po nadaniu paczki.`;
}
