-- store2 (PawNest): replace the four-layer puzzle slow feeder bowl with a dog lick mat (owner's pick, 2026-12-03).
-- Tenant looked up by slug only. Idempotent: the bowl is set inactive (row kept: orders may reference it),
-- the mat is upserted on (tenant_id, sku), theme copy and categories are replaced in full.
-- store1 keeps its own bowl: every statement is scoped to tenant slug 'store2'.
-- cj_product_id holds the CJ VARIANT vid (order flow sends it to CJ createOrderV2 as vid).
-- products.description holds one text: short line, blank line, long description.
-- Facts only from the CJ listing: square mat, raised patterns in separate fields, hanging loop, suction cups on the back,
-- silicone and about 20 x 20 x 1 cm (supplier statement). No manufacturer / GPSR data is known: none is invented here.
-- Not stated on purpose: food grade / non-toxic / certificates, health or behaviour effects, eating times, number of suction cups, spatula.

-- 1. Deactivate the puzzle slow feeder bowl for store2 only.
UPDATE public.products p
SET active = false,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id
  AND t.slug = 'store2'
  AND p.cj_product_id = '1785950682755903488'
  AND p.active = true;

-- 2. Insert / refresh the lick mat (price in grosz, PLN incl. VAT).
INSERT INTO public.products (tenant_id, sku, title, description, price_cents, cj_product_id, images_json, active)
SELECT t.id, v.sku, v.title, v.description, v.price_cents, v.cj_product_id, v.images_json, true
FROM public.tenants t
CROSS JOIN (VALUES
  (
    'CJ-945786306560',
    'Mata do lizania dla psa z przyssawkami, zielona',
    $d$Zielona mata do lizania dla psa z silikonu, z wypukłymi wzorami w osobnych polach i zawieszką do powieszenia.

Rozsmaruj na macie miękkie jedzenie, a pies będzie je wylizywał z pól wzoru. Na spodzie są przyssawki, które trzymają matę na gładkiej, czystej powierzchni. Wymiary: około 20 x 20 x 1 cm (dane producenta).

Wysyłka z Chin, czas dostawy 4–9 dni. Zwrot w ciągu 14 dni.$d$,
    5900,
    '1823993945803083776',
    '[{"url": "https://cf.cjdropshipping.com/604765d9-0677-4727-be31-eca071fa5e4f.jpg", "alt": "Mata do lizania dla psa, zielona"}]'::jsonb
  )
) AS v(sku, title, description, price_cents, cj_product_id, images_json)
WHERE t.slug = 'store2'
ON CONFLICT (tenant_id, sku) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  price_cents = EXCLUDED.price_cents,
  cj_product_id = EXCLUDED.cj_product_id,
  images_json = EXCLUDED.images_json,
  active = true,
  updated_at = now();

-- 3. Theme copy: no bowl named; the mat replaces it.
UPDATE public.tenants
SET theme_json = jsonb_set(
      jsonb_set(
        jsonb_set(
          jsonb_set(
            jsonb_set(
              jsonb_set(
                theme_json,
                '{copy,tagline}', to_jsonb('Legowiska, maty do lizania i szelki dla psa'::text), true
              ),
              '{copy,meta_home_title}', to_jsonb('PawNest — legowiska, maty do lizania i szelki dla psa'::text), true
            ),
            '{copy,meta_home_description}', to_jsonb('Legowiska, mata do lizania i szelki dla psa. Wysyłka z Chin w 4–9 dni, zwrot w ciągu 14 dni.'::text), true
          ),
          '{copy,hero,headline}', to_jsonb('Legowiska, maty do lizania i szelki dla psa'::text), true
        ),
        '{copy,hero,subheadline}', to_jsonb('Legowiska, mata do lizania i szelki dla psa. Wysyłka z Chin w 4–9 dni.'::text), true
      ),
      '{categories}',
      '[
        { "slug": "legowiska", "nav_pl": "Legowiska", "hero_title": "Miejsce do odpoczynku", "hero_teaser": "Legowiska dla psa: rozmiar M oraz model typu trampolina.", "image_alt": "Legowisko dla psa — PawNest", "placeholder_url": "https://placehold.co/600x400/D4A373/1C1917?text=Legowisko" },
        { "slug": "maty-do-lizania", "nav_pl": "Maty do lizania", "hero_title": "Mata do lizania dla psa", "hero_teaser": "Zielona mata z silikonu z przyssawkami na spodzie.", "image_alt": "Mata do lizania dla psa — PawNest", "placeholder_url": "https://placehold.co/600x400/2D6A4F/F7F5F0?text=Mata+do+lizania" },
        { "slug": "szelki", "nav_pl": "Szelki", "hero_title": "Proste szelki dla psa", "hero_teaser": "Czarne szelki dla psa, rozmiar L.", "image_alt": "Szelki dla psa — PawNest", "placeholder_url": "https://placehold.co/600x400/2D6A4F/F7F5F0?text=Szelki" }
      ]'::jsonb,
      true
    ),
    updated_at = now()
WHERE slug = 'store2';
