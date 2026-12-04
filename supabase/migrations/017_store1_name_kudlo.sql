-- Store 1 gets its designed name (owner choice, 2026-12-03). Name only: domain, slug and products stay.
-- Rollback: the same statement with the two names swapped.
UPDATE public.tenants
SET name = 'Kudlo',
    theme_json = replace(theme_json::text, 'Store 1', 'Kudlo')::jsonb,
    updated_at = now()
WHERE slug = 'store1';
