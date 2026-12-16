-- store9 (Opora): pełne opisy produktów w trzech krótkich akapitach (sytuacja i potrzeba, rozwiązanie, co dostajesz).
-- Tylko fakty z karty CJ; bez dostawy i zwrotów (pokazuje je strona produktu), bez opinii i obietnic efektu.
-- Tenant po slugu 'store9', produkt po początku tytułu. Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Chcesz ćwiczyć przysiady i biodra z oporem.

Ten zestaw to pięć gum oporowych z TPE w niebieskim gradiencie. Gumy są przeznaczone do ćwiczeń przysiadów i bioder.

Dostajesz zestaw pięciu gum. Całość mieści się w opakowaniu 24 × 12 × 3 cm i waży 620 g.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store9'
  AND p.title ILIKE 'Zestaw 5 gum oporowych%';

UPDATE public.products p
SET description = $d$Chcesz mocniej pracować nad pośladkami i potrzebujesz gumy z dużym oporem.

To guma oporowa do treningu pośladków o oporze 90 lbs, w kolorze niebieskim. Ten poziom oporu jest oznaczony jako do treningu siłowego. Guma jest z tkaniny.

Dostajesz jedną gumę oporową. Opakowanie ma 20 × 18 × 5 cm, a całość waży 88 g.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store9'
  AND p.title ILIKE 'Guma oporowa do pośladków%';

UPDATE public.products p
SET description = $d$Chcesz rozciągać i wzmacniać ramiona oraz plecy jednym prostym sprzętem.

Ta guma ma kształt ósemki i jest z naturalnego lateksu. Jest do ćwiczeń ramion, pleców, barków, nóg i pośladków, do rozciągania, jogi, pilatesu i treningu w stylu pure barre.

Dostajesz jedną gumę w kształcie ósemki. Opakowanie ma 50 × 10,5 × 3,5 cm, a całość waży 120 g.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store9'
  AND p.title ILIKE 'Guma oporowa do ćwiczeń ramion%';
