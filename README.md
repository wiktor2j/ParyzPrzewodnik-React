# Paryż – Przewodnik Podróżniczy (React + Vite)

Responsywna aplikacja internetowa poświęcona stolicy Francji, stanowiąca migrację i rozwinięcie statycznej strony podróżniczej do biblioteki **React** z wykorzystaniem **Vite** oraz automatycznego wdrażania przez **GitHub Actions** na **GitHub Pages**.

## Opis projektu

Aplikacja jest przewodnikiem po Paryżu podzielonym na 9 komponentów React z osobnymi arkuszami stylów CSS:
- **`Header`** – responsywny pasek nawigacji, rozwijane menu mobilne oraz przełącznik trybu jasnego i ciemnego (zapisywany w `localStorage`).
- **`Hero`** – sekcja powitalna z danymi przekazywanymi przez `props`.
- **`AboutSection`** – informacje o mieście oraz karty ze statystykami.
- **`AttractionsSection` i `AttractionCard`** – katalog zabytków z **nową funkcjonalnością** filtrowania po kategorii oraz wyszukiwarką tekstową na żywo opartą o `useState`.
- **`FaqSection`** – interaktywny akordeon z ciekawostkami i poradami dla turystów.
- **`QuizSection`** – quiz wiedzy o Paryżu z walidacją odpowiedzi i obliczaniem wyniku końcowego.
- **`Footer` i `BackToTop`** – stopka z linkami wewnętrznymi i zewnętrznymi oraz przycisk płynnego powrotu na górę strony.

## Wykorzystane technologie

- **React i JSX** – architektura komponentowa, przekazywanie danych przez `props`, zarządzanie stanem (`useState`, `useEffect`) i obsługa zdarzeń.
- **JavaScript (ES6+)** – logika filtrowania, walidacji quizu i obsługi interfejsu.
- **HTML5 i CSS3** – semantyczna struktura, zmienne CSS, układy Flexbox i CSS Grid, tryb ciemny oraz responsywność (Media Queries dla widoków 1366 px i 375–390 px).
- **Node.js, npm i Vite** – środowisko uruchomieniowe, zarządzanie zależnościami i budowanie wersji produkcyjnej (`dist`).
- **GitHub Actions i GitHub Pages** – automatyczny pipeline CI/CD (`.github/workflows/deploy.yml`) budujący i publikujący stronę po każdym `git push` na gałąź `main`.

## Instrukcja uruchomienia projektu lokalnie

1. Sklonuj repozytorium:
   ```bash
   git clone [https://github.com/wiktor2j/ParyzPrzewodnik-React.git](https://github.com/wiktor2j/ParyzPrzewodnik-React.git)
   cd ParyzPrzewodnik-React
   ```

2. Zainstaluj wymagane zależności:
   ```bash
   npm install
   ```

3. Uruchom lokalny serwer deweloperski:
   ```bash
   npm run dev
   ```

4. Aby zbudować wersję produkcyjną aplikacji (katalog `dist`):
   ```bash
   npm run build
   ```

## Linki

- **Repozytorium GitHub:** https://github.com/wiktor2j/ParyzPrzewodnik-React
- **Opublikowana strona (GitHub Pages):** https://wiktor2j.github.io/ParyzPrzewodnik-React/