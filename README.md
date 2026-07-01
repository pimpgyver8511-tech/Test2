# PokéValue Scanner

Eine kleine Web-App im Pokémon-Look, mit der du den aktuellen Marktwert einer
Pokémon-Karte ermitteln kannst. Du fotografierst die Karte mit deinem Handy,
die App liest den Kartennamen per Texterkennung aus und zeigt dir den
Marktwert auf Basis der **Cardmarket.com**-Preisdaten an.

## Funktionen

- 📷 **Karte scannen** – Kamera direkt im Browser öffnen (Rückkamera bevorzugt)
  und die Karte im Sucherrahmen fotografieren.
- 🔤 **Texterkennung (OCR)** – der Kartenname wird automatisch per
  [Tesseract.js](https://github.com/naptha/tesseract.js) aus dem Foto
  erkannt und lässt sich vor der Suche bestätigen oder korrigieren.
- 🔍 **Manuelle Suche** – alternativ kann der Kartenname auch direkt
  eingetippt werden.
- 💰 **Cardmarket-Preise** – Marktwert, niedrigster Preis, Ø-Verkaufspreis
  sowie 7- und 30-Tage-Durchschnitt, abgerufen über die
  [Pokémon TCG API](https://pokemontcg.io), deren Preisdaten direkt von
  Cardmarket stammen. Ein Link führt zum passenden Cardmarket-Angebot.
- 🎨 **Pokémon-Look** – knallige Farben, Pokéball-Icons und verspielte
  Typografie im Stil der TCG-Karten.

## Loslegen

```bash
npm install
npm run dev
```

Die App läuft danach unter `http://localhost:5173`.

> **Hinweis zur Kamera:** Browser erlauben den Kamerazugriff (`getUserMedia`)
> nur über `https://` oder `localhost`. Für Tests auf dem Handy im gleichen
> Netzwerk daher per HTTPS-Tunnel (z. B. `vite --host` + Reverse-Proxy) oder
> nach dem Deployment auf einem HTTPS-Hosting testen.

## Build

```bash
npm run build
npm run preview
```

## Technik

- [Vite](https://vite.dev) + React + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) für das Pokémon-Theme
- [Tesseract.js](https://github.com/naptha/tesseract.js) für die
  Texterkennung im Browser (lädt Modell/Worker beim ersten Scan nach, daher
  wird eine Internetverbindung benötigt)
- [Pokémon TCG API](https://pokemontcg.io) als Datenquelle für Kartendaten
  und Cardmarket-Preise (kein API-Key nötig für geringes Anfragevolumen)

## Ablauf der App

1. **Start** – Karte scannen oder Namen manuell eingeben.
2. **Scan** – Foto der Karte aufnehmen.
3. **Erkennung** – OCR schlägt einen Kartennamen vor, der bestätigt oder
   angepasst werden kann.
4. **Suche** – Treffer werden über die Pokémon TCG API gesucht; bei mehreren
   Treffern (z. B. verschiedene Editionen) wählst du die passende Karte aus.
5. **Ergebnis** – Kartenbild, Set-Infos und aktueller Cardmarket-Marktwert
   inkl. Link zum Angebot auf Cardmarket.

## Hinweis

Dies ist kein offizielles Cardmarket- oder Pokémon-Produkt. Preisangaben
ohne Gewähr; für verbindliche Preise bitte immer direkt auf Cardmarket.com
prüfen.
