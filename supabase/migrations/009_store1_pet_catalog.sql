-- store1: niche change to pet accessories (dogs and cats). Tenant looked up by slug only.
-- Idempotent: products upsert on (tenant_id, sku); theme update is a pure jsonb merge.
-- cj_product_id holds the CJ VARIANT vid (order flow sends it to CJ createOrderV2 as vid).
-- products.description holds one text: short line, blank line, long description.

-- 1. Deactivate the old catalog (rows kept: orders may reference them).
UPDATE public.products p
SET active = false,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id
  AND t.slug = 'store1'
  AND p.sku NOT IN (
    'CJ-DA79A64021BF', 'CJ-75275CBF4DBA', 'CJ-512515637248',
    'CJ-148021601500', 'CJ-682755903488'
  )
  AND p.active = true;

-- 2. Insert / refresh the 5 pet products (prices in grosz, PLN incl. VAT).
INSERT INTO public.products (tenant_id, sku, title, description, price_cents, cj_product_id, images_json, active)
SELECT t.id, v.sku, v.title, v.description, v.price_cents, v.cj_product_id, v.images_json, true
FROM public.tenants t
CROSS JOIN (VALUES
  (
    'CJ-DA79A64021BF',
    'Tunel dla kota w kształcie litery S, składany',
    $d$Składany tunel w kształcie litery S dla kota: miejsce do zabawy i schowania.

Tunel w kształcie litery S zamienia fragment podłogi w tor do zabawy. Kot wchodzi z jednej strony, przechodzi przez zakręt i wychodzi z drugiej. Ponieważ zakręt zasłania wnętrze, kot nie widzi od razu wyjścia, a to zachęca go do skradania się i podchodzenia, czyli do naturalnej zabawy w polowanie.

Tunel jest składany. Kiedy go nie używasz, złóż go i odłóż za szafę albo do szafki. Gdy znowu będzie potrzebny, rozłóż go w kilka chwil.

Sprawdzi się u kota, który lubi się chować i łapać zabawki. Postaw tunel w miejscu, w którym kot często przebywa, na przykład przy oknie albo obok kanapy. Wrzuć do środka piłeczkę albo wędkę z piórkiem, żeby zachęcić kota do wejścia. Jeśli w domu mieszka więcej kotów, warto mieć więcej niż jedno miejsce do zabawy.

Przed zamówieniem zmierz miejsce, w którym chcesz go postawić, żeby tunel nie blokował przejścia.

Wysyłka z Chin, czas dostawy 4–9 dni. Zwrot w ciągu 14 dni.$d$,
    11900,
    '1E771322-E4C6-45E5-A477-DA79A64021BF',
    '[{"url": "https://cf.cjdropshipping.com/203208/1928291095377.jpg", "alt": "Tunel dla kota w kształcie litery S, składany"}]'::jsonb
  ),
  (
    'CJ-75275CBF4DBA',
    'Aksamitny tunel dla zwierzaka 25x12',
    $d$Aksamitny tunel dla zwierzaka w wymiarze 25x12: schowek na odpoczynek.

Aksamitny tunel to miejsce, w którym zwierzak może się schować, odpocząć albo po prostu mieć chwilę spokoju. Wymiar 25x12 jest podany w nazwie modelu. Zanim zamówisz, sprawdź, czy tunel zmieści się w miejscu, które masz na myśli. Zmierz wolną przestrzeń na podłodze, na kanapie albo przy legowisku.

Tunel może się przydać w domu, w którym mieszka kilka zwierzaków, bo każdy może mieć swój ulubiony kąt. Postaw go w spokojnym miejscu, z dala od głośnego przejścia, i włóż do środka ulubioną zabawkę. Dzięki temu zwierzak szybciej zobaczy w nim swoje miejsce do odpoczynku.

Wybierz miejsce, w którym zwierzak i tak często leży, a tunel stanie się jego naturalnym punktem odpoczynku. Obejrzyj zdjęcie produktu przed zakupem, żeby zobaczyć kształt tunelu i ocenić, czy pasuje do Twojego wnętrza.

Wysyłka z Chin, czas dostawy 4–9 dni. Zwrot w ciągu 14 dni.$d$,
    13900,
    '1A6F96B0-E41C-44CC-9D8B-75275CBF4DBA',
    '[{"url": "https://cf.cjdropshipping.com/20200927/695783406093.jpg", "alt": "Aksamitny tunel dla zwierzaka 25x12"}]'::jsonb
  ),
  (
    'CJ-512515637248',
    'Elektrostatyczna szczotka do sierści zwierząt',
    $d$Szczotka elektrostatyczna do zbierania sierści zwierząt z ubrań i tapicerki.

Szczotka elektrostatyczna przyciąga luźną sierść psa albo kota z ubrań, kanapy, fotela czy dywanu. Pomaga utrzymać porządek w domu, w którym zwierzak linieje, a sierść pojawia się wszędzie.

Zanim zamówisz, obejrzyj zdjęcie produktu, żeby zobaczyć jej kształt i ocenić, czy pasuje do Twoich powierzchni. Przy czyszczeniu przesuwaj szczotkę powoli, w jednym kierunku, bez mocnego dociskania. Dla lepszego efektu zacznij od niewielkiego fragmentu, a potem przejdź do całej powierzchni.

Szczotka przyda się szczególnie przy rzeczach, które zwierzak lubi: kocach, poduszkach i swetrach. Zastanów się, na jakich powierzchniach będziesz z niej korzystać najczęściej, na przykład na dywanie, tapicerce czy ubraniach. Po każdym użyciu strzep zebraną sierść, żeby szczotka była gotowa do kolejnej pracy.

Wysyłka z Chin, czas dostawy 4–9 dni. Zwrot w ciągu 14 dni.$d$,
    7900,
    '1589139512515637248',
    '[{"url": "https://cf.cjdropshipping.com/2c59a9df-0082-4ade-b2dc-086a46648041.jpg", "alt": "Elektrostatyczna szczotka do sierści zwierząt"}]'::jsonb
  ),
  (
    'CJ-148021601500',
    'Rękawica do usuwania sierści zwierząt',
    $d$Rękawica do wyczesywania sierści: głaskanie, w którym sierść zostaje na rękawicy.

Rękawica do usuwania sierści zwierząt zakłada się na dłoń. Głaszczesz zwierzaka, a luźna sierść zostaje na rękawicy zamiast leżeć na kanapie czy ubraniu.

Dzięki temu pielęgnacja może wyglądać jak zwykłe głaskanie, które zwierzak zna. Zacznij od krótkich chwil i obserwuj, jak zwierzak na to reaguje, a dopiero potem wydłużaj czas czesania. Podczas czesania trzymaj rękawicę lekko i prowadź ją zgodnie z kierunkiem wzrostu sierści, bez mocnego dociskania.

Zanim zamówisz, obejrzyj zdjęcie produktu i sprawdź, czy kształt rękawicy odpowiada Twoim potrzebom. Rękawica przyda się szczególnie wtedy, gdy zwierzak dużo linieje, bo wtedy sierści zbiera się najwięcej. Po każdym użyciu zdejmij sierść z rękawicy, żeby była gotowa do kolejnego razu.

Wysyłka z Chin, czas dostawy 8–15 dni. Zwrot w ciągu 14 dni.$d$,
    5900,
    '2503191148021601500',
    '[{"url": "https://oss-cf.cjdropshipping.com/product/2025/05/26/06/6b2a1028-7824-48d5-ab95-a342d69ec7cc.jpg", "alt": "Rękawica do usuwania sierści zwierząt"}]'::jsonb
  ),
  (
    'CJ-682755903488',
    'Miska spowalniająca jedzenie, 4 warstwy, puzzle',
    $d$Miska z czterema warstwami, która spowalnia jedzenie i zajmuje zwierzaka na dłużej.

Miska spowalniająca jedzenie ma cztery warstwy w formie układanki. Karma rozkłada się na kilku poziomach, więc zwierzak musi przekopać się przez nie, zanim dotrze do całości posiłku.

Zamiast zjeść posiłek w kilka sekund, zwierzak zajmuje się nim dłużej. Takie karmienie może być też sposobem na urozmaicenie posiłku, bo jedzenie wymaga od zwierzaka pracy i uwagi. Zanim zamówisz, obejrzyj zdjęcie produktu, żeby ocenić kształt i liczbę warstw.

Przed pierwszym użyciem umyj miskę. Do każdej warstwy wsypuj zwykłą karmę w ilości, którą zalecił Ci weterynarz albo producent karmy. Miska nie zastępuje normalnego karmienia według zaleceń weterynarza. Jeśli zwierzak jest na specjalnej diecie, najpierw skonsultuj się z lekarzem. Miskę ustaw na stabilnej, płaskiej powierzchni, żeby nie przesuwała się podczas jedzenia.

Wysyłka z Chin, czas dostawy 4–9 dni. Zwrot w ciągu 14 dni.$d$,
    10900,
    '1785950682755903488',
    '[{"url": "https://cf.cjdropshipping.com/quick/product/3ea496bd-2384-442e-8301-32154310b05c.jpg", "alt": "Miska spowalniająca jedzenie, 4 warstwy, puzzle"}]'::jsonb
  )
) AS v(sku, title, description, price_cents, cj_product_id, images_json)
WHERE t.slug = 'store1'
ON CONFLICT (tenant_id, sku) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  price_cents = EXCLUDED.price_cents,
  cj_product_id = EXCLUDED.cj_product_id,
  images_json = EXCLUDED.images_json,
  active = true,
  updated_at = now();

-- 3. Theme: drop missing logo, pet tagline, shipping + returns.
UPDATE public.tenants
SET theme_json = jsonb_set(
      (theme_json - 'logo') || jsonb_build_object(
        'returns_days', 14,
        'shipping', COALESCE(theme_json -> 'shipping', '{}'::jsonb)
          || jsonb_build_object('display_pl', '4-15 dni roboczych (wysyłka z Chin)')
      ),
      '{copy,tagline}',
      to_jsonb('Akcesoria dla psów i kotów — zabawa, pielęgnacja i karmienie'::text),
      true
    ),
    updated_at = now()
WHERE slug = 'store1';
