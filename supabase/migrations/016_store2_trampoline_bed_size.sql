-- store2: the trampoline bed's description said no dimensions are known; the CJ listing gives about 55 x 43 x 18 cm.
-- Tenant looked up by slug only. Idempotent: replaces the one old sentence.
UPDATE public.products p
SET description = replace(p.description, 'Wymiarów w centymetrach nie podajemy, bo tabela rozmiarów nie jest jeszcze dostępna.', 'Wymiary: około 55 x 43 x 18 cm (dane dostawcy).'),
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store2' AND p.sku = 'CJ-902604472320' AND p.description LIKE '%Wymiarów w centymetrach nie podajemy%';
