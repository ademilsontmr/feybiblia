/**
 * Normalizes a keyword string for uniqueness comparisons. Lowercases, collapses whitespace and strips
 * Spanish diacritics so "oración" and "oracion" compare equal.
 */
export function normalizeKeywords(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}
