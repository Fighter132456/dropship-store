-- store2 (PawNest): opis szelek CJ-DD96E0A5255B. Usunięto wagę 220 g, której nie ma w danych CJ,
-- i podano zakres rozmiaru L z danych dostawcy (65–80 cm) zamiast twierdzenia, że brak danych o rozmiarze.
-- Tenant wybierany tylko po slugu 'store2'. Idempotentne: warunek LIKE przestaje pasować po zmianie.
-- Nie zmienia cen, widoczności, zdjęć ani innych produktów.

UPDATE public.products p
SET description = $d$Proste czarne szelki dla psa z nylonu, rozmiar L.

Rozmiar L według danych dostawcy to 65–80 cm. Jeśli nie masz pewności, który rozmiar wybrać dla swojego psa, napisz do nas przed zakupem.

Wysyłka z Chin, czas dostawy 4–9 dni. Zwrot w ciągu 14 dni.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id
  AND t.slug = 'store2'
  AND p.sku = 'CJ-DD96E0A5255B'
  AND p.description LIKE '%Waga produktu: 220 g%';
