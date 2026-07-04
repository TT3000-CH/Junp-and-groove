# Jump and Groove

Mobile Web Game / PWA für iPhone Safari.

## Start

1. Repository auf GitHub erstellen, z. B. `jump-and-groove`.
2. Alle Dateien aus diesem Ordner direkt ins Repository hochladen.
3. In GitHub öffnen: **Settings → Pages**.
4. Bei **Source** wählen: **Deploy from a branch**.
5. Branch: `main`, Folder: `/root`, dann **Save**.
6. Nach einigen Minuten ist das Spiel erreichbar unter:
   `https://DEIN-GITHUB-NAME.github.io/jump-and-groove/`

## iPhone

1. Link in Safari öffnen.
2. iPhone quer drehen.
3. Intro antippen.
4. Danach mit Tap oder JUMP-Button springen.
5. Optional: Teilen → Zum Home-Bildschirm hinzufügen.

## Hinweise

- iOS startet Audio erst nach einem echten Tap. Deshalb ist der erste Intro-Tap bewusst nötig.
- DELTA ist nicht geeignet, weil HTML-/JavaScript-Games keine ROMs sind.
- `.nojekyll` ist enthalten, damit GitHub Pages die Dateien als statische Web-App ausliefert.

## Dateien

- `index.html` – Einstiegspunkt
- `style.css` – iPhone-/Landscape-Layout und Grafik
- `game.js` – Spiellogik, Touch, Jump-Cues, Kollisionen
- `assets/didgeridoo-rave.mp3` – Soundtrack
- `manifest.webmanifest` – PWA-Konfiguration
