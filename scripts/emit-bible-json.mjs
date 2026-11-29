/**
 * Writes dist/bible-data/rv1909/<book>/<chapter>.json from data/rv1909-bible-chapters.json.gz so the
 * chapter page loads the same Reina-Valera 1909 text that the prerendered HTML shows to crawlers.
 * Fails the build if the vendored data is incomplete or has duplicated verses.
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { validateBible } from "./lib/validate-bible.mjs";

const root = process.cwd();
const sourcePath = path.join(root, "data/rv1909-bible-chapters.json.gz");
const outDir = path.join(root, "dist/bible-data/rv1909");

const bible = JSON.parse(zlib.gunzipSync(fs.readFileSync(sourcePath)).toString("utf8"));
const { chapters, verses } = validateBible(bible);

fs.rmSync(outDir, { recursive: true, force: true });
for (const [key, chapter] of Object.entries(bible)) {
  const out = path.join(outDir, `${key}.json`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ reference: chapter.reference, verses: chapter.verses, translation: chapter.translation }));
}

console.log(`Bible JSON: ${chapters} chapters, ${verses} verses → ${path.relative(root, outDir)}/`);
