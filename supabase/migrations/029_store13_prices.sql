-- store13 (Puco): ceny wg reguły właściciela z 2026-12-20: 2 x mediana polskiego rynku (towar + dostawa), nie mniej niż minimum opłacalności.
-- Mediany ofert: szczotka 21,56 zł, gąbki 48,96 zł, rolka 26,48 zł. Kulki (12 szt.) celowo pominięte: liczba sztuk niepotwierdzona w danych CJ.
-- Tenant po slugu 'store13', produkt po początku tytułu. Zmienia tylko price_cents (nie opisy, widoczność ani zdjęcia). Idempotentne.

UPDATE public.products p
SET price_cents = 4399, updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store13'
  AND p.title ILIKE 'Miękka szczotka do butów%'
  AND p.price_cents <> 4399;

UPDATE public.products p
SET price_cents = 9799, updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store13'
  AND p.title ILIKE 'Gąbki nano do czyszczenia butów%'
  AND p.price_cents <> 9799;

UPDATE public.products p
SET price_cents = 5299, updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store13'
  AND p.title ILIKE 'Rolka żelowa do ubrań%'
  AND p.price_cents <> 5299;
