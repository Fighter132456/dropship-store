-- store10 (Tork): opisy w StoryBrand (kupujący, jego potrzeba, rozwiązanie, co dostaje). Zastępuje teksty z 025.
-- Tylko fakty z karty CJ sprzedawanego wariantu; bez dostawy i zwrotów (pokazuje je strona produktu), bez opinii i obietnic efektu.
-- Tenant po slugu 'store10', produkt po początku tytułu. Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Chcesz otworzyć telefon, zegarek albo okulary, a śruba ma łeb, do którego nie masz końcówki. Łby bywają różne i każdy wymaga własnej końcówki.

W tym zestawie masz końcówki do wielu rodzajów łbów w jednym pudełku: krzyżakowe, płaskie, pięcioramienne, Torx, sześciokątne, trójkątne, U i Y. Dobierasz tę, która pasuje do śruby. Zestaw jest magnetyczny.

Dostajesz 115 elementów: 91 końcówek z metalu odpornego na rdzę oraz akcesoria do drobnych napraw komputerów, laptopów, telefonów, zegarków i okularów. Zestaw mierzy 16 × 11 × 5,5 cm i waży 500 g.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store10'
  AND p.title ILIKE '115 w 1%';

UPDATE public.products p
SET description = $d$Do drobnych napraw potrzebujesz małego wkrętaka, który kręci śrubę za Ciebie.

Ten wkrętak elektryczny obraca końcówką z prędkością 170 obrotów na minutę. Moment obrotowy wynosi 3 kg·cm w trybie elektrycznym i 30 kg·cm przy pracy ręcznej. Ładujesz go przez port USB-C, a pełne ładowanie trwa 2–3 godziny. Jedno ładowanie wystarcza na ponad 500 śrub M2 × 5.

Dostajesz wkrętak z prostym trzonem, w obudowie z aluminium i stali, z 26 akcesoriami. Końcówki mają trzonek 4 mm. Całość mierzy 20,5 × 7,2 × 3,7 cm i waży 238 g.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store10'
  AND p.title ILIKE 'Mały wkrętak elektryczny%';
