# Fe y Biblia — feybiblia.com

Sitio en español con la Santa Biblia (Reina-Valera 1909, dominio público), versículos, oraciones,
devocionales, estudio bíblico, protestantismo y vida cristiana. Vite + React + TypeScript, con prerenderizado estático.

## Desarrollo

```sh
npm install
npm run dev          # http://localhost:8080
npm run build        # genera dist/ (catálogo, sitemap, auditorías SEO, prerender y JSON de la Biblia)
```

## Texto bíblico

`data/rv1909-bible-chapters.json.gz` se genera desde el USFM público de ebible.org:

```sh
npm run fetch:bible
npm run generate:scripture-pool   # versículo del día (365)
```

## Traducción

El sitio se tradujo desde el proyecto en inglés FaithAndBible. Ver `scripts/i18n/GUIDE.md`
(guía de estilo y glosario) y `scripts/i18n/slug-map.json` (mapa de URLs inglés → español).
`node scripts/i18n/verse.mjs "Juan 3:16"` muestra el texto RV1909 de una referencia.
