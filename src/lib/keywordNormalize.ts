export function normalizeKeywords(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}
