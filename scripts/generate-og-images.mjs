/**
 * Generates a 1200×630 Open Graph card for every indexable page except Bible chapters
 * (chapters reuse their book's card). Output: public/og/** (gitignored; rebuilt on every build).
 * Paths come from src/lib/ogImage.ts so the <meta og:image> tags always point at a real file.
 *
 * Run: npx tsx scripts/generate-og-images.mjs
 */
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { articlePath } from "../src/data/articleTypes.ts";
import { PILLARS } from "../src/lib/pillars.ts";
import { listBibleBooks, testamentLabel } from "../src/lib/bibleBooks.ts";
import { OG_HEIGHT, OG_WIDTH, ogImageFileFor } from "../src/lib/ogImage.ts";

const require = createRequire(import.meta.url);
const root = process.cwd();
const outRoot = path.join(root, "public");

const font = (pkg, file) => fs.readFileSync(require.resolve(`@fontsource/${pkg}/files/${file}`));
const FONTS = [
  { name: "Playfair Display", data: font("playfair-display", "playfair-display-latin-700-normal.woff"), weight: 700, style: "normal" },
  { name: "Source Sans 3", data: font("source-sans-3", "source-sans-3-latin-400-normal.woff"), weight: 400, style: "normal" },
  { name: "Source Sans 3", data: font("source-sans-3", "source-sans-3-latin-600-normal.woff"), weight: 600, style: "normal" },
];

const NAVY = "#0D4B92";
const NAVY_DARK = "#072B57";
const GOLD = "#D2A022";
const CREAM = "#F8F4EA";

/** Tiny JSX-free element helper for satori. */
const h = (type, style, children) => ({ type, props: { style, children } });

function logo(size) {
  const bar = size * 0.08;
  return h(
    "div",
    {
      width: size,
      height: size,
      borderRadius: size * 0.19,
      background: CREAM,
      display: "flex",
      position: "relative",
    },
    [
      h("div", { position: "absolute", left: size / 2 - bar / 2, top: size * 0.19, width: bar, height: size * 0.62, background: NAVY, borderRadius: bar }),
      h("div", { position: "absolute", left: size * 0.31, top: size * 0.36, width: size * 0.38, height: bar, background: NAVY, borderRadius: bar }),
    ]
  );
}

function titleSize(title) {
  const n = title.length;
  if (n <= 32) return 78;
  if (n <= 52) return 66;
  if (n <= 75) return 56;
  return 48;
}

function watermarkCross() {
  const c = "rgba(210,160,34,0.18)";
  return h("div", { display: "flex", position: "relative", width: 160, height: 260, flexShrink: 0 }, [
    h("div", { position: "absolute", left: 67, top: 0, width: 26, height: 260, background: c, borderRadius: 13 }),
    h("div", { position: "absolute", left: 0, top: 68, width: 160, height: 26, background: c, borderRadius: 13 }),
  ]);
}

function card({ kicker, title, subtitle }) {
  return h(
    "div",
    {
      // satori sizes boxes content-box: subtract the padding so the card is exactly 1200×630.
      width: OG_WIDTH - 144,
      height: OG_HEIGHT - 112,
      display: "flex",
      flexDirection: "column",
      paddingTop: 60, paddingRight: 72, paddingBottom: 52, paddingLeft: 72,
      backgroundImage: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY_DARK} 100%)`,
      color: "white",
      fontFamily: "Source Sans 3",
    },
    [
      // brand row
      h("div", { display: "flex", alignItems: "center", gap: 18 }, [
        logo(56),
        h("div", { fontFamily: "Playfair Display", fontSize: 34, fontWeight: 700, color: "white" }, "Fe y Biblia"),
      ]),
      // main block + watermark
      h("div", { display: "flex", flexGrow: 1, flexShrink: 1, minHeight: 0, alignItems: "center", justifyContent: "space-between" }, [
        h("div", { display: "flex", flexDirection: "column", width: 820 }, [
          h("div", { display: "flex", alignItems: "center", gap: 16, marginBottom: 22 }, [
            h("div", { width: 44, height: 4, background: GOLD, borderRadius: 2 }),
            h("div", { fontSize: 26, fontWeight: 600, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }, kicker),
          ]),
          h(
            "div",
            { fontFamily: "Playfair Display", fontWeight: 700, fontSize: titleSize(title), lineHeight: 1.12, color: "white", display: "block", lineClamp: 3 },
            title
          ),
          ...(subtitle
            ? [h("div", { fontSize: 30, color: "rgba(255,255,255,0.82)", marginTop: 22, lineHeight: 1.3, display: "block", lineClamp: 2 }, subtitle)]
            : []),
        ]),
        watermarkCross(),
      ]),
      // footer
      h("div", { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, borderTop: "1px solid rgba(255,255,255,0.18)", paddingTop: 22, flexShrink: 0 }, [
        h("div", { color: GOLD, fontWeight: 600 }, "feybiblia.com"),
        h("div", { color: "rgba(255,255,255,0.75)" }, "Reina-Valera 1909 · Recursos protestantes"),
      ]),
    ]
  );
}

/** First sentence of a text when it fits on two subtitle lines. */
function firstSentence(text, max) {
  const first = (text ?? "").split(/(?<=[.!?])\s/)[0]?.trim() ?? "";
  return first && first.length <= max ? first : undefined;
}

const pillarLabel = Object.fromEntries(PILLARS.map((p) => [p.id, p.navLabel]));

/** Every card to render: route → content. Keep in sync with the sitemap's indexable routes. */
const cards = [
  { route: "/", kicker: "Recursos protestantes en español", title: "Conoce la Biblia. Ora con confianza. Vive la fe protestante." },
  ...PILLARS.map((p) => ({ route: p.path, kicker: "Fe y Biblia", title: p.h1, subtitle: firstSentence(p.intro, 110) })),
  ...PROTESTANT_ARTICLES.map((a) => ({ route: articlePath(a), kicker: pillarLabel[a.pillar] ?? "Fe y Biblia", title: a.title })),
  ...listBibleBooks().map((b) => ({
    route: `/biblia/${b.slug}`,
    kicker: testamentLabel(b.testament),
    title: b.name,
    subtitle: `${b.chapters} ${b.chapters === 1 ? "capítulo" : "capítulos"} · Santa Biblia Reina-Valera 1909`,
  })),
  { route: "/blog", kicker: "Blog", title: "Artículos bíblicos y de vida cristiana" },
  { route: "/test", kicker: "Test de fe", title: "¿Cómo está tu caminar con Cristo?", subtitle: "Haz el test gratuito y descubre tus pilares de fe." },
  { route: "/versiculos-biblicos", kicker: "Versículos bíblicos", title: "Versículos de la Biblia por tema, del día y al azar" },
  { route: "/versiculo-del-dia", kicker: "Versículo del día", title: "Un versículo de la Biblia para hoy" },
  { route: "/versiculo-aleatorio", kicker: "Versículo aleatorio", title: "Recibe un versículo bíblico al azar" },
  { route: "/donar", kicker: "Donar", title: "Apoya a Fe y Biblia", subtitle: "Ayúdanos a mantener gratuitos los recursos cristianos." },
  { route: "/acerca-de", kicker: "Acerca de", title: "Recursos bíblicos protestantes, gratis y en español" },
  { route: "/equipo-editorial", kicker: "Equipo editorial", title: "Quién escribe Fe y Biblia y cómo revisamos cada guía" },
  { route: "/contacto", kicker: "Contacto", title: "Escríbenos tus preguntas" },
  { route: "/terminos", kicker: "Legal", title: "Términos de uso" },
  { route: "/privacidad", kicker: "Legal", title: "Política de privacidad" },
];

fs.rmSync(path.join(outRoot, "og"), { recursive: true, force: true });
let count = 0;
for (const c of cards) {
  const svg = await satori(card(c), { width: OG_WIDTH, height: OG_HEIGHT, fonts: FONTS });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: OG_WIDTH } }).render().asPng();
  const out = path.join(outRoot, ogImageFileFor(c.route));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, png);
  count++;
}
console.log(`OG images: ${count} cards written to public/og/`);
