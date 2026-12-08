# Poznań — Gdzie dziś jemy?

Jedno kliknięcie losuje lokal do jedzenia w Poznaniu. Strona zachowuje fioletowy, plakatowy styl pierwotnego projektu z 2021 roku.

## Funkcje

- losowanie bez powtórek, dopóki nie skończy się pula wybranej kategorii,
- filtry: pizza, kuchnia azjatycka, wege, polska, meksykańska, burgery, śniadania i kuchnie świata,
- adres, dzielnica, orientacyjny poziom cen i krótki opis lokalu,
- link do wyszukania lokalu na mapie,
- responsywny układ na telefon i komputer,
- brak frameworków i procesu budowania.

## Uruchomienie lokalne

Otwórz `index.html` w przeglądarce albo uruchom prosty serwer:

```bash
python3 -m http.server 8000
```

Następnie wejdź na `http://localhost:8000`.

## GitHub Pages

W ustawieniach repozytorium wybierz **Settings → Pages → Deploy from a branch**, a następnie gałąź `master` i katalog `/ (root)`.

Lista lokali jest utrzymywana ręcznie w `script.js`. Godziny otwarcia warto sprawdzić przed wyjściem.
