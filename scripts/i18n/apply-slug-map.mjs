/**
 * One-off codemod: rewrites English pillar ids, routes, article slugs and Bible book paths to Spanish
 * using scripts/i18n/slug-map.json. Import lines are left untouched (file paths stay in English).
 * Run: node scripts/i18n/apply-slug-map.mjs
 */
import fs from "fs";
import path from "path";

const root = process.cwd();
const map = JSON.parse(fs.readFileSync(path.join(root, "scripts/i18n/slug-map.json"), "utf8"));

const ROOTS = ["src", "scripts", "functions", "index.html"];
const SKIP = [/generated/, /scripts\/i18n\//, /node_modules/];
const EXT = /\.(ts|tsx|mjs|js|html)$/;

function walk(p, out = []) {
  const full = path.join(root, p);
  if (!fs.existsSync(full)) return out;
  if (fs.statSync(full).isDirectory()) {
    for (const f of fs.readdirSync(full)) walk(path.join(p, f), out);
  } else if (EXT.test(p) && !SKIP.some((r) => r.test(p))) out.push(p);
  return out;
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const byLen = (a, b) => b.length - a.length;

const OPEN = "[\"'`/(\\s]";
const CLOSE = "(?=[\"'`/?#)\\s:,\\]]|$)";

const rules = [];

// 1) Bible reader paths: /bible/<book>[/...]
const bookAlt = Object.keys(map.books).sort(byLen).map(esc).join("|");
rules.push([
  new RegExp(`/bible/(${bookAlt})(?=[/"'\`?#)\\s]|$)`, "g"),
  (_, b) => `/biblia/${map.books[b][0]}`,
]);

// 2) Article slugs (whole hyphenated token)
for (const en of Object.keys(map.articles).sort(byLen)) {
  rules.push([new RegExp(`(?<![A-Za-z0-9-])${esc(en)}(?![A-Za-z0-9-])`, "g"), map.articles[en]]);
}

// 3) Static routes
for (const en of Object.keys(map.routes).sort(byLen)) {
  rules.push([new RegExp(`(?<=${OPEN})${esc(en)}${CLOSE}`, "g"), map.routes[en]]);
}

// 4) Pillar ids & paths when quoted or path-segment delimited
const pillarAlt = Object.keys(map.pillars).sort(byLen).map(esc).join("|");
rules.push([
  new RegExp(`(?<=[\"'\`/])(${pillarAlt})(?=[\"'\`/?#])`, "g"),
  (_, p) => map.pillars[p],
]);

const isImportLine = (line) => /^\s*import\s|\sfrom\s+["']|import\(|require\(/.test(line);

let changedFiles = 0;
for (const file of ROOTS.flatMap((r) => walk(r))) {
  const src = fs.readFileSync(path.join(root, file), "utf8");
  const out = src
    .split("\n")
    .map((line) => {
      if (isImportLine(line)) return line;
      let l = line;
      for (const [re, rep] of rules) l = l.replace(re, rep);
      return l;
    })
    .join("\n");
  if (out !== src) {
    fs.writeFileSync(path.join(root, file), out);
    changedFiles++;
  }
}
console.log(`Rewrote ${changedFiles} files`);
