-- store2: the M bed is a soft cover with a backrest (its photos show it on a sofa); the description did not say so. Idempotent.
UPDATE public.products p
SET description = replace(p.description, 'Legowisko dla psa w rozmiarze M, w jasnoszarym kolorze.', 'Legowisko dla psa w rozmiarze M, w jasnoszarym kolorze: miękka nakładka z oparciem na kanapę lub podłogę.'),
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store2' AND p.sku = 'CJ-277363007488' AND p.description NOT LIKE '%nakładka z oparciem%';
