-- store6 (Ład): pełne opisy produktów, tylko z faktów z karty dostawcy. Bez dostawy i zwrotów (strona produktu pokazuje je
-- przy przycisku), bez opinii i liczb spoza karty. Tenant po slugu 'store6', produkt po początku tytułu. Idempotentne.

UPDATE public.products p
SET description = $d$Stojak na drobne przybory przy zlewie w kuchni. Według opisu dostawcy sprawdzi się także w łazience.

Według karty dostawcy: wykonany z aluminium, odporny na rdzę i korozję. Ażurowa konstrukcja pozwala szybko odprowadzać wodę. Stojak jest obrotowy, pasuje do kranów w różnych rozmiarach, a pręt z haczykiem umożliwia powieszenie ręcznika.

Wymiary: 28 x 15,5 x 8,2 cm, waga 264 g.

W zestawie: 1 stojak.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store6'
  AND p.title ILIKE 'Stojak organizer na zlew%';

UPDATE public.products p
SET description = $d$Regulowany uchwyt na butelki, na przykład z olejem lub napojami. Wielofunkcyjny organizer do przechowywania w kuchni.

Według karty dostawcy: wykonany z PP i TPE, po złożeniu ma około 20 x 13,5 x 4 cm. Dostawca podaje kilka kolorów: szary, niebieski, czerwony i zielony.

Wymiary wariantu: 21 x 14 x 5 cm, waga 80 g.

W zestawie: 1 uchwyt.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store6'
  AND p.title ILIKE 'Regulowany uchwyt na butelki%';

UPDATE public.products p
SET description = $d$Wielofunkcyjne haczyki ścienne w kształcie kciuka. Według tytułu produktu nadają się do kuchni i łazienki, a według opisu także na biurko i do pokoju.

Według karty dostawcy: wykonane z miękkiego silikonu, wielokrotnego użytku, wodoodporne. Mocuje się je na gładkiej powierzchni po zdjęciu warstwy ochronnej z podkładki samoprzylepnej.

Wymiary wariantu: 20 x 18 x 3 cm, waga 10 g.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store6'
  AND p.title ILIKE 'Wielofunkcyjne haczyki ścienne%';

UPDATE public.products p
SET description = $d$Pojemnik montowany na ścianie, z funkcją dozownika i rozdrabniacza mydła. Do kuchni; według opisu dostawcy także do łazienki.

Według karty dostawcy: ilość startego proszku regulowana w 3 stopniach, obudowa wodoodporna z silikonową uszczelką, w pokrywie można umieścić pochłaniacz wilgoci. Mocowany na rzep bezśladowy do gładkich, płaskich powierzchni, takich jak płytki czy szkło. Wykonany z ABS.

Wymiary: 17 x 15 x 10 cm, waga 450 g.

W zestawie: 1 pojemnik.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store6'
  AND p.title ILIKE 'Pojemnik ścienny na mydło%';
