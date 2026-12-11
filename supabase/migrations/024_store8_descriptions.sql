-- store8 (Ranek): pełne opisy produktów. Tylko fakty z karty dostawcy (CJ); bez dostawy i zwrotów (strona produktu pokazuje je
-- przy przycisku), bez opinii, liczb spoza karty i innych wariantów. Tenant po slugu 'store8', produkt po początku tytułu.
-- Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Szklany dzbanek z zestawem filtra do parzenia kawy przelewowej, o pojemności 400 ml. Sprzedawany wariant jest przezroczysty.

Według karty dostawcy: wymiary 20 × 15 × 14 cm (dł. × szer. × wys.), waga 1020 g, materiał: szkło. W zestawie: 1 zestaw do kawy przelewowej.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store8'
  AND p.title ILIKE 'Szklany dzbanek%';

UPDATE public.products p
SET description = $d$Ceramiczny kubek do kawy o pojemności 200 ml, w stylu retro. Sprzedawany wariant ma biały gradient.

Według karty dostawcy: średnica 9,3 cm, wysokość 11 cm, waga 420 g. W zestawie: 1 kubek.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store8'
  AND p.title ILIKE 'Ceramiczny kubek 200 ml%';

UPDATE public.products p
SET description = $d$Ręcznie robiony kubek z kamionki w stylu retro, o pojemności od 201 do 300 ml. Sprzedawany wariant jest czarny.

Według karty dostawcy: wymiary 10 × 8 × 8 cm (dł. × szer. × wys.), waga 393 g, materiał: kamionka.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store8'
  AND p.title ILIKE 'Ręcznie robiony kubek kamionkowy%';
