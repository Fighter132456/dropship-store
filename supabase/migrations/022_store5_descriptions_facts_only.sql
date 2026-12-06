-- store5 (Glina): poprawka opisów z 021. Tylko fakty z karty dostawcy; bez powtarzania dostawy (strona produktu pokazuje ją
-- przy przycisku), bez własnych zastrzeżeń i bez zawartości zestawu, której karta nie podaje. Tenant po slugu 'store5',
-- produkt po początku tytułu. Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Ceramiczny kubek do kawy w stylu retro, o pojemności 200 ml. Sprzedawany wariant to niebieski, wypalany kubek.

Według karty dostawcy: średnica 9,3 cm, wysokość 11 cm, waga 420 g.

W zestawie: 1 kubek ceramiczny.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store5'
  AND p.title ILIKE 'Ceramiczny kubek do kawy%';

UPDATE public.products p
SET description = $d$Filiżanka 300 ml w stylu afternoon tea. Sprzedawany wariant jest różowy, w prostym stylu.

W komplecie według karty dostawcy: filiżanka, talerzyk i łyżeczka. Według karty dostawcy waga: 590 g.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store5'
  AND p.title ILIKE 'Ceramiczna filiżanka do kawy%';

UPDATE public.products p
SET description = $d$Kubek z kamionki w stylu retro, 201–300 ml. W katalogu dostawcy opisany jako ręcznie robiony.

Waga według karty dostawcy: 393 g.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store5'
  AND p.title ILIKE 'Retro kubek ceramiczny%';
