# Loci Sacri

A pilgrim's map of Catholic shrines, relics and holy places in Italy.

Static site (Leaflet map, no build step). Open `index.html` through any static server, or visit the GitHub Pages site:
https://snapper1949.github.io/loci-sacri/

- `src/data.js`, `src/more-places.js`, `src/basilicas.js`: the curated places
- `src/sections.js`: per-place page sections (overview, history, relics, art, visiting)
- `src/sources.js`: photos (Wikimedia Commons) and references
- `src/churches.js`: every church in Italy, loaded from Wikidata at zoom 13+
- `sw.js`, `manifest.webmanifest`, `icons/`: installable web app (bump `VERSION` in `sw.js` on each release)
