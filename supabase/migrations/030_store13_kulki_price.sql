-- store13 (Puco): cena kulek wg reguły właściciela z 2026-12-20: 2 x mediana polskiego rynku (towar + dostawa), nie mniej niż minimum opłacalności; tu wygrywa minimum 80,99 zł. Właściciel potwierdził 12 sztuk w zestawie.
-- Tenant po slugu 'store13', produkt po początku tytułu. Zmienia tylko price_cents (nie opisy, widoczność ani zdjęcia). Idempotentne.

UPDATE public.products p
SET price_cents = 8099, updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store13'
  AND p.title ILIKE 'Kulki do odświeżania butów%'
  AND p.price_cents <> 8099;
