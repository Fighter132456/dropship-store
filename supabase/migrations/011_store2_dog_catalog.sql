-- store2 (PawNest): dog-only catalog of 4 real CJ products picked by the owner on 2026-12-02.
-- Tenant looked up by slug only. Idempotent: products upsert on (tenant_id, sku); theme update is a jsonb merge/replace of copy keys.
-- cj_product_id holds the CJ VARIANT vid (order flow sends it to CJ createOrderV2 as vid).
-- products.description holds one text: short line, blank line, long description.
-- images_json is empty: no CJ photo address was supplied; the store_photos task fills it.
-- No manufacturer / GPSR data is known: none is invented here (product_safety stays unset).

-- 1. Deactivate the old catalog (rows kept: orders may reference them).
UPDATE public.products p
SET active = false,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id
  AND t.slug = 'store2'
  AND p.sku NOT IN ('CJ-277363007488', 'CJ-902604472320', 'CJ-682755903488', 'CJ-DD96E0A5255B')
  AND p.active = true;

-- 2. Insert / refresh the 4 dog products (prices in grosz, PLN incl. VAT).
INSERT INTO public.products (tenant_id, sku, title, description, price_cents, cj_product_id, images_json, active)
SELECT t.id, v.sku, v.title, v.description, v.price_cents, v.cj_product_id, '[]'::jsonb, true
FROM public.tenants t
CROSS JOIN (VALUES
  (
    'CJ-277363007488',
    'Legowisko dla psa, rozmiar M, jasnoszare',
    $d$Legowisko dla psa w rozmiarze M, w jasnoszarym kolorze.

Postaw je w miejscu, w którym pies najchętniej odpoczywa, na przykład przy kanapie albo w pobliżu jego miski. Wymiarów w centymetrach nie podajemy, bo tabela rozmiarów nie jest jeszcze dostępna. Jeśli nie masz pewności, który rozmiar wybrać, napisz do nas przed zakupem.

Wysyłka z Chin, czas dostawy 4–9 dni. Zwrot w ciągu 14 dni.$d$,
    19900,
    '1602233277363007488'
  ),
  (
    'CJ-902604472320',
    'Legowisko dla psa typu trampolina, Oxford, pralne',
    $d$Pralne legowisko dla psa typu trampolina, model Oxford. Waga produktu: 620 g.

Legowisko można prać. Postaw je w miejscu, w którym pies lubi odpoczywać. Wymiarów w centymetrach nie podajemy, bo tabela rozmiarów nie jest jeszcze dostępna. Jeśli nie masz pewności, czy legowisko będzie pasować do Twojego psa, napisz do nas przed zakupem.

Wysyłka z Chin, czas dostawy 4–9 dni. Zwrot w ciągu 14 dni.$d$,
    14900,
    '1623583902604472320'
  ),
  (
    'CJ-682755903488',
    'Miska slow feeder w formie puzzli, cztery warstwy, 430 g',
    $d$Miska slow feeder z czterema warstwami w formie puzzli. Waga produktu: 430 g.

Karma trafia pomiędzy kolejne warstwy, więc pies je wolniej, a posiłek zajmuje go dłużej. Przed pierwszym użyciem umyj miskę i postaw ją na płaskiej, stabilnej powierzchni. Ilość karmy dobierz według zaleceń weterynarza lub producenta karmy.

Wysyłka z Chin, czas dostawy 4–9 dni. Zwrot w ciągu 14 dni.$d$,
    7900,
    '1785950682755903488'
  ),
  (
    'CJ-DD96E0A5255B',
    'Proste czarne szelki dla psa, rozmiar L',
    $d$Proste czarne szelki dla psa w rozmiarze L. Waga produktu: 220 g.

Tabela rozmiarów nie jest jeszcze dostępna, dlatego nie podajemy wymiarów w centymetrach. Jeśli nie masz pewności, który rozmiar wybrać dla swojego psa, napisz do nas przed zakupem.

Wysyłka z Chin, czas dostawy 4–9 dni. Zwrot w ciągu 14 dni.$d$,
    6900,
    '33FA6B8D-1D3E-4DA6-9299-DD96E0A5255B'
  )
) AS v(sku, title, description, price_cents, cj_product_id)
WHERE t.slug = 'store2'
ON CONFLICT (tenant_id, sku) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  price_cents = EXCLUDED.price_cents,
  cj_product_id = EXCLUDED.cj_product_id,
  images_json = EXCLUDED.images_json,
  active = true,
  updated_at = now();

-- 3. Theme: copy names only dogs and the products sold; categories replaced; no GPS, fountains, shelves or LED.
UPDATE public.tenants
SET theme_json = jsonb_set(
      jsonb_set(
        jsonb_set(
          jsonb_set(
            jsonb_set(
              jsonb_set(
                jsonb_set(
                  theme_json,
                  '{copy,tagline}', to_jsonb('Legowiska, miski i szelki dla psa'::text), true
                ),
                '{copy,meta_home_title}', to_jsonb('PawNest — legowiska, miski i szelki dla psa'::text), true
              ),
              '{copy,meta_home_description}', to_jsonb('Legowiska, miska slow feeder i szelki dla psa. Wysyłka z Chin w 4–9 dni, zwrot w ciągu 14 dni.'::text), true
            ),
              '{copy,hero,headline}', to_jsonb('Legowiska, miski i szelki dla psa'::text), true
          ),
          '{copy,hero,subheadline}', to_jsonb('Legowiska i szelki dla psa oraz miska slow feeder. Wysyłka z Chin w 4–9 dni.'::text), true
        ),
        '{categories}',
        '[
          { "slug": "legowiska", "nav_pl": "Legowiska", "hero_title": "Miejsce do odpoczynku", "hero_teaser": "Legowiska dla psa: rozmiar M oraz model typu trampolina.", "image_alt": "Legowisko dla psa — PawNest", "placeholder_url": "https://placehold.co/600x400/D4A373/1C1917?text=Legowisko" },
          { "slug": "slow-feeder", "nav_pl": "Miski slow feeder", "hero_title": "Jedzenie na dłużej", "hero_teaser": "Miska slow feeder w formie puzzli, cztery warstwy.", "image_alt": "Miska slow feeder dla psa — PawNest", "placeholder_url": "https://placehold.co/600x400/1B4332/F7F5F0?text=Slow+feeder" },
          { "slug": "szelki", "nav_pl": "Szelki", "hero_title": "Proste szelki dla psa", "hero_teaser": "Czarne szelki dla psa, rozmiar L.", "image_alt": "Szelki dla psa — PawNest", "placeholder_url": "https://placehold.co/600x400/2D6A4F/F7F5F0?text=Szelki" }
        ]'::jsonb,
        true
      ),
      '{trust_strip}',
      '[
        { "id": "ship", "label": "Wysyłka PL/UE", "detail": "4–9 dni, wysyłka z Chin" },
        { "id": "returns", "label": "Zwrot 14 dni", "detail": "Zgodnie z regulaminem" },
        { "id": "support", "label": "Wsparcie e-mail", "detail": "support-store2@fighter132456.pl" },
        { "id": "stripe", "label": "Płatność Stripe", "detail": "Bezpieczny checkout" }
      ]'::jsonb,
      true
    ),
    updated_at = now()
WHERE slug = 'store2';

UPDATE public.tenants
SET theme_json = jsonb_set(
      jsonb_set(
        theme_json,
        '{shipping}',
        COALESCE(theme_json -> 'shipping', '{}'::jsonb) || jsonb_build_object('display_pl', '4–9 dni (wysyłka z Chin)'),
        true
      ),
      '{returns_days}', to_jsonb(14), true
    ),
    updated_at = now()
WHERE slug = 'store2';
