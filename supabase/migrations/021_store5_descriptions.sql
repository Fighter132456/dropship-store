-- store5 (Glina): pełne opisy trzech produktów, tylko z faktów z karty dostawcy (pojemność, wymiary, waga, materiał, zawartość zestawu).
-- Bez opinii, liczb sprzedaży i danych producenta. Tenant wybierany po slugu 'store5', produkt po początku tytułu.
-- Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Ceramiczny kubek do kawy w stylu retro, o pojemności 200 ml. Sprzedawany wariant ma niebieską, wypalaną glazurę.

Wymiary według karty dostawcy: średnica 9,3 cm, wysokość 11 cm. Waga: 420 g.

W zestawie: 1 kubek ceramiczny.

Dostawa: 4–9 dni.

Kolor na zdjęciach może nieznacznie różnić się od rzeczywistego.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store5'
  AND p.title ILIKE 'Ceramiczny kubek do kawy%';

UPDATE public.products p
SET description = $d$Ceramiczna filiżanka do kawy w stylu afternoon tea, o pojemności 300 ml. Sprzedawany wariant jest różowy, w prostym stylu z lekkim akcentem luksusu.

Według opisu sprzedawcy w komplecie jest: filiżanka, talerzyk i łyżeczka.

Dostawa: 4–9 dni.

Kolor na zdjęciach może nieznacznie różnić się od rzeczywistego.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store5'
  AND p.title ILIKE 'Ceramiczna filiżanka do kawy%';

UPDATE public.products p
SET description = $d$Kubek z kamionki (stoneware) w stylu retro, w katalogu opisany jako ręcznie robiony. Styl japoński, pojemność w przedziale 201–300 ml.

Wymiary według karty dostawcy: 10 × 8 × 8 cm. Waga: 393 g.

W zestawie: 1 kubek.

Dostawa: 4–9 dni.

Ponieważ kubek jest wykonywany ręcznie, kształt i glazura mogą się nieznacznie różnić między egzemplarzami. Kolor na zdjęciach może różnić się od rzeczywistego.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store5'
  AND p.title ILIKE 'Retro kubek ceramiczny%';
