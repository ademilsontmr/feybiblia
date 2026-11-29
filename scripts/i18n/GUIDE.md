# Guía de traducción — Fe y Biblia (feybiblia.com)

The site was cloned from an English site (Faith&Bible) and must become **100% Spanish**.
Translate every user-visible English string into natural, neutral Latin-American Spanish.

## What to translate
- All user-visible text: article titles, descriptions, `keywords`, body blocks (`p`, `h2`, `h3`, `ul` items),
  FAQ `q`/`a`, `updateNote`, source `label`s, JSX text, `aria-label`, `alt`, `title`, `placeholder`,
  toast messages, button labels, SEO titles/descriptions, JSON-LD names/descriptions, PDF text, prerendered HTML strings.
- Text inside template literals and string concatenations that ends up on the page.
- Keyword strings: translate into **real Spanish search phrases** people use (e.g. "oración para la ansiedad",
  "versículos de la Biblia sobre el amor", "Juan 3:16 significado"). Keep each article's keywords distinct from
  other articles (an audit fails on duplicates).

## What NOT to change
- Identifiers, type names, imports, object keys, `slug` values, `pillar` values, paths/URLs (they are already Spanish,
  e.g. `/biblia/juan/3`, `/oraciones/como-orar`), CSS classes, env var names, Stripe ids, file names.
- Code comments may stay in English (optional to translate). Console messages in build/audit scripts may stay English.
- Do not add or remove articles, blocks, FAQ items or list items; keep structure 1:1. Keep markdown markers
  (`**bold**`, `[text](/path)`) intact — translate only the visible text inside them.
- Keep dates (`published`, `updated`) as they are.

## Style
- Neutral Latin-American Spanish, **tú** form (never vos/vosotros in our own prose), warm and clear, Protestant/evangelical voice.
- Audience: Spanish speakers in Latin America and Hispanic U.S. Replace U.S.-centric framing
  ("U.S. believers", "American churches", "tuned to U.S. search trends") with framing for
  hispanohablantes / Latinoamérica / iglesias evangélicas de habla hispana — but keep historical facts accurate
  (a U.S. denomination's history stays U.S.).
- Brand: **Fe y Biblia** (never Faith&Bible). Domain feybiblia.com.
- Bible translation on the site: **Reina-Valera 1909 (RV1909)**, public domain. Replace any mention of
  "World English Bible"/"WEB" with "Reina-Valera 1909"/"RV1909".

## Bible references & quotations
- Use Spanish book names exactly as in `src/data/bibleIndex.ts`: Génesis, Éxodo, Levítico, Números, Deuteronomio,
  Josué, Jueces, Rut, 1 Samuel, 2 Samuel, 1 Reyes, 2 Reyes, 1 Crónicas, 2 Crónicas, Esdras, Nehemías, Ester, Job,
  Salmos (a single psalm: "Salmo 23"), Proverbios, Eclesiastés, Cantares, Isaías, Jeremías, Lamentaciones, Ezequiel,
  Daniel, Oseas, Joel, Amós, Abdías, Jonás, Miqueas, Nahúm, Habacuc, Sofonías, Hageo, Zacarías, Malaquías,
  Mateo, Marcos, Lucas, Juan, Hechos, Romanos, 1 Corintios, 2 Corintios, Gálatas, Efesios, Filipenses, Colosenses,
  1 Tesalonicenses, 2 Tesalonicenses, 1 Timoteo, 2 Timoteo, Tito, Filemón, Hebreos, Santiago, 1 Pedro, 2 Pedro,
  1 Juan, 2 Juan, 3 Juan, Judas, Apocalipsis.
- Reference format: `Juan 3:16`, `Romanos 8:28–39`, `Salmo 23`, `1 Corintios 13:4–7`. (The site auto-links these.)
- **Quoted Scripture must be the Reina-Valera 1909 text**, not your own translation. Look it up:
  `node scripts/i18n/verse.mjs "Juan 3:16" "Filipenses 4:6-7"` (run from the repo root).
  You may quote a fragment of the verse; keep the quoted words exactly as RV1909 has them.
- Spanish versification differs in a few places (e.g. Jonás 1:17 = Jonás 2:1 in RV1909; some Psalm titles are in v.1).
  If the lookup is NOT FOUND or clearly a different verse, adjust the reference to the RV1909 numbering.

## Glossary
| English | Español |
|---|---|
| Holy Bible | Santa Biblia |
| Scripture / Scriptures | la Escritura / las Escrituras |
| Bible verse(s) | versículo(s) bíblico(s) / versículos de la Biblia |
| verse of the day / daily verse | versículo del día |
| random Bible verse | versículo bíblico aleatorio |
| prayer / Christian prayers | oración / oraciones cristianas |
| The Lord's Prayer | el Padre Nuestro |
| devotional(s) | devocional(es) |
| Bible study | estudio bíblico |
| Christian living | vida cristiana |
| Protestantism / Protestant | protestantismo / protestante |
| evangelical | evangélico |
| Reformation / Counter-Reformation | la Reforma / la Contrarreforma |
| Five Solas | las Cinco Solas (Sola Scriptura, Sola Fide, Sola Gratia, Solus Christus, Soli Deo Gloria) |
| gospel | el evangelio |
| Holy Spirit | el Espíritu Santo |
| grace / faith / salvation | gracia / fe / salvación |
| sanctification / justification | santificación / justificación |
| church (local) / Church (universal) | iglesia / Iglesia |
| pastor, elders, deacons | pastor, ancianos, diáconos |
| denomination | denominación |
| Baptist, Methodist, Lutheran, Presbyterian, Anglican, Pentecostal | bautista, metodista, luterano, presbiteriano, anglicano, pentecostal |
| Martin Luther, John Calvin, John Wesley, Ulrich Zwingli | Martín Lutero, Juan Calvino, Juan Wesley, Ulrico Zuinglio |
| Council of Trent | Concilio de Trento |
| Sabbath | día de reposo (sábado) |
| quiz / faith quiz | test / test de fe |
| donate | donar |
| reading plan | plan de lectura |
| Old Testament / New Testament | Antiguo Testamento / Nuevo Testamento |
| chapter / book | capítulo / libro |
| Read more | Leer más |
| Updated / Published | Actualizado / Publicado |
| min read | min de lectura |
