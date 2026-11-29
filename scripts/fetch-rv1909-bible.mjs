/**
 * Builds data/rv1909-bible-chapters.json.gz — the single source of Reina-Valera 1909 Scripture text for
 * prerendered chapter HTML and the /bible-data/ JSON the chapter page reads in the browser.
 *
 * Source: https://ebible.org/Scriptures/spaRV1909_usfm.zip (Reina-Valera 1909, public domain).
 * Spelling is lightly modernized (á → a as a standalone preposition, fué → fue, dió → dio, vió → vio, fuí → fui).
 * Run: npm run fetch:bible            (downloads the zip)
 *      npm run fetch:bible -- <dir>   (uses an already-unzipped USFM folder)
 */
import fs from "fs";
import os from "os";
import path from "path";
import zlib from "zlib";
import { execFileSync } from "child_process";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { BIBLE_TRANSLATION_LABEL } from "../src/data/bibleIndex.ts";
import { validateBible } from "./lib/validate-bible.mjs";

const root = process.cwd();
const outPath = path.join(root, "data/rv1909-bible-chapters.json");
const outGzPath = `${outPath}.gz`;
const ZIP_URL = "https://ebible.org/Scriptures/spaRV1909_usfm.zip";

/** USFM book codes in canonical (BIBLE_BOOK_ORDER) order. */
const USFM_CODES = [
  "GEN", "EXO", "LEV", "NUM", "DEU", "JOS", "JDG", "RUT", "1SA", "2SA", "1KI", "2KI", "1CH", "2CH", "EZR", "NEH",
  "EST", "JOB", "PSA", "PRO", "ECC", "SNG", "ISA", "JER", "LAM", "EZK", "DAN", "HOS", "JOL", "AMO", "OBA", "JON",
  "MIC", "NAM", "HAB", "ZEP", "HAG", "ZEC", "MAL", "MAT", "MRK", "LUK", "JHN", "ACT", "ROM", "1CO", "2CO", "GAL",
  "EPH", "PHP", "COL", "1TH", "2TH", "1TI", "2TI", "TIT", "PHM", "HEB", "JAS", "1PE", "2PE", "1JN", "2JN", "3JN",
  "JUD", "REV",
];

async function usfmDir() {
  if (process.argv[2]) return path.resolve(process.argv[2]);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rv1909-"));
  const zip = path.join(tmp, "rv1909.zip");
  const res = await fetch(ZIP_URL);
  if (!res.ok) throw new Error(`HTTP ${res.status} ${ZIP_URL}`);
  fs.writeFileSync(zip, Buffer.from(await res.arrayBuffer()));
  execFileSync("unzip", ["-oq", zip, "-d", path.join(tmp, "usfm")]);
  return path.join(tmp, "usfm");
}

const WORD_FIXES = { "fué": "fue", "fuí": "fui", "dió": "dio", "vió": "vio" };

function modernize(text) {
  return text
    .replace(/(^|[\s(¿¡«“"'—-])á(?=\s)/g, "$1a")
    .replace(/(^|[\s(¿¡«“"'—-])Á(?=\s)/g, "$1A")
    .replace(/(?<!\p{L})(fué|fuí|dió|vió)(?!\p{L})/giu, (w) => {
      const fixed = WORD_FIXES[w.toLowerCase()];
      if (w === w.toUpperCase()) return fixed.toUpperCase();
      return w[0] === w[0].toUpperCase() ? fixed[0].toUpperCase() + fixed.slice(1) : fixed;
    });
}

/** Chapter openings are printed with an all-caps first word ("EN el principio") — keep normal case. */
function fixDropCap(text) {
  return text.replace(/(?<!\p{L})(\p{Lu}{2,})(?!\p{L})/u, (w, _w, offset) => {
    const before = text.slice(0, offset).trim();
    const sentenceStart = !before || /[.:;!?]$/.test(before);
    return sentenceStart ? w[0] + w.slice(1).toLowerCase() : w.toLowerCase();
  });
}

function cleanInline(raw) {
  return modernize(
    raw
      .replace(/\\f\s.*?\\f\*/g, "")
      .replace(/\\x\s.*?\\x\*/g, "")
      .replace(/\\\+?w\s([^|\\]*)(?:\|[^\\]*)?\\\+?w\*/g, "$1")
      .replace(/\\\+?(add|nd|wj|qs|tl|bk|it|em|sc|k)\*/g, "")
      .replace(/\\\+?(add|nd|wj|qs|tl|bk|it|em|sc|k)\s/g, "")
      .replace(/\\[a-z0-9]+\*?/g, "")
      .replace(/\s+/g, " ")
      .replace(/\s+([,.;:!?)»])/g, "$1")
      .replace(/([¿¡(«])\s+/g, "$1")
      .trim()
  );
}

/** Returns { "<chapter>": [{verse, text}] } — poetry (\q) lines are joined with "\n". */
function parseUsfm(src) {
  const chapters = {};
  let chapter = 0;
  let current = null;
  let poetry = false;
  const lines = src.split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/^\\([a-z0-9]+)\s?(.*)$/);
    if (!m) {
      if (current && line.trim()) current.parts.push({ poetry, text: line });
      continue;
    }
    const [, tag, rest] = m;
    if (tag === "c") {
      chapter = parseInt(rest, 10);
      chapters[chapter] = [];
      current = null;
      continue;
    }
    if (/^(q\d?|qm\d?|qc|qr)$/.test(tag)) {
      poetry = true;
      if (rest.startsWith("\\v ")) {
        const vm = rest.match(/^\\v\s+(\d+)\S*\s*(.*)$/);
        current = { verse: parseInt(vm[1], 10), parts: [{ poetry, text: vm[2] }] };
        chapters[chapter].push(current);
      } else if (current && rest.trim()) current.parts.push({ poetry, text: rest });
      continue;
    }
    if (/^(p|m|pi\d?|mi|nb|li\d?|pc)$/.test(tag)) {
      poetry = false;
      if (rest.startsWith("\\v ")) {
        const vm = rest.match(/^\\v\s+(\d+)\S*\s*(.*)$/);
        current = { verse: parseInt(vm[1], 10), parts: [{ poetry, text: vm[2] }] };
        chapters[chapter].push(current);
      } else if (current && rest.trim()) current.parts.push({ poetry, text: rest });
      continue;
    }
    if (tag === "v") {
      const vm = rest.match(/^(\d+)\S*\s*(.*)$/);
      current = { verse: parseInt(vm[1], 10), parts: [{ poetry, text: vm[2] }] };
      chapters[chapter].push(current);
      continue;
    }
    if (tag === "b") continue;
    // headings / ids / titles (\s, \d, \mt, \h, \toc, \id, \ms, \r, \cl ...) are not verse text
  }
  const out = {};
  for (const [c, verses] of Object.entries(chapters)) {
    out[c] = verses.map((v) => {
      let text = "";
      v.parts.forEach((p, i) => {
        const t = cleanInline(p.text);
        if (!t) return;
        if (!text) text = t;
        else text += (p.poetry || v.parts[i - 1]?.poetry ? "\n" : " ") + t;
      });
      return { verse: v.verse, text };
    });
  }
  return out;
}

const dir = await usfmDir();
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".usfm"));
const books = listBibleBooks();
if (books.length !== USFM_CODES.length) throw new Error("Book list / USFM code mismatch");

const bible = {};
books.forEach((book, i) => {
  const code = USFM_CODES[i];
  const file = files.find((f) => new RegExp(`^\\d+-${code}`).test(f));
  if (!file) throw new Error(`Missing USFM for ${code}`);
  const parsed = parseUsfm(fs.readFileSync(path.join(dir, file), "utf8"));
  for (const [c, verses] of Object.entries(parsed)) {
    const sorted = verses.filter((v) => v.text).sort((a, b) => a.verse - b.verse);
    if (sorted[0]?.verse === 1) sorted[0] = { ...sorted[0], text: fixDropCap(sorted[0].text) };
    const entry = { reference: `${book.name} ${c}`, verses: sorted, translation: BIBLE_TRANSLATION_LABEL };
    const nums = sorted.map((v) => v.verse);
    const omitted = [];
    for (let n = 1; n <= Math.max(...nums); n++) if (!nums.includes(n)) omitted.push(n);
    if (omitted.length) entry.omittedVerses = omitted;
    bible[`${book.slug}/${c}`] = entry;
  }
});

const { chapters, verses } = validateBible(bible);
fs.mkdirSync(path.dirname(outPath), { recursive: true });
const payload = JSON.stringify(bible);
fs.writeFileSync(outGzPath, zlib.gzipSync(payload));
const mb = (fs.statSync(outGzPath).size / (1024 * 1024)).toFixed(2);
console.log(`Wrote ${path.relative(root, outGzPath)} (${chapters} chapters, ${verses} verses, ${mb} MB gzipped)`);
