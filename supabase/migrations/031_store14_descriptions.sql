-- store14 (Kubik): pełne opisy w StoryBrand (kupujący, jego potrzeba, rozwiązanie, co dostaje, stawka).
-- Tylko fakty z karty CJ sprzedawanego wariantu; bez dostawy i zwrotów (pokazuje je strona produktu), bez opinii i obietnic efektu.
-- Tenant po slugu 'store14', produkt po początku tytułu. Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Masz kable, ładowarki i inne drobne akcesoria elektroniczne. Chcesz mieć je w jednym miejscu.

To szara torba z dwiema warstwami przegród w środku. W górnej mieszczą się małe rzeczy, jak kable i ładowarki. W dolnej większe, jak adaptery i dyski zewnętrzne. Wyściełane przegrody możesz przestawiać. Materiał jest wodoodporny, a torbę zamykasz zamkiem i niesiesz za uchwyt.

Dostajesz jedną torbę o wymiarach 27 × 20 × 10 cm. Waży 270 g. Bez niej układasz każdy kabel i akcesorium sam, osobno.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store14'
  AND p.title ILIKE 'Szara wodoodporna torba na kable%';

UPDATE public.products p
SET description = $d$Pakujesz walizkę i chcesz wiedzieć, gdzie leży każda rzecz. Do tego służą organizery do walizki.

To komplet 8 pokrowców na ubrania, bieliznę, buty, skarpety i kosmetyki. Materiał jest wodoodporny i chroni przed kurzem. Puste organizery składasz w niewielkie bloki.

Dostajesz 8 organizerów. Całość waży 480 g. Bez nich układasz wszystko w walizce sam od zera.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store14'
  AND p.title ILIKE 'Organizery do walizki%';

UPDATE public.products p
SET description = $d$Wyjeżdżasz i chcesz mieć kosmetyki w jednym miejscu. Ta kosmetyczka ma na to cztery osobne komory na zamek.

To czarna kosmetyczka z wodoodpornego nylonu. Możesz ją powiesić na metalowym haczyku, który obraca się o 360 stopni. Butelki stoją w niej pionowo. Składasz ją, kiedy jej nie używasz.

Dostajesz jedną kosmetyczkę o wymiarach 25 × 17 × 10 cm. Waży 200 g. Bez niej układasz swoje kosmetyki sam, osobno.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store14'
  AND p.title ILIKE 'Wisząca kosmetyczka%';

UPDATE public.products p
SET description = $d$Zabierasz buty i nie chcesz ich mieszać z resztą rzeczy. Ta torba ma na nie osobną przegrodę.

To czarna torba z podziałem na część mokrą i suchą. Buty trafiają do własnej przegrody, a reszta rzeczy do drugiej. Torba jest z tkaniny, a jej podszewka z poliestru.

Dostajesz jedną torbę o wymiarach 26 × 42 × 3 cm. Waży 548 g. Bez niej sam układasz buty tak, żeby nie leżały razem z resztą.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store14'
  AND p.title ILIKE 'Czarna torba z osobną przegrodą%';
