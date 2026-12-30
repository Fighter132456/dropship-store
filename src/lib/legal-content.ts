import type { Tenant } from "@/types/store";
import { newsletterOpen } from "@/lib/newsletter";
import { shippingText } from "@/themes/facts";

type LegalSection = {
  title: string;
  body: string;
};

/**
 * DRAFT legal texts for owner / lawyer review (see docs/LEGAL-DRAFTS.md for the
 * source drafts and the list of rules whose Polish status is still to check).
 * Everything store-specific comes from the tenant row; never branch on a slug.
 */

const LEGAL_PLACEHOLDER = "[DO UZUPEŁNIENIA PRZED PUBLIKACJĄ]";

function fill(label: string): string {
  return `[FILL: ${label}]`;
}

export function isPolishLegal(tenant: Tenant): boolean {
  return (tenant.theme_json.copy?.locale ?? "").toLowerCase().startsWith("pl");
}

function supportEmail(tenant: Tenant): string {
  return tenant.theme_json.support_email ?? `support-${tenant.slug}@fighter132456.pl`;
}

type ResolvedLegalEntity = {
  businessName: string;
  address: string;
  nip: string;
  regon: string | null;
  email: string;
  phone: string | null;
  returnsAddress: string;
};

function legalEntity(tenant: Tenant, polish: boolean): ResolvedLegalEntity {
  const raw = tenant.theme_json.legal_entity;
  return {
    businessName: raw?.business_name ?? LEGAL_PLACEHOLDER,
    address: raw?.address ?? LEGAL_PLACEHOLDER,
    nip: raw?.nip ?? LEGAL_PLACEHOLDER,
    regon: raw?.regon ?? null,
    email: raw?.email ?? supportEmail(tenant),
    phone: raw?.phone ?? null,
    returnsAddress:
      raw?.returns_address ?? fill(polish ? "adres zwrotów" : "returns address"),
  };
}

function returnsDays(tenant: Tenant): number {
  const days = tenant.theme_json.returns_days;
  // 14 days is the legal minimum for consumers; never go below it.
  return typeof days === "number" && days >= 14 ? Math.floor(days) : 14;
}

function shippingNote(tenant: Tenant, polish: boolean): string {
  return (
    polish && shippingText(tenant.theme_json.shipping)
      ? shippingText(tenant.theme_json.shipping)!
      : polish
        ? fill("czas dostawy, np. 10–20 dni roboczych")
        : fill("delivery time, e.g. 10–20 working days")
  );
}

function digitalOnly(tenant: Tenant): boolean {
  return tenant.theme_json.legal_flags?.digital_only === true;
}

function sellsFiles(tenant: Tenant): boolean {
  return digitalOnly(tenant) || tenant.theme_json.legal_flags?.digital_products === true;
}

/** Draft for a lawyer: the [..] marker keeps the readiness list red until the owner has had it reviewed. */
function digitalClause(polish: boolean): LegalSection {
  return {
    title: polish ? "Treści cyfrowe (pliki do pobrania)" : "Digital content (files to download)",
    body: polish
      ? `Plik udostępniamy do pobrania od razu po zapłacie, na stronie potwierdzenia i pod odnośnikiem w e-mailu; liczba pobrań jest ograniczona. Przed zapłatą prosimy o osobną zgodę na dostarczenie pliku przed upływem terminu odstąpienia: po dostarczeniu pliku prawo odstąpienia nie przysługuje (art. 38 pkt 13 ustawy o prawach konsumenta). Bez tej zgody nie przyjmujemy płatności. ${fill("prawnik: sprawdzić brzmienie zgody, licencję na plik, wymagania techniczne i potwierdzenie na trwałym nośniku")}`
      : `The file can be downloaded right after payment, on the confirmation page and from the link in the e-mail; the number of downloads is limited. Before payment we ask for separate consent to deliver the file before the withdrawal period ends: once delivered, there is no right to withdraw. Without that consent we take no payment. ${fill("lawyer: consent wording, licence, technical requirements, durable-medium confirmation")}`,
  };
}

function fileComplaints(tenant: Tenant, polish: boolean): LegalSection {
  const email = supportEmail(tenant);
  return {
    title: polish ? "Reklamacje pliku" : "Complaints about a file",
    body: polish
      ? `Odpowiadamy za zgodność treści cyfrowej z umową (rozdział 5b ustawy o prawach konsumenta). Napisz na ${email} z numerem zamówienia i opisem problemu; odpowiemy w 14 dni. ${fill("prawnik: terminy i uprawnienia dla treści cyfrowych")}`
      : `We are liable for the digital content's conformity with the contract. Write to ${email} with the order number and a description; we answer within 14 days. ${fill("lawyer: periods and remedies for digital content")}`,
  };
}

function sellsPetProducts(tenant: Tenant): boolean {
  return tenant.theme_json.legal_flags?.pet_products === true;
}

/* ------------------------------------------------------------------ */
/* Privacy                                                             */
/* ------------------------------------------------------------------ */

function privacySectionsPl(tenant: Tenant): LegalSection[] {
  const email = supportEmail(tenant);
  const e = legalEntity(tenant, true);
  return [
    {
      title: "Administrator danych",
      body: `Administratorem jest ${e.businessName}, ${e.address}, NIP ${e.nip} (dane sprzedawcy: /impressum). Sklep: ${tenant.name}, ${tenant.domain}. Kontakt w sprawach danych osobowych: ${email}.`,
    },
    {
      title: "Jakie dane przetwarzamy i po co",
      body: [
        "• Zamówienie i umowa: imię i nazwisko, adres dostawy, e-mail, telefon (jeśli wymaga go przewoźnik), pozycje zamówienia, kwoty. Podstawa: art. 6 ust. 1 lit. b RODO (umowa).",
        "• Płatność: dane karty trafiają do Stripe, nie przechowujemy numeru karty. Podstawa: art. 6 ust. 1 lit. b RODO.",
        "• Księgowość i podatki: dokumenty zamówień. Podstawa: art. 6 ust. 1 lit. c RODO (obowiązek prawny).",
        "• Obsługa zgłoszeń, zwrotów i reklamacji, e-maile transakcyjne, korespondencja. Podstawa: art. 6 ust. 1 lit. b i f RODO.",
        "• Bezpieczeństwo, zapobieganie nadużyciom, logi techniczne, monitorowanie błędów (Sentry). Podstawa: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes).",
        `• Statystyka odwiedzin (Umami, bez plików cookie, dane zagregowane). Podstawa: art. 6 ust. 1 lit. f RODO. ${fill("potwierdzić, czy Umami zapisuje adres IP lub identyfikator urządzenia w naszej konfiguracji")}`,
        "• Dochodzenie lub obrona roszczeń. Podstawa: art. 6 ust. 1 lit. f RODO.",
      ].join("\n"),
    },
    {
      title: "Odbiorcy (kategorie)",
      body: [
        "• Stripe Payments Europe, Ltd. / Stripe, Inc. — płatności.",
        `• Supabase — baza danych zamówień. ${fill("region projektu Supabase")}`,
        "• Vercel Inc. — hosting aplikacji.",
        `• CJ Dropshipping (dostawca towaru i realizacji wysyłki) — otrzymuje dane potrzebne do dostawy: imię i nazwisko, adres, telefon, e-mail. ${fill("nazwa i adres podmiotu CJ właściwego dla zamówień")}`,
        "• Firmy kurierskie i pocztowe wybrane przez dostawcę.",
        `• Resend — e-maile transakcyjne (potwierdzenia zamówień) i odpowiedzi z obsługi klienta. ${fill("potwierdzić użycie Resend")}`,
        "• Migadu (Migadu-Mail GmbH, Szwajcaria) — dostawca skrzynki pocztowej obsługi klienta.",
        "• Anthropic (Claude, API) — szkice i automatyczne odpowiedzi na wiadomości do pomocy (zob. „Wiadomości do pomocy”).",
        `• n8n — automatyzacja przekazywania zamówień do dostawcy. ${fill("n8n własny hosting czy chmura")}`,
        "• Sentry (Functional Software, Inc.) — raporty błędów przeglądarki, jeśli włączone.",
        `• Umami — statystyka odwiedzin. ${fill("Umami własny hosting czy Umami Cloud")}`,
        `• Doradcy księgowi i prawni. ${fill("biuro rachunkowe")}`,
      ].join("\n"),
    },
    {
      title: "Wiadomości do pomocy",
      body: "Gdy do nas piszesz, Twój adres e-mail, temat i treść wiadomości trafiają do naszej skrzynki (dostawca: Migadu). Żeby odpowiedzieć szybciej, możemy przekazać temat i treść do Anthropic (Claude, przez komercyjne API), który przygotowuje szkic odpowiedzi. Na proste pytania o działanie produktu odpowiedź może wyjść automatycznie; jest wtedy oznaczona jako napisana przez automatycznego asystenta. Sprawy płatności, zwrotów, usunięcia danych, reklamacji i sprawy prawne zawsze czyta człowiek, zanim cokolwiek wyślemy. Odpowiedzi wysyłamy przez Resend. Szkice i kopie w naszym narzędziu do obsługi usuwamy po 30 dniach. Podstawa: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes: odpowiadanie na Twoją wiadomość). Prosimy nie podawać w wiadomości informacji o zdrowiu. Wiadomości, w których nasz filtr je rozpozna, nie trafiają do AI i czyta je człowiek; filtr może część przeoczyć.",
    },
    {
      title: "Przekazywanie poza EOG",
      body:
        "Stripe, Vercel, Sentry, Resend, Supabase i Anthropic mogą przetwarzać dane poza EOG (w tym w USA) na podstawie standardowych klauzul umownych lub decyzji o adekwatności (EU-US Data Privacy Framework), jeśli dany podmiot z niego korzysta. " +
        "Dostawca towaru (CJ Dropshipping) i jego przewoźnicy działają w Chinach lub innych krajach spoza EOG, w których nie ma decyzji o adekwatności: dane adresowe są tam przekazywane, aby dostarczyć zamówiony towar (art. 49 ust. 1 lit. b RODO — niezbędność do wykonania umowy). " +
        fill("potwierdzić z prawnikiem podstawę transferu do Chin"),
    },
    {
      title: "Okres przechowywania",
      body: `Dane zamówień i dokumentów księgowych: 5 lat od końca roku podatkowego ${fill("potwierdzić z księgowym")}. Korespondencja i reklamacje: do upływu przedawnienia roszczeń. Logi techniczne i raporty błędów: ${fill("okres, np. 90 dni")}. Statystyka Umami: dane zagregowane ${fill("okres")}.`,
    },
    {
      title: "Twoje prawa",
      body: `Dostęp, sprostowanie, usunięcie, ograniczenie przetwarzania, przenoszenie danych, sprzeciw wobec przetwarzania opartego na prawnie uzasadnionym interesie oraz cofnięcie zgody (jeśli była podstawą) bez wpływu na wcześniejsze przetwarzanie. Napisz na ${email}. Podanie danych jest dobrowolne, ale potrzebne do złożenia i realizacji zamówienia. Nie podejmujemy decyzji w sposób wyłącznie zautomatyzowany i nie profilujemy.`,
    },
    {
      title: "Skarga",
      body: `Możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa). W pierwszej kolejności prosimy o kontakt: ${email}.`,
    },
    {
      title: "Cookies",
      body: "Szczegóły: /cookie-policy.",
    },
  ];
}

function privacySectionsEn(tenant: Tenant): LegalSection[] {
  const email = supportEmail(tenant);
  const e = legalEntity(tenant, false);
  return [
    {
      title: "Controller",
      body: `${e.businessName}, ${e.address}, tax ID ${e.nip} (seller details: /impressum). Store: ${tenant.name}, ${tenant.domain}. Data protection contact: ${email}.`,
    },
    {
      title: "What we process and why",
      body: [
        "• Orders and contract (name, delivery address, e-mail, phone if the carrier needs it, items, amounts) — GDPR art. 6(1)(b).",
        "• Payment — card data goes to Stripe; we do not store card numbers — art. 6(1)(b).",
        "• Accounting and tax records — art. 6(1)(c).",
        "• Support, returns, complaints, transactional e-mail — art. 6(1)(b), (f).",
        "• Security, abuse prevention, technical logs, error monitoring (Sentry) — art. 6(1)(f).",
        `• Cookieless aggregated visit statistics (Umami) — art. 6(1)(f). ${fill("confirm whether Umami stores IP or a device identifier in our setup")}`,
        "• Establishing or defending legal claims — art. 6(1)(f).",
      ].join("\n"),
    },
    {
      title: "Recipients (categories)",
      body: [
        "• Stripe — payments.",
        `• Supabase — order database. ${fill("region")}`,
        "• Vercel — hosting.",
        `• CJ Dropshipping — supplier and fulfilment; receives name, address, phone and e-mail to deliver the order. ${fill("CJ entity name and address")}`,
        "• Couriers and postal operators chosen by the supplier.",
        `• Resend — transactional e-mail and support replies. ${fill("confirm it is used")}`,
        "• Migadu (Migadu-Mail GmbH, Switzerland) — provider of our support mailbox.",
        "• Anthropic (Claude, API) — draft and automated replies to support messages (see “Messages to support”).",
        `• n8n — order hand-off automation. ${fill("self-hosted or cloud")}`,
        "• Sentry — browser error reports, if enabled.",
        `• Umami — visit statistics. ${fill("self-hosted or Umami Cloud")}`,
        `• Accountants and legal advisers. ${fill("accounting firm")}`,
      ].join("\n"),
    },
    {
      title: "Messages to support",
      body: "When you write to us, your e-mail address, the subject and the text of your message are stored in our mailbox (provider: Migadu). To answer faster we may send the subject and text to Anthropic (Claude, through its commercial API), which drafts a reply. Simple questions about how the product works can be answered automatically; such a reply says it was written by an automated assistant. Payments, refunds, deleting data, complaints and legal matters are always read by a person before anything is sent. Replies are sent through Resend. Drafts and copies kept by our support tool are deleted after 30 days. Legal basis: GDPR art. 6(1)(f), our legitimate interest in answering the message you send. Please do not include health information in your message. Messages that our filter recognises as containing it are not sent to AI and are read by a person; the filter can miss some.",
    },
    {
      title: "Transfers outside the EEA",
      body:
        "Some providers (Stripe, Vercel, Sentry, Resend, Supabase, Anthropic) may process data outside the EEA, including the USA, under standard contractual clauses or the EU-US Data Privacy Framework where the provider uses it. " +
        "The supplier and its couriers operate in China or other non-EEA countries without an adequacy decision; address data is sent there to deliver the item you ordered (GDPR art. 49(1)(b)). " +
        fill("confirm the transfer basis for China with a lawyer"),
    },
    {
      title: "Retention",
      body: `Order and accounting records: 5 years from the end of the tax year ${fill("confirm with accountant")}. Correspondence and complaints: until claims expire. Technical logs and error reports: ${fill("period")}. Umami: aggregated ${fill("period")}.`,
    },
    {
      title: "Your rights",
      body: `Access, rectification, erasure, restriction, portability, objection to processing based on legitimate interest, and withdrawal of consent where used. Write to ${email}. Providing data is voluntary but needed to place and fulfil an order. No solely automated decisions or profiling.`,
    },
    {
      title: "Complaint",
      body: "You may complain to the Polish data protection authority (Prezes UODO, ul. Stawki 2, 00-193 Warszawa) or to the authority in your EU country.",
    },
    {
      title: "Cookies",
      body: "See /cookie-policy.",
    },
  ];
}

/** Shown only where the signup form is: it needs the same named controller. */
function newsletterSection(tenant: Tenant): LegalSection[] {
  if (!newsletterOpen(tenant)) return [];
  return isPolishLegal(tenant)
    ? [{ title: "Informacje na e-mail (newsletter)", body: "Jeśli się zapiszesz i potwierdzisz zapis linkiem z wiadomości, przetwarzamy Twój adres e-mail oraz datę i treść zgody, żeby wysyłać informacje o produktach i ofertach. Podstawa: Twoja zgoda (art. 6 ust. 1 lit. a RODO oraz art. 398 Prawa komunikacji elektronicznej). Wiadomości wysyła dla nas Resend. Zgodę wycofasz w każdej chwili linkiem wypisania lub pisząc na adres kontaktowy, bez wpływu na wcześniejsze przetwarzanie. Adres przechowujemy do wycofania zgody; po nim zostaje zapis o zgodzie i jej wycofaniu do czasu przedawnienia roszczeń." }]
    : [{ title: "E-mail news (newsletter)", body: "If you sign up and confirm with the link we send, we process your e-mail address and the date and wording of your consent to send news about products and offers. Legal basis: your consent (GDPR art. 6(1)(a)). Resend sends the messages for us. You can withdraw at any time with the unsubscribe link or by writing to us, without affecting earlier processing. The address is kept until you withdraw; the record of consent and withdrawal is kept while claims can still be made." }];
}

export function privacySections(tenant: Tenant): LegalSection[] {
  const base = isPolishLegal(tenant) ? privacySectionsPl(tenant) : privacySectionsEn(tenant);
  // before the rights and complaint sections, which cover it too
  const sections = [...base.slice(0, 2), ...newsletterSection(tenant), ...base.slice(2)];
  if (!digitalOnly(tenant)) return sections;
  // a store of files sends no address to a supplier or a courier, and nothing to China
  const polish = isPolishLegal(tenant);
  const transfers = polish ? "Przekazywanie poza EOG" : "Transfers outside the EEA";
  return sections.map((section) =>
    section.title === transfers
      ? {
          title: transfers,
          body: polish
            ? `Stripe, Vercel, Sentry, Resend, Supabase i Anthropic mogą przetwarzać dane poza EOG (w tym w USA) na podstawie standardowych klauzul umownych lub decyzji o adekwatności (EU-US Data Privacy Framework), jeśli dany podmiot z niego korzysta. ${fill("prawnik: potwierdzić podstawy transferu")}`
            : `Some providers (Stripe, Vercel, Sentry, Resend, Supabase, Anthropic) may process data outside the EEA, including the USA, under standard contractual clauses or the EU-US Data Privacy Framework where the provider uses it. ${fill("lawyer: confirm the transfer basis")}`,
        }
      : // no parcel: no supplier of goods and no courier receives anything
        { ...section, body: section.body.split("\n").filter((line) => !/^• (CJ Dropshipping|Firmy kurierskie|Couriers)/.test(line)).join("\n") },
  );
}

/* ------------------------------------------------------------------ */
/* Terms                                                               */
/* ------------------------------------------------------------------ */

function termsSectionsPl(tenant: Tenant): LegalSection[] {
  const email = supportEmail(tenant);
  const e = legalEntity(tenant, true);
  const phone = e.phone ?? fill("telefon");
  const sections: LegalSection[] = [
    {
      title: "1. Sprzedawca",
      body: `${e.businessName}, ${e.address}, NIP ${e.nip}, e-mail ${email}, telefon ${phone}. Sklep: ${tenant.name}, ${tenant.domain}. Umowa sprzedaży jest zawierana na odległość.`,
    },
    {
      title: "2. Zamawianie",
      body: `Złożenie zamówienia wymaga wybrania produktów i przejścia do płatności. Przycisk składający zamówienie jest oznaczony informacją o obowiązku zapłaty. Umowa zostaje zawarta, gdy potwierdzimy zamówienie e-mailem ${fill("potwierdzić moment zawarcia umowy w procesie sklepu")}. Przed zapłatą widzisz produkty, cenę z podatkami, koszt dostawy i łączną kwotę.`,
    },
    {
      title: "3. Ceny i płatność",
      body:
        `Ceny są podane w ${fill("waluta")} z podatkiem VAT ${fill("stawka lub informacja o braku VAT przed rejestracją")}. Płatność kartą i innymi metodami dostępnymi w Stripe Checkout. ` +
        "Jeśli pokazujemy obniżkę ceny, podajemy też najniższą cenę z 30 dni przed obniżką. " +
        `Zastrzegamy anulowanie zamówienia przy oczywistym błędzie ceny; zwrócimy wtedy całą zapłaconą kwotę. ${fill("prawnik: potwierdzić skuteczność tej klauzuli wobec konsumentów")}`,
    },
    {
      title: "4. Dostawa",
      body:
        `${shippingNote(tenant, true)} Towar wysyła nasz dostawca (CJ Dropshipping), zwykle z magazynu poza Polską. O numer przesyłki możesz zapytać e-mailem po nadaniu paczki. Koszt dostawy jest podany przed zapłatą. ` +
        `Ryzyko utraty lub uszkodzenia towaru w transporcie ponosi sprzedawca do wydania towaru konsumentowi. Dostawa poza Polską może wiązać się z cłem lub podatkiem w kraju odbiorcy ${fill("zasady VAT/OSS i opłat")}.`,
    },
    {
      title: "5. Informacje o produktach",
      body: `Na stronie produktu podajemy producenta (nazwa i adres) oraz, jeśli producent ma siedzibę poza UE, podmiot odpowiedzialny w UE (nazwa, adres pocztowy, e-mail), a także ostrzeżenia i informacje o bezpieczeństwie po polsku. Dane te są uzupełniane osobno dla każdego produktu. ${fill("właściciel: nie sprzedawać produktów bez tych danych")}`,
    },
    {
      title: "6. Odstąpienie od umowy",
      body: `Konsument ma ${returnsDays(tenant)} dni na odstąpienie bez podania przyczyny. Szczegóły, wzór formularza i adres zwrotów: /refund-policy.`,
    },
    {
      title: "7. Reklamacje (niezgodność towaru z umową)",
      body:
        "Odpowiadamy za niezgodność towaru z umową przez 2 lata od jego wydania. Konsument żąda w pierwszej kolejności naprawy lub wymiany. Gdy to niemożliwe, nieproporcjonalnie kosztowne lub nieskuteczne, może żądać obniżenia ceny albo odstąpić od umowy (nie dotyczy niezgodności nieistotnej). " +
        `Reklamację zgłoś na ${email} z numerem zamówienia, opisem i zdjęciami; odpowiadamy w ciągu 14 dni. Adres do odesłania towaru reklamowanego: ${e.returnsAddress}. Koszt odesłania reklamowanego towaru ponosi sprzedawca. ${fill("prawnik: potwierdzić aktualne brzmienie przepisów rozdziału 5a ustawy o prawach konsumenta")}`,
    },
  ];
  if (sellsPetProducts(tenant)) {
    sections.push({
      title: "8. Produkty dla zwierząt",
      body: "Używaj akcesoriów zgodnie z instrukcją producenta i pod nadzorem opiekuna. Produkty nie zastępują porady weterynaryjnej. Urządzenia z aplikacją lub GPS mogą wymagać osobnej subskrypcji u producenta; informujemy o tym w opisie, gdy wiemy.",
    });
  }
  sections.push(
    {
      title: "Pozasądowe rozwiązywanie sporów",
      body: "Konsument może skorzystać z mediacji, sądu polubownego konsumenckiego lub pomocy powiatowego (miejskiego) rzecznika konsumentów i UOKiK (uokik.gov.pl). Platforma ODR Komisji Europejskiej została zamknięta 20.07.2025 i nie jest już dostępna.",
    },
    {
      title: "Dane osobowe i cookies",
      body: "/privacy-policy, /cookie-policy.",
    },
    {
      title: "Postanowienia końcowe",
      body: `Prawo polskie, z zachowaniem bezwzględnie obowiązujących przepisów ochrony konsumenta kraju jego zamieszkania. Regulamin nie ogranicza praw konsumenta. ${fill("prawnik: czy klauzula o ograniczeniu odpowiedzialności jest dopuszczalna wobec konsumentów; bez rozstrzygnięcia nie stosujemy jej wobec konsumentów")}`,
    },
  );
  return sections;
}

function termsSectionsEn(tenant: Tenant): LegalSection[] {
  const email = supportEmail(tenant);
  const e = legalEntity(tenant, false);
  const phone = e.phone ?? fill("phone");
  const sections: LegalSection[] = [
    {
      title: "1. Seller",
      body: `${e.businessName}, ${e.address}, tax ID ${e.nip}, e-mail ${email}, phone ${phone}. Store: ${tenant.name}, ${tenant.domain}. Contracts are concluded at a distance.`,
    },
    {
      title: "2. Ordering",
      body: `Choose products and proceed to payment. The order button states the obligation to pay. The contract is concluded when we confirm the order by e-mail ${fill("confirm the moment in the store flow")}. Before paying you see the items, the total price with taxes, the delivery cost and the total.`,
    },
    {
      title: "3. Prices and payment",
      body:
        `Prices are in ${fill("currency")} including VAT ${fill("rate, or a statement if not yet VAT-registered")}. Payment through Stripe Checkout. ` +
        "When we show a price reduction we also show the lowest price in the 30 days before it. " +
        `We may cancel an order with an obvious pricing error and will refund everything paid. ${fill("lawyer to confirm this clause against consumers")}`,
    },
    {
      title: "4. Delivery",
      body:
        `${shippingNote(tenant, false)} Goods are shipped by our supplier (CJ Dropshipping), usually from outside the EU. You can ask us for the tracking number by e-mail after dispatch. The delivery cost is shown before payment. ` +
        `The seller bears the risk of loss or damage in transit until delivery to the consumer. Customs or taxes may apply outside the EU ${fill("VAT/OSS and fees")}.`,
    },
    {
      title: "5. Product information",
      body: `Each product page shows the manufacturer (name and address) and, if the manufacturer is outside the EU, an EU responsible person (name, postal address, e-mail), plus warnings and safety information in the buyer's language. This is filled in per product. ${fill("owner decides not to sell products without this data")}`,
    },
    {
      title: "6. Withdrawal",
      body: `Consumers have ${returnsDays(tenant)} days to withdraw without giving a reason. Details, model form and returns address: /refund-policy.`,
    },
    {
      title: "7. Complaints (lack of conformity)",
      body:
        "The seller is liable for lack of conformity for 2 years from delivery. The consumer first asks for repair or replacement; if that is impossible, disproportionate or fails, a price reduction or withdrawal (not for minor lack of conformity). " +
        `Send complaints to ${email} with order number, description and photos; we answer within 14 days. Return address for complained goods: ${e.returnsAddress}. The seller pays the return of complained goods. ${fill("lawyer to confirm current wording")}`,
    },
  ];
  if (sellsPetProducts(tenant)) {
    sections.push({
      title: "8. Pet products",
      body: "Use per the manufacturer's instructions under owner supervision; products do not replace veterinary advice. App or GPS devices may need a separate subscription from the manufacturer; we say so in the description when we know.",
    });
  }
  sections.push(
    {
      title: "Out-of-court disputes",
      body: "Mediation, consumer arbitration, or help from the municipal consumer ombudsman or UOKiK (uokik.gov.pl). The EU online dispute resolution platform closed on 20 July 2025.",
    },
    {
      title: "Data and cookies",
      body: "/privacy-policy, /cookie-policy.",
    },
    {
      title: "Final provisions",
      body: `Polish law, without removing the mandatory consumer protection of your country of residence. Nothing limits consumer rights. ${fill("lawyer to decide whether a limitation-of-liability clause is allowed against consumers; until decided we do not apply one to consumers")}`,
    },
  );
  return sections;
}

export function termsSections(tenant: Tenant): LegalSection[] {
  const polish = isPolishLegal(tenant);
  const sections = polish ? termsSectionsPl(tenant) : termsSectionsEn(tenant);
  if (!sellsFiles(tenant)) return sections;
  const clause = digitalClause(polish);
  if (!digitalOnly(tenant)) return [...sections, clause];
  // files only: ordering, delivery, product safety, withdrawal and goods complaints are written anew
  const [seller, , prices] = sections;
  const own: LegalSection[] = [
    seller,
    {
      title: polish ? "2. Zamówienie" : "2. Ordering",
      body: polish
        ? `Wybierz pliki i przejdź do płatności. Przycisk składający zamówienie jest oznaczony informacją o obowiązku zapłaty. Przed zapłatą widzisz produkty i łączną kwotę. ${fill("prawnik: moment zawarcia umowy")}`
        : `Choose the files and proceed to payment. The order button states the obligation to pay. Before paying you see the items and the total. ${fill("lawyer: when the contract is concluded")}`,
    },
    prices,
    { ...clause, title: `4. ${clause.title}` },
    { ...fileComplaints(tenant, polish), title: polish ? "5. Reklamacje pliku" : "5. Complaints about a file" },
  ];
  return [...own, ...sections.filter((s) => !/^\d+\. /.test(s.title))];
}

/* ------------------------------------------------------------------ */
/* Refunds and returns                                                 */
/* ------------------------------------------------------------------ */

function refundSectionsPl(tenant: Tenant): LegalSection[] {
  const email = supportEmail(tenant);
  const e = legalEntity(tenant, true);
  const days = returnsDays(tenant);
  return [
    {
      title: `Odstąpienie od umowy (${days} dni)`,
      body: `Jako konsument możesz odstąpić od umowy w ciągu ${days} dni bez podania przyczyny. Termin biegnie od dnia, w którym Ty lub wskazana przez Ciebie osoba (nie przewoźnik) objęła towar w posiadanie; przy kilku częściach — od ostatniej. Wystarczy wysłać oświadczenie przed końcem terminu.`,
    },
    {
      title: "Jak odstąpić",
      body:
        `Napisz na ${email} (lub list na adres: ${e.businessName}, ${e.address}). Możesz użyć wzoru:\n\n` +
        `Adresat: ${e.businessName}, ${e.address}, ${email}.\n` +
        "Ja, [imię i nazwisko], odstępuję od umowy sprzedaży następujących towarów: [nazwa/SKU], zamówienie nr [numer], zamówione dnia [data], odebrane dnia [data]. Adres: [adres konsumenta]. Data i podpis (tylko w wersji papierowej): [data].\n\n" +
        `Wzór nie jest obowiązkowy. Potwierdzimy otrzymanie oświadczenia e-mailem. ${fill("przycisk „Odstąp od umowy” w sklepie — patrz lista dla właściciela")}`,
    },
    {
      title: "Adres zwrotów",
      body: `Towar odeślij na: ${e.returnsAddress}. Odeślij niezwłocznie, nie później niż w ${days} dni od odstąpienia. Przed odesłaniem skontaktuj się z nami, aby potwierdzić adres: zamówienia mogą być wysyłane z magazynu dostawcy, a adres zwrotów może różnić się od adresu sprzedawcy.`,
    },
    {
      title: "Koszt zwrotu",
      body: `Bezpośredni koszt odesłania towaru ponosisz Ty, jako kupujący. Odpowiadasz za zmniejszenie wartości towaru wynikające z korzystania w sposób wykraczający poza konieczny do stwierdzenia jego charakteru, cech i działania.`,
    },
    {
      title: "Zwrot pieniędzy",
      body: `Zwrócimy wszystkie płatności, w tym koszt najtańszej oferowanej dostawy, w ciągu ${days} dni od otrzymania oświadczenia o odstąpieniu, tą samą metodą płatności (Stripe), bez opłat. Możemy wstrzymać zwrot do otrzymania towaru lub dowodu jego odesłania.`,
    },
    {
      title: "Wyjątki",
      body: `Prawo odstąpienia nie przysługuje m.in. dla towarów w zapieczętowanym opakowaniu, które po otwarciu nie nadają się do zwrotu ze względów higienicznych lub ochrony zdrowia, oraz towarów wykonanych według specyfikacji konsumenta (art. 38 ustawy o prawach konsumenta). Każdy produkt objęty wyjątkiem oznaczamy przed zakupem na jego stronie. ${fill("lista produktów objętych wyjątkiem")}`,
    },
    {
      title: "Reklamacje",
      body: `Odpowiadamy za niezgodność towaru z umową 2 lata od wydania. Zgłoś na ${email} z numerem zamówienia, opisem i zdjęciami; odpowiemy w 14 dni. Zasady napraw, wymiany, obniżki ceny i odstąpienia: Regulamin pkt 7. Gwarancja producenta (jeśli jest) nie ogranicza tych praw.`,
    },
    {
      title: "Spory",
      body: "Zobacz Regulamin, rozdział o pozasądowym rozwiązywaniu sporów (rzecznik konsumentów, UOKiK; platforma ODR zamknięta 20.07.2025).",
    },
  ];
}

function refundSectionsEn(tenant: Tenant): LegalSection[] {
  const email = supportEmail(tenant);
  const e = legalEntity(tenant, false);
  const days = returnsDays(tenant);
  return [
    {
      title: `Withdrawal (${days} days)`,
      body: `As a consumer you can withdraw within ${days} days without giving a reason. The period starts when you, or a person you name (not the carrier), take possession of the goods; for several parcels, the last one. Sending the statement before the deadline is enough.`,
    },
    {
      title: "How to withdraw",
      body:
        `Write to ${email} (or by post: ${e.businessName}, ${e.address}). You may use this model form:\n\n` +
        `To: ${e.businessName}, ${e.address}, ${email}.\n` +
        "I, [name], withdraw from the contract of sale of: [item/SKU], order no. [number], ordered on [date], received on [date]. Address: [consumer address]. Date and signature (paper only): [date].\n\n" +
        `The form is optional. We confirm receipt by e-mail. ${fill("“withdraw from contract” button in the store, see owner list")}`,
    },
    {
      title: "Returns address",
      body: `Send the goods to: ${e.returnsAddress}. Send them without delay, within ${days} days of withdrawing. Please contact us first to confirm the address: orders may ship from the supplier's warehouse and the returns address can differ from the seller address.`,
    },
    {
      title: "Return cost",
      body: `You, as the buyer, pay the direct cost of returning the goods. You are liable only for loss of value from handling beyond what is needed to check nature, characteristics and function.`,
    },
    {
      title: "Refund",
      body: `We refund all payments, including the cheapest standard delivery we offered, within ${days} days of receiving your withdrawal, by the original method (Stripe), free of charge. We may wait until we receive the goods or proof of return.`,
    },
    {
      title: "Exceptions",
      body: `No withdrawal for e.g. sealed goods that cannot be returned for health or hygiene reasons once opened, and goods made to the consumer's specification (Polish Consumer Rights Act art. 38). We mark every such product on its page before purchase. ${fill("list of affected products")}`,
    },
    {
      title: "Complaints",
      body: `2-year liability for lack of conformity from delivery. Write to ${email} with order number, description and photos; we answer within 14 days. Remedies: Terms section 7. A manufacturer guarantee does not limit these rights.`,
    },
    {
      title: "Disputes",
      body: "See the Terms, out-of-court disputes (consumer ombudsman, UOKiK; the ODR platform closed on 20 July 2025).",
    },
  ];
}

export function refundSections(tenant: Tenant): LegalSection[] {
  const polish = isPolishLegal(tenant);
  const sections = polish ? refundSectionsPl(tenant) : refundSectionsEn(tenant);
  if (!sellsFiles(tenant)) return sections;
  const clause = digitalClause(polish);
  if (!digitalOnly(tenant)) return [...sections, clause];
  return [clause, fileComplaints(tenant, polish), sections[sections.length - 1]];
}

/**
 * The withdrawal part of the refund policy, for the order e-mail: the policy's own words, without the notes to the owner
 * and without the sentences that would only hold an empty field.
 */
export function withdrawalNotice(tenant: Tenant): LegalSection[] {
  if (digitalOnly(tenant)) return [];
  const seller = tenant.theme_json.legal_entity;
  // the first six sections are about withdrawal; complaints and disputes stay on the page
  return refundSections(tenant)
    .slice(0, 6)
    .map(({ title, body }) => {
      let text = body;
      if (!seller?.business_name || !seller.address) {
        text = text.replace(/ \((?:lub list na adres|or by post):[^)]*\)/, "").replaceAll(`${LEGAL_PLACEHOLDER}, `, "");
      }
      if (!seller?.returns_address) text = text.replace(/^(?:Towar odeślij na|Send the goods to): \[FILL:[^\]]*\]\. /, "");
      return { title, body: text.replace(/ ?\[FILL:[^\]]*\]/g, "") };
    });
}

/* ------------------------------------------------------------------ */
/* Cookies                                                             */
/* ------------------------------------------------------------------ */

function cookieSectionsPl(tenant: Tenant): LegalSection[] {
  const email = supportEmail(tenant);
  return [
    {
      title: "Zasada",
      body: "Niezbędne pliki cookie ustawiamy zawsze, bez zgody, i opisujemy je poniżej. Nie używamy cookies reklamowych ani profilujących.",
    },
    {
      title: "Niezbędne",
      body: `tenant-id, tenant-slug — rozpoznanie sklepu ${tenant.name} w systemie wielosklepowym. cookie-consent — zapis Twojego wyboru. ${fill("koszyk — potwierdzić, czy używa cookie czy localStorage, i wpisać nazwę oraz czas życia każdego cookie")}`,
    },
    {
      title: "Płatność (Stripe)",
      body: "Stripe Checkout może ustawiać własne pliki cookie potrzebne do bezpiecznej płatności i wykrywania oszustw. Zasady opisują dokumentacja i polityka prywatności Stripe.",
    },
    {
      title: "Statystyka (Umami)",
      body: `Umami działa bez plików cookie i bez profilowania; zbiera zagregowane odsłony. Opisujemy je w /privacy-policy. ${fill("prawnik: potwierdzić, że nasza konfiguracja Umami nie zapisuje niczego na urządzeniu")}`,
    },
    {
      title: "Raporty błędów (Sentry)",
      body: `Jeśli włączone, skrypt Sentry wysyła raporty błędów przeglądarki. ${fill("sprawdzić, czy Sentry zapisuje coś na urządzeniu; jeśli tak, wymaga zgody lub uzasadnienia jako niezbędne")}`,
    },
    {
      title: "Zarządzanie",
      body: `Usuń pliki cookie w przeglądarce; po usunięciu cookie-consent pasek pojawi się ponownie. Dane osobowe: /privacy-policy. Pytania: ${email}. Podstawa: art. 399 Prawa komunikacji elektronicznej.`,
    },
  ];
}

function cookieSectionsEn(tenant: Tenant): LegalSection[] {
  const email = supportEmail(tenant);
  return [
    {
      title: "Principle",
      body: "Essential cookies are always set, without consent, and are described below. We use no advertising or profiling cookies.",
    },
    {
      title: "Essential",
      body: `tenant-id, tenant-slug — identify the ${tenant.name} store in our multi-store system. cookie-consent — stores your choice. ${fill("cart — confirm cookie vs localStorage, and list name and lifetime of every cookie")}`,
    },
    {
      title: "Payment (Stripe)",
      body: "Stripe Checkout may set its own cookies for secure payment and fraud detection; see Stripe's documentation and privacy policy.",
    },
    {
      title: "Statistics (Umami)",
      body: `Umami runs without cookies and without profiling; it collects aggregated page views. It is described in /privacy-policy. ${fill("lawyer to confirm our Umami setup stores nothing on the device")}`,
    },
    {
      title: "Error reports (Sentry)",
      body: `If enabled, a Sentry script sends browser error reports. ${fill("check whether Sentry stores anything on the device; if so it needs consent or justification as essential")}`,
    },
    {
      title: "Managing",
      body: `Delete cookies in your browser; deleting cookie-consent shows the banner again. See also /privacy-policy. Questions: ${email}.`,
    },
  ];
}

export function cookieSections(tenant: Tenant): LegalSection[] {
  return isPolishLegal(tenant) ? cookieSectionsPl(tenant) : cookieSectionsEn(tenant);
}

/* ------------------------------------------------------------------ */
/* Impressum (seller placeholders unchanged)                           */
/* ------------------------------------------------------------------ */

/** Every field the seller page would otherwise show as a placeholder is filled in. */
export function sellerComplete(tenant: Tenant): boolean {
  const seller = tenant.theme_json.legal_entity;
  return !!(seller?.business_name && seller.address && seller.nip);
}

function impressumSectionsPl(tenant: Tenant): LegalSection[] {
  const entity = legalEntity(tenant, true);
  const regonLine = entity.regon ? ` REGON: ${entity.regon}.` : "";
  const complete = sellerComplete(tenant);
  const sections: LegalSection[] = [
    {
      title: complete ? "Dane sprzedawcy" : "Dane sprzedawcy (draft)",
      body:
        `${entity.businessName}\n${entity.address}\nNIP: ${entity.nip}.${regonLine}\nE-mail: ${entity.email}` +
        (complete ? "" : "\n\nPowyższe pola są placeholderami do uzupełnienia przed publikacją sklepu."),
    },
    {
      title: "Sklep",
      body: `Nazwa handlowa: ${tenant.name}. Domena: ${tenant.domain}.${
        sellsPetProducts(tenant)
          ? " Oferta: akcesoria dla psów i kotów (sklep internetowy, sprzedaż na odległość na terenie Polski i UE)."
          : ""
      }`,
    },
    {
      title: "Informacja prawna",
      body:
        "Niniejsza strona ma charakter informacyjny i nie stanowi porady prawnej." +
        (complete ? "" : " Przed uruchomieniem sprzedaży na żywo uzupełnij dane podmiotu, zweryfikuj wymogi KSeF / VAT i ewentualne rejestracje, jeśli dotyczą Twojej działalności."),
    },
  ];
  return sections;
}

function impressumSectionsEn(tenant: Tenant): LegalSection[] {
  const entity = legalEntity(tenant, false);
  const complete = sellerComplete(tenant);
  return [
    {
      title: complete ? "Seller information" : "Seller information (draft)",
      body: `${entity.businessName}\n${entity.address}\nTax ID: ${entity.nip}\nEmail: ${entity.email}${complete ? "" : "\n\nReplace placeholders before go-live."}`,
    },
    {
      title: "Store",
      body: `${tenant.name} · ${tenant.domain}`,
    },
  ];
}

export function impressumSections(tenant: Tenant): LegalSection[] {
  return isPolishLegal(tenant) ? impressumSectionsPl(tenant) : impressumSectionsEn(tenant);
}

export type LegalPageId = "privacy" | "terms" | "refund" | "cookie" | "impressum";

export function legalPageTitle(tenant: Tenant, page: LegalPageId): string {
  if (!isPolishLegal(tenant)) {
    if (page === "privacy") return "Privacy Policy";
    if (page === "terms") return "Terms of Service";
    if (page === "refund") return "Refund Policy";
    if (page === "cookie") return "Cookie Policy";
    return "Seller information";
  }
  if (page === "privacy") return "Polityka prywatności";
  if (page === "terms") return "Regulamin sklepu";
  if (page === "refund") return "Polityka zwrotów i reklamacji";
  if (page === "cookie") return "Polityka cookies";
  return "Dane sprzedawcy";
}

export type FooterLegalLink = { href: string; label: string };

export function footerLegalLinks(tenant: Tenant): FooterLegalLink[] {
  if (isPolishLegal(tenant)) {
    return [
      { href: "/privacy-policy", label: "Prywatność" },
      { href: "/cookie-policy", label: "Cookies" },
      { href: "/terms-of-service", label: "Regulamin" },
      { href: "/refund-policy", label: "Zwroty" },
      { href: "/impressum", label: "Dane sprzedawcy" },
    ];
  }
  return [
    { href: "/privacy-policy", label: "Privacy" },
    { href: "/cookie-policy", label: "Cookies" },
    { href: "/terms-of-service", label: "Terms" },
    { href: "/refund-policy", label: "Refunds" },
    { href: "/impressum", label: "Seller info" },
  ];
}
