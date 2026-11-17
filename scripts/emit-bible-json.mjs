/**
 * Writes dist/bible-data/web/<book>/<chapter>.json from data/web-bible-chapters.json.gz so the
 * chapter page loads the same WEB text that the prerendered HTML shows to crawlers.
 * Fails the build if the vendored data is incomplete or has duplicated verses.
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { validateWebBible } from "./lib/validate-web-bible.mjs";

const root = process.cwd();
const sourcePath = path.join(root, "data/web-bible-chapters.json.gz");
const outDir = path.join(root, "dist/bible-data/web");

const bible = JSON.parse(zlib.gunzipSync(fs.readFileSync(sourcePath)).toString("utf8"));
const { chapters, verses } = validateWebBible(bible);

fs.rmSync(outDir, { recursive: true, force: true });
for (const [key, chapter] of Object.entries(bible)) {
  const out = path.join(outDir, `${key}.json`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ reference: chapter.reference, verses: chapter.verses, translation: chapter.translation }));
}

console.log(`Bible JSON: ${chapters} chapters, ${verses} verses → ${path.relative(root, outDir)}/`);
