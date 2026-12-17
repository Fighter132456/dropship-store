-- store11 (Tabula): pełne opisy plików do pobrania w trzech krótkich akapitach (sytuacja i problem, rozwiązanie, co dostajesz).
-- Tylko fakty o plikach; bez dostawy, opinii i obietnic efektu. Przykłady są w plikach oznaczone jako przykłady.
-- Tenant po slugu 'store11', produkt po początku tytułu. Nie zmienia cen, widoczności ani zdjęć. Idempotentne.

UPDATE public.products p
SET description = $d$Chcesz używać AI w swojej małej firmie, ale nie wiesz, od których zadań zacząć. Bez planu trudno wybrać, co warto sprawdzić.

Ten planer prowadzi Cię przez to krok po kroku. Spisujesz powtarzalne zadania, liczysz, ile czasu i kosztu zajmuje jedno z nich, wybierasz trzy do próby i po tygodniu decydujesz: zostaje, zmieniam albo rezygnuję. Wszystko wypełniasz własnymi danymi.

Dostajesz gotowy plik PDF w formacie A4, 9 stron z okładką i spisem. W środku: spis zadań, arkusz liczenia czasu i kosztu, tabela wyboru trzech zadań, karta próby, podsumowanie po tygodniu, lista danych, których nie wpisuje się do narzędzi AI, wypełniony przykład dla fikcyjnej firmy (oznaczony jako przykład) i strona na notatki.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store11'
  AND p.title ILIKE 'Planer wdrożenia AI%';

UPDATE public.products p
SET description = $d$Korzystasz z AI i próbujesz różnych poleceń. Gdy nie zapisujesz, co wpisałeś i co wyszło, trudno wiedzieć, które polecenie naprawdę działa.

Ten dziennik daje Ci porządek. Każda próba to jedna karta: cel, użyte polecenie, wynik, co poprawić i ocena. Po 20 próbach przechodzisz do pytań do analizy, a najlepsze polecenia zbierasz w jednej tabeli.

Dostajesz gotowy plik PDF w formacie A4, 66 stron z okładką i spisem. W środku: krótka instrukcja prowadzenia dziennika, informacja o tym, jakich danych nie wpisywać do AI, przykładowa wypełniona karta (oznaczona jako przykład), 60 kart próby do wypełnienia, tabela zbiorcza najlepszych poleceń i pytania do analizy.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store11'
  AND p.title ILIKE 'Dziennik testowania prompt%';

UPDATE public.products p
SET description = $d$W pracy biurowej wciąż wracają te same pisma: trudny mail, notatki ze spotkania, porównanie ofert. Za każdym razem układasz polecenie do AI od początku.

Szkielet to polecenie z pustymi polami. Wpisujesz w nie swoje dane i masz gotowe polecenie do wklejenia. Przy każdym szkielecie jest opis, jakie dane wpisać, przykład wypełnienia (oznaczony jako przykład) i krótka lista rzeczy do sprawdzenia w odpowiedzi.

Dostajesz gotowy plik PDF w formacie A4, 16 stron z okładką i spisem. W środku: instrukcja uzupełniania i dwanaście szkieletów, między innymi odpowiedź na trudnego maila, streszczenie notatek, plan spotkania, porównanie ofert, lista zadań po spotkaniu, instrukcja krok po kroku i podsumowanie tygodnia. Na końcu jest strona na własne szkielety i zasady: czego nie wklejać do narzędzi AI.$d$,
    updated_at = now()
FROM public.tenants t
WHERE p.tenant_id = t.id AND t.slug = 'store11'
  AND p.title ILIKE 'Szkielety poleceń%';
