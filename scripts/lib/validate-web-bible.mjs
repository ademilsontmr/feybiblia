import { listBibleBooks } from "../../src/lib/bibleBooks.ts";

/**
 * Throws unless every Protestant-canon chapter is present with verses numbered 1..N exactly once
 * (except the chapter's declared `omittedVerses`) and no empty or footnote-polluted text.
 * Duplicate or truncated chapters hurt indexing.
 */
export function validateWebBible(bible) {
  const problems = [];
  let chapters = 0;
  let verses = 0;
  for (const book of listBibleBooks()) {
    for (let c = 1; c <= book.chapters; c++) {
      const key = `${book.slug}/${c}`;
      const list = bible[key]?.verses;
      if (!list?.length) {
        problems.push(`${key}: missing`);
        continue;
      }
      chapters++;
      verses += list.length;
      const numbers = list.map((v) => v.verse);
      if (new Set(numbers).size !== numbers.length) problems.push(`${key}: duplicate verse numbers`);
      const omitted = new Set(bible[key].omittedVerses ?? []);
      const expected = [];
      for (let n = 1; n <= Math.max(...numbers); n++) if (!omitted.has(n)) expected.push(n);
      if (expected.join(",") !== numbers.join(",")) {
        problems.push(`${key}: verses ${numbers.join(",")} do not match 1..${Math.max(...numbers)}`);
      }
      for (const v of list) {
        if (!v.text?.trim()) problems.push(`${key}:${v.verse} empty`);
        if (/\d+:\d+\s+(The|NU|TR|or,)/.test(v.text)) problems.push(`${key}:${v.verse} footnote text`);
      }
    }
  }
  if (problems.length) {
    throw new Error(`WEB Bible data invalid (${problems.length} problems):\n${problems.slice(0, 20).join("\n")}`);
  }
  return { chapters, verses };
}
