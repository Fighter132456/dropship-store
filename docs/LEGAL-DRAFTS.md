# Legal pages — drafts for owner review (PL + EN)

**DRAFT, NOT LEGAL ADVICE.** Prepared by legal_advisor under `eu-store-legal-pl` (rules status checked 2026-11-29). The owner or a lawyer must review every text before publishing. Nothing here states that the store is compliant. Nothing is published by the agent.

## Handoff to store_engineer

- Text source stays `src/lib/legal-content.ts`. Everything per tenant comes from `Tenant` (`name`, `domain`, `theme_json`), never from a slug. Remove `tenant.slug === "store2"` from `isPolishLegal` (use `copy.locale === "pl"` only; set the locale in store2 theme data instead) and the hard-coded "PawNest", "store2" and "akcesoria dla psów i kotów" strings.
- Tokens used below:
  - `{name}` = tenant.name, `{domain}` = tenant.domain
  - `{email}` = support email
  - `{seller}`, `{seller_address}`, `{nip}` = `legal_entity.*` (existing fallback `[DO UZUPEŁNIENIA PRZED PUBLIKACJĄ]` stays; do NOT touch the impressum placeholders)
  - `{returns_address}` = NEW optional `legal_entity.returns_address`, fallback `[FILL: adres zwrotów / returns address]`
  - `{returns_days}` = `theme_json.returns_days ?? 14`. Keep it at 14 in the text for consumers (the legal minimum); do not let it go below 14.
  - `{ship_note}` = `shipping.display_pl` (existing). Fallback must be a real range, e.g. `[FILL: czas dostawy, np. 10–20 dni roboczych]`.
- Keep the "Draft for pre-launch review" label in `LegalDocument` as is.
- Remove the old ODR text if any is added by tenants (the current code has none).
- Fix in code: privacy "Odbiorcy" says data is "mainly processed in EU" and the EN refund text says "14 business days" to answer and "5–10 business days" for refunds. Both are replaced below (refund within 14 days is the legal limit).

---

## 1. Polityka prywatności (PL)

**Administrator danych.** Administratorem jest {seller}, {seller_address}, NIP {nip} (dane sprzedawcy: /impressum). Sklep: {name}, {domain}. Kontakt w sprawach danych osobowych: {email}.

**Jakie dane przetwarzamy i po co.**
- Zamówienie i umowa: imię i nazwisko, adres dostawy, e-mail, telefon (jeśli wymagany przez przewoźnika), pozycje zamówienia, kwoty. Podstawa: art. 6 ust. 1 lit. b RODO (umowa).
- Płatność: dane karty trafiają do Stripe, nie przechowujemy numeru karty. Podstawa: art. 6 ust. 1 lit. b RODO.
- Księgowość i podatki: faktury i dokumenty zamówień. Podstawa: art. 6 ust. 1 lit. c RODO (obowiązek prawny).
- Obsługa zgłoszeń, zwrotów, reklamacji, e-maile transakcyjne i korespondencja. Podstawa: art. 6 ust. 1 lit. b i f RODO.
- Bezpieczeństwo, zapobieganie nadużyciom, logi techniczne, monitorowanie błędów (Sentry). Podstawa: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes).
- Statystyka odwiedzin (Umami, bez plików cookie, zagregowana). Podstawa: art. 6 ust. 1 lit. f RODO. [FILL: potwierdzić, czy Umami zapisuje adres IP lub identyfikator urządzenia w wybranej konfiguracji]
- Dochodzenie lub obrona roszczeń. Podstawa: art. 6 ust. 1 lit. f RODO.

**Odbiorcy (kategorie).**
- Stripe Payments Europe, Ltd. / Stripe, Inc. — płatności.
- Supabase — baza danych zamówień. [FILL: region projektu Supabase]
- Vercel Inc. — hosting aplikacji.
- CJ Dropshipping (dostawca towaru i realizacji wysyłki) — otrzymuje dane potrzebne do dostawy: imię i nazwisko, adres, telefon, e-mail. [FILL: nazwa i adres podmiotu CJ właściwego dla zamówień]
- Firmy kurierskie i pocztowe wybrane przez dostawcę.
- Resend — wysyłka e-maili transakcyjnych. [FILL: potwierdzić, że Resend jest używany; w kodzie sklepu nie znaleziono integracji]
- Sentry (Functional Software, Inc.) — raporty błędów przeglądarki, jeśli włączone.
- Umami — statystyka odwiedzin. [FILL: Umami własny hosting czy Umami Cloud]
- Doradcy księgowi i prawni. [FILL: biuro rachunkowe]

**Przekazywanie poza EOG.** Stripe, Vercel, Sentry, Resend i Supabase mogą przetwarzać dane poza EOG (w tym w USA) na podstawie standardowych klauzul umownych lub decyzji o adekwatności (EU-US Data Privacy Framework), jeśli dany podmiot z niego korzysta. Dostawca towaru (CJ Dropshipping) i jego przewoźnicy działają w Chinach lub innych krajach spoza EOG, gdzie nie ma decyzji o adekwatności: dane adresowe są tam przekazywane, aby dostarczyć zamówiony towar (art. 49 ust. 1 lit. b RODO — niezbędność do wykonania umowy). [FILL: potwierdzić z prawnikiem podstawę transferu do Chin]

**Okres przechowywania.** Dane zamówień i dokumentów księgowych: 5 lat od końca roku podatkowego [FILL: potwierdzić z księgowym]. Korespondencja i reklamacje: do upływu przedawnienia roszczeń. Logi techniczne i raporty błędów: [FILL: okres, np. 90 dni]. Statystyka Umami: dane zagregowane [FILL: okres].

**Twoje prawa.** Dostęp, sprostowanie, usunięcie, ograniczenie przetwarzania, przenoszenie danych, sprzeciw wobec przetwarzania opartego na prawnie uzasadnionym interesie, cofnięcie zgody (jeśli była podstawą) bez wpływu na wcześniejsze przetwarzanie. Napisz na {email}. Podanie danych jest dobrowolne, ale potrzebne do złożenia i realizacji zamówienia. Nie podejmujemy decyzji w sposób wyłącznie zautomatyzowany ani nie profilujemy.

**Skarga.** Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa.

**Cookies.** Zobacz /cookie-policy.

## 1. Privacy policy (EN)

**Controller.** {seller}, {seller_address}, tax ID {nip} (seller details: /impressum). Store: {name}, {domain}. Data protection contact: {email}.

**What we process and why.** Orders and contract (name, delivery address, e-mail, phone if the carrier needs it, items, amounts) — GDPR art. 6(1)(b). Payment — card data goes to Stripe; we do not store card numbers — art. 6(1)(b). Accounting and tax records — art. 6(1)(c). Support, returns, complaints, transactional e-mail — art. 6(1)(b), (f). Security, abuse prevention, technical logs, error monitoring (Sentry) — art. 6(1)(f). Cookieless aggregated visit statistics (Umami) — art. 6(1)(f) [FILL: confirm whether Umami stores IP or a device identifier in our setup]. Establishing or defending legal claims — art. 6(1)(f).

**Recipients (categories).** Stripe (payments); Supabase (order database) [FILL: region]; Vercel (hosting); CJ Dropshipping (supplier and fulfilment, receives name, address, phone, e-mail to deliver the order) [FILL: CJ entity name and address]; couriers and postal operators; Resend (transactional e-mail) [FILL: confirm it is used; no integration found in the code]; Sentry (browser error reports, if enabled); Umami (statistics) [FILL: self-hosted or Umami Cloud]; accountants and legal advisers [FILL].

**Transfers outside the EEA.** Some providers (Stripe, Vercel, Sentry, Resend, Supabase) may process data outside the EEA, including the USA, under standard contractual clauses or the EU-US Data Privacy Framework where the provider uses it. The supplier and its couriers operate in China or other non-EEA countries without an adequacy decision; address data is sent there to deliver the item you ordered (GDPR art. 49(1)(b)). [FILL: confirm the transfer basis for China with a lawyer]

**Retention.** Order and accounting records: 5 years from the end of the tax year [FILL: confirm with accountant]. Correspondence and complaints: until claims expire. Technical logs and error reports: [FILL: period]. Umami: aggregated [FILL: period].

**Your rights.** Access, rectification, erasure, restriction, portability, objection to processing based on legitimate interest, withdrawal of consent where used. Write to {email}. Providing data is voluntary but needed to place and fulfil an order. No solely automated decisions or profiling.

**Complaint.** You may complain to the Polish data protection authority (Prezes UODO, ul. Stawki 2, 00-193 Warszawa) or the authority in your EU country.

---

## 2. Regulamin sklepu (PL)

**1. Sprzedawca.** {seller}, {seller_address}, NIP {nip}, e-mail {email}, telefon [FILL: telefon]. Sklep: {name}, {domain}. Umowa sprzedaży jest zawierana na odległość.

**2. Zamawianie.** Złożenie zamówienia wymaga wybrania produktów i przejścia do płatności. Przycisk składający zamówienie jest oznaczony informacją o obowiązku zapłaty. Umowa zostaje zawarta, gdy potwierdzimy zamówienie e-mailem [FILL: potwierdzić moment zawarcia umowy w procesie sklepu]. Przed zapłatą widzisz produkty, cenę z podatkami, koszt dostawy i łączną kwotę.

**3. Ceny i płatność.** Ceny są podane w [FILL: waluta] z podatkiem VAT [FILL: stawka lub informacja o braku VAT przed rejestracją]. Płatność kartą i innymi metodami dostępnymi w Stripe Checkout. Jeśli obniżamy cenę, podajemy też najniższą cenę z 30 dni przed obniżką. Zastrzegamy anulowanie zamówienia przy oczywistym błędzie ceny; zwrócimy wtedy całą zapłaconą kwotę. [FILL: potwierdzić z prawnikiem skuteczność tej klauzuli wobec konsumentów]

**4. Dostawa.** {ship_note} Towar wysyła nasz dostawca (CJ Dropshipping), zwykle z magazynu poza Polską. Numer przesyłki wysyłamy e-mailem, gdy jest dostępny. Koszt dostawy jest podany przed zapłatą. Ryzyko utraty lub uszkodzenia towaru w transporcie ponosi sprzedawca do wydania towaru konsumentowi. Dostawa poza Polską może wiązać się z cłem lub podatkiem w kraju odbiorcy [FILL: zasady VAT/OSS i opłat].

**5. Informacje o produktach.** Na stronie produktu podajemy producenta (nazwa i adres) oraz, jeśli producent ma siedzibę poza UE, podmiot odpowiedzialny w UE (nazwa, adres pocztowy, e-mail), a także ostrzeżenia i informacje o bezpieczeństwie po polsku. Uzupełniane per produkt z `product_safety`. Jeśli brak tych danych, produkt nie powinien być sprzedawany [FILL: decyzja właściciela].

**6. Odstąpienie od umowy.** Konsument ma 14 dni na odstąpienie bez podania przyczyny. Szczegóły, wzór formularza i adres zwrotów: /refund-policy.

**7. Reklamacje (niezgodność towaru z umową).** Odpowiadamy za niezgodność towaru z umową przez 2 lata od jego wydania. Konsument żąda w pierwszej kolejności naprawy lub wymiany. Gdy to niemożliwe, nieproporcjonalnie kosztowne lub nieskuteczne, może żądać obniżenia ceny albo odstąpić od umowy (nie dotyczy niezgodności nieistotnej). Reklamację zgłoś na {email} z numerem zamówienia, opisem i zdjęciami; odpowiadamy w ciągu 14 dni. Adres do odesłania towaru reklamowanego: {returns_address}. Koszt odesłania reklamowanego towaru ponosi sprzedawca. [FILL: potwierdzić z prawnikiem aktualne brzmienie przepisów rozdziału 5a UPK]

**8. Produkty dla zwierząt.** Używaj akcesoriów zgodnie z instrukcją producenta i pod nadzorem opiekuna. Produkty nie zastępują porady weterynaryjnej. Urządzenia z aplikacją lub GPS mogą wymagać osobnej subskrypcji u producenta; informujemy o tym w opisie, gdy wiemy. [FILL: dostosować do oferty tenanta; ten punkt pokazywać tylko dla sklepów z akcesoriami dla zwierząt, np. przez pole tenanta]

**9. Pozasądowe rozwiązywanie sporów.** Konsument może skorzystać z mediacji, sądu polubownego konsumenckiego lub pomocy powiatowego (miejskiego) rzecznika konsumentów i UOKiK (uokik.gov.pl). Platforma ODR Komisji Europejskiej została zamknięta 20.07.2025 i nie jest już dostępna.

**10. Dane osobowe i cookies.** /privacy-policy, /cookie-policy.

**11. Postanowienia końcowe.** Prawo polskie, z zachowaniem bezwzględnie obowiązujących przepisów kraju zamieszkania konsumenta. Regulamin nie ogranicza praw konsumenta. Ograniczenia odpowiedzialności sprzedawcy nie stosujemy wobec konsumenta w zakresie, w jakim przepisy to wykluczają. [FILL: usunąć obecną klauzulę "odpowiedzialność do wartości zamówienia", jeśli prawnik uzna ją za niedozwoloną wobec konsumentów]

## 2. Terms of service (EN)

**1. Seller.** {seller}, {seller_address}, tax ID {nip}, e-mail {email}, phone [FILL]. Store: {name}, {domain}. Contracts are concluded at a distance.

**2. Ordering.** Choose products and proceed to payment. The order button states the obligation to pay. The contract is concluded when we confirm the order by e-mail [FILL: confirm the moment in the store flow]. Before paying you see the items, the total price with taxes, delivery cost and total.

**3. Prices and payment.** Prices are in [FILL: currency] including VAT [FILL: rate, or a statement if not yet VAT-registered]. Payment through Stripe Checkout. When we show a price reduction we also show the lowest price in the 30 days before it. We may cancel an order with an obvious pricing error and will refund everything paid. [FILL: lawyer to confirm this clause against consumers]

**4. Delivery.** {ship_note} Goods are shipped by our supplier (CJ Dropshipping), usually from outside the EU. We send a tracking number by e-mail when available. Delivery cost is shown before payment. The seller bears the risk of loss or damage in transit until delivery to the consumer. Customs or taxes may apply outside the EU [FILL: VAT/OSS and fees].

**5. Product information.** Each product page shows the manufacturer (name and address) and, if the manufacturer is outside the EU, an EU responsible person (name, postal address, e-mail), plus warnings and safety information in the buyer's language, filled from `product_safety`. [FILL: owner decides not to sell products without this data]

**6. Withdrawal.** Consumers have 14 days to withdraw without giving a reason. Details, model form and returns address: /refund-policy.

**7. Complaints (lack of conformity).** The seller is liable for lack of conformity for 2 years from delivery. The consumer first asks for repair or replacement; if that is impossible, disproportionate or fails, a price reduction or withdrawal (not for minor lack of conformity). Send complaints to {email} with order number, description and photos; we answer within 14 days. Return address for complained goods: {returns_address}. The seller pays the return of complained goods. [FILL: lawyer to confirm current wording]

**8. Pet products.** Use per manufacturer instructions under owner supervision; products do not replace veterinary advice. App or GPS devices may need a separate subscription from the manufacturer. [FILL: show only for pet-accessory tenants]

**9. Out-of-court disputes.** Mediation, consumer arbitration, or help from the municipal consumer ombudsman or UOKiK (uokik.gov.pl). The EU online dispute resolution platform closed on 20 July 2025.

**10. Data and cookies.** /privacy-policy, /cookie-policy.

**11. Final.** Polish law, without removing mandatory consumer protection of your country of residence. Nothing limits consumer rights. [FILL: lawyer to decide whether to drop the "liability limited to order value" clause]

---

## 3. Polityka zwrotów i reklamacji (PL)

**Odstąpienie od umowy (14 dni).** Jako konsument możesz odstąpić od umowy w ciągu {returns_days} dni bez podania przyczyny. Termin biegnie od dnia, w którym Ty lub wskazana przez Ciebie osoba (nie przewoźnik) objęła towar w posiadanie; przy kilku częściach — od ostatniej. Wystarczy wysłać oświadczenie przed końcem terminu.

**Jak odstąpić.** Napisz na {email} (lub list na adres: {seller}, {seller_address}). Możesz użyć wzoru:

> Adresat: {seller}, {seller_address}, {email}.
> Ja, [imię i nazwisko], odstępuję od umowy sprzedaży następujących towarów: [nazwa/SKU], zamówienie nr [numer], zamówione dnia [data], odebrane dnia [data]. Adres: [adres konsumenta]. Data i podpis (tylko w wersji papierowej): [data].

Wzór nie jest obowiązkowy. Potwierdzimy otrzymanie oświadczenia e-mailem. [FILL: przycisk "Odstąp od umowy" w sklepie — patrz lista dla właściciela]

**Adres zwrotów.** Towar odeślij na: {returns_address}. Odeślij niezwłocznie, nie później niż w 14 dni od odstąpienia. Przed odesłaniem skontaktuj się z nami, żeby potwierdzić adres: zamówienia mogą być wysyłane z magazynu dostawcy, a adres zwrotów może się różnić od adresu sprzedawcy.

**Koszt zwrotu.** Koszt odesłania towaru ponosi [FILL: konsument / sprzedawca — wybór właściciela; jeśli sprzedawca nie zadeklaruje inaczej, koszt ponosi konsument i musi o tym wiedzieć przed zakupem]. Odpowiadasz za zmniejszenie wartości towaru wynikające z korzystania w sposób wykraczający poza konieczny do stwierdzenia jego charakteru, cech i działania.

**Zwrot pieniędzy.** Zwrócimy wszystkie płatności, w tym koszt najtańszej oferowanej dostawy, w ciągu 14 dni od otrzymania oświadczenia o odstąpieniu, tą samą metodą płatności (Stripe), bez opłat. Możemy wstrzymać zwrot do otrzymania towaru lub dowodu jego odesłania.

**Wyjątki.** Prawo odstąpienia nie przysługuje m.in. dla towarów w zapieczętowanym opakowaniu, które po otwarciu nie nadają się do zwrotu ze względów higienicznych lub ochrony zdrowia, i towarów wykonanych według specyfikacji konsumenta (art. 38 UPK). Dla każdego produktu, do którego wyjątek się odnosi, informuj przed zakupem na stronie produktu. [FILL: lista produktów objętych wyjątkiem]

**Reklamacje.** Odpowiadamy za niezgodność towaru z umową 2 lata od wydania. Zgłoś na {email} z numerem zamówienia, opisem i zdjęciami; odpowiemy w 14 dni. Zasady napraw, wymiany, obniżki ceny i odstąpienia: Regulamin pkt 7. Gwarancja producenta (jeśli jest) nie ogranicza tych praw.

**Spory.** Zobacz Regulamin pkt 9 (rzecznik konsumentów, UOKiK; platforma ODR zamknięta 20.07.2025).

## 3. Refund & returns policy (EN)

**Withdrawal (14 days).** As a consumer you can withdraw within {returns_days} days without giving a reason. The period starts when you, or a person you name (not the carrier), take possession of the goods; for several parcels, the last one. Sending the statement before the deadline is enough.

**How to withdraw.** Write to {email} (or by post: {seller}, {seller_address}). You may use this model form:

> To: {seller}, {seller_address}, {email}.
> I, [name], withdraw from the contract of sale of: [item/SKU], order no. [number], ordered on [date], received on [date]. Address: [consumer address]. Date and signature (paper only): [date].

The form is optional. We confirm receipt by e-mail. [FILL: "withdraw from contract" button in the store, see owner list]

**Returns address.** Send the goods to: {returns_address}. Send them without delay, within 14 days of withdrawing. Please contact us first to confirm the address: orders may ship from the supplier's warehouse and the returns address can differ from the seller address.

**Return cost.** The cost of returning the goods is paid by [FILL: consumer / seller — owner's decision; unless the seller says otherwise the consumer pays and must be told before buying]. You are liable only for loss of value from handling beyond what is needed to check nature, characteristics and function.

**Refund.** We refund all payments, including the cheapest standard delivery we offered, within 14 days of receiving your withdrawal, by the original method (Stripe), free of charge. We may wait until we receive the goods or proof of return.

**Exceptions.** No withdrawal for e.g. sealed goods that cannot be returned for health or hygiene reasons once opened, and goods made to the consumer's specification (UPK art. 38). Mark every such product on its page before purchase. [FILL: list of affected products]

**Complaints.** 2-year liability for lack of conformity from delivery. Write to {email} with order number, description and photos; answer within 14 days. Remedies: Terms section 7. Manufacturer guarantee does not limit these rights.

**Disputes.** Terms section 9 (consumer ombudsman, UOKiK; ODR platform closed 20 July 2025).

---

## 4. Polityka cookies (PL)

**Zasada.** Niezbędne pliki cookie ustawiamy zawsze, bez zgody. Opisujemy je poniżej. Nie używamy cookies reklamowych ani profilujących.

**Niezbędne.** `tenant-id`, `tenant-slug` — rozpoznanie sklepu {name} w systemie wielosklepowym. `cookie-consent` — zapis Twojego wyboru. [FILL: koszyk — potwierdzić, czy koszyk używa cookie czy localStorage, i wpisać nazwę oraz czas życia każdego cookie]

**Płatność.** Stripe Checkout może ustawiać własne pliki cookie potrzebne do bezpiecznej płatności i wykrywania oszustw. Zasady: dokumentacja i polityka prywatności Stripe.

**Statystyka (Umami).** Umami działa bez plików cookie i bez profilowania; zbiera zagregowane odsłony. Nie wymaga zgody na pliki cookie, ale opisujemy ją w /privacy-policy. [FILL: potwierdzić z prawnikiem, że konfiguracja Umami nie zapisuje niczego na urządzeniu]

**Raporty błędów (Sentry).** Jeśli włączone, skrypt Sentry ładowany z sentry-cdn.com wysyła raporty błędów przeglądarki. [FILL: sprawdzić, czy Sentry zapisuje coś na urządzeniu; jeśli tak, wymaga zgody lub uzasadnienia jako niezbędne]

**Zarządzanie.** Usuń pliki cookie w przeglądarce; po usunięciu `cookie-consent` pasek pojawi się ponownie. Pytania: {email}. Przepisy: art. 399 Prawa komunikacji elektronicznej (od 10.11.2024).

## 4. Cookie policy (EN)

**Principle.** Essential cookies are always set, without consent, and described below. No advertising or profiling cookies.

**Essential.** `tenant-id`, `tenant-slug` — identify the {name} store in our multi-store system. `cookie-consent` — stores your choice. [FILL: cart — confirm cookie vs localStorage, and list name and lifetime of every cookie]

**Payment.** Stripe Checkout may set its own cookies for secure payment and fraud detection; see Stripe's documentation and privacy policy.

**Statistics (Umami).** Umami runs without cookies and without profiling; it collects aggregated page views. It needs no cookie consent but is described in /privacy-policy. [FILL: lawyer to confirm our Umami setup stores nothing on the device]

**Error reports (Sentry).** If enabled, a Sentry script from sentry-cdn.com sends browser error reports. [FILL: check whether Sentry stores anything on the device; if so it needs consent or justification as essential]

**Managing.** Delete cookies in your browser; deleting `cookie-consent` shows the banner again. Questions: {email}.

---

## For the owner: open questions and rules with unclear Polish status

1. **Withdrawal button (directive 2023/2673, from 19.06.2026).** Polish implementing law NOT confirmed on 2026-11-29. Recommend building a permanent "withdraw from contract" function with a confirmation step; status: to check.
2. **Green claims (directive 2024/825, EU from 27.09.2026).** Polish start date unclear (2026 or 2027). Treat "eco/green/natural/climate-neutral" as banned now; check product titles and descriptions.
3. **Prawo komunikacji elektronicznej art. 399** (cookies, from 10.11.2024): confirm with a lawyer that Umami (no cookies) and Sentry (CDN script) need no consent in our setup.
4. **VAT / OSS.** Not decided here. Question for your accountant: are you VAT-registered, and do EU B2C sales exceed 10 000 EUR a year (OSS, buyer's-country VAT)? The price text depends on it.
5. **Returns address.** If it stays in China, withdrawal is hard for buyers and this is a known UOKiK complaint. Decide on an EU returns address or a refund-without-return policy. Who pays the return cost: your decision (affects the text).
6. **GPSR.** Every product needs manufacturer name and address, an EU responsible person when the manufacturer is outside the EU, product identifier, picture and warnings in Polish. Fill `product_safety` per tenant/product. Restricted goods (food, supplements, cosmetics, children's toys, battery electronics, medical claims, pet food/health products) need extra marking (CE, INCI, warnings): none of that is filled in here.
7. **Transfers to China (supplier CJ).** Confirm the legal basis (art. 49) and whether CJ has a data processing agreement.
8. **Resend.** Not found in the code. Remove from the privacy text if not used; add the e-mail tool you really use.
9. **Delivery range.** Write a real range (e.g. "10–20 working days"), never "fast delivery".
10. **Limitation of liability clause and order-cancellation clause.** May be treated as unfair against consumers; lawyer to decide.
11. **Omnibus.** The store shows no price reductions today. Before any "promotion" the lowest price from the previous 30 days must be shown (needs data support in the store).
12. **Retention periods, Umami/Sentry storage, Supabase region, CJ entity, Stripe entity, phone number, currency, VAT rate:** all `[FILL]`.
13. **Old ODR link/clause:** none exists in the current code; keep it that way.

Limits: these are drafts for review, not legal advice. Tax treatment, whether a product may be sold and the final wording are decided by you or a lawyer.
