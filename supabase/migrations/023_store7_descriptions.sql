-- store7 (Kalmo): pełne opisy produktów. Tylko fakty z karty dostawcy (CJ); bez dostawy i zwrotów (strona produktu pokazuje je
-- przy przycisku), bez opinii, liczb spoza karty i innych wariantów. Tenant po slugu 'store7', produkt po początku tytułu.
-- Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Kompaktowy, dwustronny organizer z materiału PU na długopisy i drobne przybory biurkowe. Sprzedawany wariant jest biały, jednokolorowy, w kwadratowym kształcie.

Według karty dostawcy: wymiary 18 × 8 × 5 cm (dł. × szer. × wys.), waga 46 g, materiał PU o średniej twardości.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store7'
  AND p.title ILIKE 'Biały kompaktowy organizer PU%';

UPDATE public.products p
SET description = $d$Pojemnik na długopisy i inne przybory biurkowe z obrotem o 360 stopni i dużą pojemnością. Sprzedawany wariant jest biały, w osobnym opakowaniu.

Według karty dostawcy: wymiary 13 × 12 × 12 cm (dł. × szer. × wys.), waga 120 g, materiał: plastik (PP). W zestawie: 1 organizer.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store7'
  AND p.title ILIKE 'Obrotowy organizer na długopisy%';

UPDATE public.products p
SET description = $d$Duże białe pudełko z plastiku na drobiazgi na biurku: przybory papiernicze, pilot, telefon czy kosmetyki. Sprzedawca podaje, że ma kratkowy wzór.

Według karty dostawcy: wymiary 30 × 14 × 18 cm (dł. × szer. × wys.), waga 695 g, materiał: plastik. Sprzedawca podaje pojemność 2 l. W zestawie: 1 pudełko.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store7'
  AND p.title ILIKE 'Duże białe pudełko%';
