/**
 * Fails if any paragraph/list text is duplicated across articles in the same pillar.
 * Run: node scripts/validate-unique-article-text.mjs
 */
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

const root = path.resolve(process.cwd());

// Dynamic import compiled articles via tsx subprocess would be heavy; regex scan .ts files
const articlesDir = path.join(root, "src/data/articles");
const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith(".ts"));

const textRe = /text:\s*"((?:\\.|[^"\\])*)"/g;
const itemRe = /items:\s*\[([\s\S]*?)\]/g;
const quotedItemRe = /"((?:\\.|[^"\\])*)"/g;

function extractTexts(fileContent) {
  const texts = [];
  let m;
  while ((m = textRe.exec(fileContent)) !== null) {
    const t = m[1].replace(/\\n/g, " ").trim();
    if (t.length >= 40) texts.push(t);
  }
  while ((m = itemRe.exec(fileContent)) !== null) {
    const block = m[1];
    let im;
    while ((im = quotedItemRe.exec(block)) !== null) {
      const t = im[1].trim();
      if (t.length >= 30) texts.push(t);
    }
  }
  return texts;
}

const byText = new Map();
for (const file of files) {
  const content = fs.readFileSync(path.join(articlesDir, file), "utf8");
  for (const text of extractTexts(content)) {
  const key = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (!byText.has(key)) byText.set(key, []);
    byText.get(key).push(file);
  }
}

const dupes = [...byText.entries()].filter(([, files]) => new Set(files).size > 1 || files.length > 1);
if (dupes.length) {
  console.error("Duplicate paragraph text across article source files:");
  for (const [text, files] of dupes.slice(0, 20)) {
    console.error(`- [${files.join(", ")}] ${text.slice(0, 80)}…`);
  }
  if (dupes.length > 20) console.error(`…and ${dupes.length - 20} more`);
  process.exit(1);
}
console.log("No cross-file duplicate paragraphs (>=30 chars) in src/data/articles/*.ts");
