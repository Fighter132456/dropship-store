-- store2 (PawNest): legal text is now driven by theme_json, not by slug.
-- Keeps the Polish legal pages and the pet-products clause for this tenant.
-- Seed only; not applied by the agent.

UPDATE public.tenants
SET theme_json = jsonb_set(
      jsonb_set(theme_json, '{copy,locale}', '"pl"'::jsonb, true),
      '{legal_flags}', '{"pet_products": true}'::jsonb, true
    ),
    updated_at = now()
WHERE slug = 'store2';
