-- store4 (Tala): pełne opisy trzech produktów, tylko z faktów bazy sklepu i karty dostawcy CJ.
-- Brak danych producenta i podmiotu odpowiedzialnego (GPSR): uzupełnia właściciel w theme_json.product_safety.
-- Tenant wybierany po slugu 'store4'. Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Magnetyczny klips na kable pod biurko w wariancie białym. W opakowaniu 6 sztuk.

Klipsy wykonane są z tworzywa ABS. Mocuje się je na klej, bez gwoździ. Trzymają m.in. przewody do ładowarek, kable USB, HDMI i przewody zasilające.

Według dostawcy klips utrzymuje obciążenie do 2 kg.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store4'
  AND p.sku = 'CJ-1763402968285589504';

UPDATE public.products p
SET description = $d$Składana, przenośna podstawka pod laptop i tablet z regulowaną wysokością.

Podstawka nadaje się również do tabletów.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store4'
  AND p.sku = 'CJ-1959882763194646529';

UPDATE public.products p
SET description = $d$Metalowy pierścień-podstawka na telefon w kolorze złotym.

Pierścień ma uchwyt na palec. Telefon można też oprzeć na biurku.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store4'
  AND p.sku = 'CJ-5650E9FC-27FA-457B-ACD2-A41208DCDAB5';
