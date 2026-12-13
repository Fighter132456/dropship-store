-- store10 (Tork): pełne opisy produktów w trzech krótkich akapitach (problem, rozwiązanie, co dostajesz).
-- Tylko fakty z karty CJ; bez dostawy i zwrotów (pokazuje je strona produktu), bez opinii i obietnic efektu.
-- Tenant po slugu 'store10', produkt po początku tytułu. Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Śruby w małym sprzęcie, na przykład w okularach, zegarku czy telefonie, są drobne i mają różne łby. Zwykły śrubokręt z szuflady do nich nie pasuje. Szukanie właściwej końcówki zabiera więcej czasu niż sama naprawa.

W tym zestawie wszystkie końcówki masz w jednym pudełku. Są krzyżakowe, płaskie, pięcioramienne, Torx, sześciokątne, trójkątne, U i Y. Wybierasz tę, która pasuje do łba śruby, i zaczynasz. Zestaw jest magnetyczny.

Dostajesz zestaw 115 elementów: 91 końcówek z metalu odpornego na rdzę oraz akcesoria do drobnych napraw. Całość mieści się w pudełku 16 × 11 × 5,5 cm i waży 500 g.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store10'
  AND p.title ILIKE '115 w 1%';

UPDATE public.products p
SET description = $d$Gdy śrub jest kilka albo kilkanaście, kręcenie każdej ręką trwa. Duża wkrętarka do małych śrub się nie nadaje.

Ten mały wkrętak elektryczny kręci za Ciebie: 170 obrotów na minutę przy momencie 3 kg·cm. Gdy śruba stawia opór, dokręcasz ją ręcznie, do 30 kg·cm. Ładujesz go przez port USB-C, a pełne ładowanie trwa około 2–3 godzin. Według sprzedawcy jedno ładowanie wystarcza na ponad 500 śrub M2×5.

Dostajesz wkrętak w wersji z prostym trzonem, w obudowie z aluminium i stali, oraz 26 akcesoriów. Końcówki mają trzonek 4 mm. Zestaw mierzy 20,5 × 7,2 × 3,7 cm i waży 238 g.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store10'
  AND p.title ILIKE 'Mały wkrętak elektryczny%';

UPDATE public.products p
SET description = $d$Niektóre śruby mają łeb w kształcie trójkąta. Zwykła końcówka krzyżakowa ani płaska ich nie obróci.

Ten komplet to pięć końcówek trójkątnych w rozmiarach 1,8; 2,0; 2,3; 2,7 i 3,0 mm. Dobierasz rozmiar do śruby i wkładasz końcówkę do wkrętaka elektrycznego. Końcówki są magnetyczne, więc łatwiej utrzymać na nich śrubę przy wkręcaniu.

Dostajesz 5 końcówek trójkątnych o długości 50 mm, ze stali stopowej S2 z niklowaną powierzchnią. Przed zakupem sprawdź, czy uchwyt Twojego wkrętaka przyjmie taką końcówkę.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store10'
  AND p.title ILIKE 'Końcówki trójkątne%';
