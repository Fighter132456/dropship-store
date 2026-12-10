-- store6 (Ład): opisy produktów. Tylko fakty z karty dostawcy (CJ); bez dostawy i zwrotów (strona produktu pokazuje je przy
-- przycisku), bez opinii, liczb spoza karty i bez obietnicy wyboru wariantu. Tenant po slugu 'store6', produkt po początku
-- tytułu. Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Stojak na drobne przybory przy zlewie w kuchni, zawieszany na kranie. Według opisu dostawcy jest obrotowy, wykonany z aluminium, ma ażurową konstrukcję ułatwiającą spływanie wody oraz pręt z haczykiem, na którym można powiesić ręcznik.

Według karty dostawcy: wymiary 28 × 15,5 × 8,2 cm, waga 264 g, materiał: metal.

W zestawie: 1 stojak.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store6'
  AND p.title ILIKE 'Stojak organizer na zlew%';

UPDATE public.products p
SET description = $d$Regulowany uchwyt na butelki, na przykład z olejem lub napojami. Według opisu dostawcy wykonany z PP i TPE.

Według karty dostawcy: wymiary 21 × 14 × 5 cm, waga 80 g, materiał: plastik.

W zestawie: 1 uchwyt.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store6'
  AND p.title ILIKE 'Regulowany uchwyt na butelki%';

UPDATE public.products p
SET description = $d$Pojemnik montowany na ścianie, z funkcją dozownika i rozdrabniacza mydła. Według opisu dostawcy ma uszczelkę silikonową, trzy poziomy regulacji i mocuje się na bezśladowy rzep, do gładkich powierzchni, takich jak płytki czy szkło.

Według karty dostawcy: wymiary 17 × 15 × 10 cm, waga 450 g, materiał: plastik.

W zestawie: 1 pojemnik.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store6'
  AND p.title ILIKE 'Pojemnik ścienny na mydło%';
