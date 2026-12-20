-- store13 (Puco): pełne opisy w StoryBrand (kupujący, jego potrzeba, rozwiązanie, co dostaje, stawka).
-- Tylko fakty z karty CJ sprzedawanego wariantu; bez dostawy i zwrotów (pokazuje je strona produktu), bez opinii i obietnic efektu.
-- Tenant po slugu 'store13', produkt po początku tytułu. Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Chcesz, żeby Twoje buty wyglądały dobrze i były czyste. Ta miękka szczotka jest do tego przeznaczona.

To jest miękka szczotka do butów z plastiku, w kolorze szarym z białym. Ma 20 × 8 × 6 cm i waży 128 g. Bierzesz ją do ręki i czyścisz nią buty.

Dostajesz jedną szczotkę. Bez własnej szczotki do butów sam szukasz czegoś, czym je przeczyścisz.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store13'
  AND p.title ILIKE 'Miękka szczotka do butów%';

UPDATE public.products p
SET description = $d$Chcesz przetrzeć buty i nie szukać do tego niczego innego. Do tego służą gąbki nano do butów.

Gąbki są z melaminy, a każda z nich to osobna sztuka do przecierania butów.

Dostajesz 20 gąbek nano do butów, zapakowanych w dwa woreczki po 10 sztuk. Paczka mierzy 20 × 15 × 5 cm i waży 380 g. Bez nich sam wybierasz, czym przetrzeć buty.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store13'
  AND p.title ILIKE 'Gąbki nano do czyszczenia butów%';

UPDATE public.products p
SET description = $d$Chcesz, żeby Twoje buty pachniały świeżej. Do tego są kulki do butów, które usuwają zapach.

Każda kulka ma zapach zielonej herbaty. Skręcasz ją, żeby ją otworzyć i uruchomić, i wkładasz do buta. Kulki są białe.

Dostajesz 12 kulek. Zestaw mierzy 16 × 4 × 4 cm i waży 60 g. Bez nich sam szukasz sposobu, żeby odświeżyć buty.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store13'
  AND p.title ILIKE 'Kulki do odświeżania butów%';

UPDATE public.products p
SET description = $d$Na ubraniu zostają kłaczki i sierść zwierząt. Chcesz je z niego zebrać.

To jest rolka żelowa, którą możesz używać wielokrotnie. Rolkę możesz opłukać wodą. Jest z ABS i poliuretanu, mierzy 8,8 × 8,8 × 8,8 cm i waży 134 g.

Dostajesz jedną rolkę żelową do ubrań. Bez niej sam wymyślasz, czym zebrać sierść z ubrania.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store13'
  AND p.title ILIKE 'Rolka żelowa do ubrań%';
