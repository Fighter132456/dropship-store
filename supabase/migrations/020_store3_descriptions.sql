-- store3 (Kreska): pełne opisy dwóch plików do pobrania, tylko z faktów o plikach (strony, części, liczba kopii).
-- Bez dostawy, producenta i opinii. Tenant wybierany po slugu 'store3', produkt po początku tytułu. Nie zmienia cen,
-- widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Budżet remontu do wydrukowania i wypełniania długopisem, pokój po pokoju. Gotowy PDF w formacie A4: 25 stron z okładką i spisem.

Wypełniasz go sam. Ustawiasz kwotę rezerwy, wpisujesz plan i wydatki dla każdego pomieszczenia (przedpokój, łazienka, kuchnia, pokój i kolejne wolne pola) i zapisujesz każdą zaliczkę oraz ratę dla ekipy lub sklepu, z datą i kwotą.

W pliku znajdziesz:
• Jak korzystać z pliku i ustawienie rezerwy,
• tabelę pokoi z kolumnami zaplanowano, wydano i różnica,
• rejestr płatności: data, odbiorca, opis etapu, kwota, zapłacono i numer faktury lub paragonu (6 kopii),
• listę zakupów materiałów i wyposażenia z polami na cenę i sklep (6 kopii),
• kartę pokoju: plan, płatności i zakupy (8 kopii),
• podsumowanie budżetu, w którym widać różnicę między planem a faktycznymi wydatkami.

Drukujesz i pracujesz długopisem, bez programu.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store3'
  AND p.title ILIKE 'Budżet remontu%';

UPDATE public.products p
SET description = $d$Karty odbioru prac do odhaczenia na miejscu, dla każdego zakresu remontu. Gotowy PDF w formacie A4: 47 stron z okładką i spisem.

Przy każdej pozycji stawiasz znak tak, nie albo do poprawy. Przy niezgodności wpisujesz, co trzeba poprawić i do kiedy. Na końcu są pola na datę, uwagi i podpisy obu stron.

W pliku znajdziesz:
• Jak używać kart i co przygotować przed odbiorem (miejsce na zapis ustaleń z umowy lub zlecenia),
• karty: elektryki (gniazdka, włączniki, oświetlenie), hydrauliki, tynków i gładzi, malowania, podłóg i listew, stolarki okiennej i drzwiowej oraz łazienki, każdą w 6 kopiach,
• rejestr poprawek,
• podpisy i uwagi końcowe.

Plik nie jest oficjalnym dokumentem odbioru ani poradą techniczną. To lista rzeczy do sprawdzenia i zapisania na miejscu, zgodna z tym, co ustaliliście z wykonawcą.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store3'
  AND p.title ILIKE 'Karty odbioru%';
