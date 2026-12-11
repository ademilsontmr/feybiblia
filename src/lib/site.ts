export const SITE_NAME = "Fe y Biblia";
export const SITE_DOMAIN = "feybiblia.com";
export const SITE_URL = "https://feybiblia.com";
export const SITE_EMAIL = "smartxdigitalx@gmail.com";

/** True for asset paths like `/favicon.svg` (no trailing slash in canonical URLs). */
function pathLooksLikeFile(pathname: string): boolean {
  return /\.[a-zA-Z0-9]+$/.test(pathname);
}

/**
 * Absolute URL for canonical, Open Graph, and JSON-LD.
 * HTML routes use a trailing slash to match hosting (308 → `/path/`).
 */
export function absoluteUrl(path = "/") {
  if (!path || path === "/") return `${SITE_URL}/`;
  const full = path.startsWith("/") ? path : `/${path}`;
  const q = full.indexOf("?");
  const pathname = q >= 0 ? full.slice(0, q) : full;
  const search = q >= 0 ? full.slice(q) : "";
  const pathnameOut =
    pathLooksLikeFile(pathname) || pathname.endsWith("/") ? pathname : `${pathname}/`;
  return `${SITE_URL}${pathnameOut}${search}`;
}

/** Router pathname and sitemap loc path — trailing slash on HTML routes. */
export function canonicalPathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  if (pathLooksLikeFile(pathname) || pathname.endsWith("/")) return pathname;
  return `${pathname}/`;
}

/** Sitemap & audits: compare router paths to `<loc>` path segments. */
export function sitemapPath(path = "/") {
  if (!path || path === "/") return "/";
  const full = path.startsWith("/") ? path : `/${path}`;
  const pathname = full.split("?")[0]!;
  return canonicalPathname(pathname);
}

/** React Router `to` — same shape as canonical path (slash before query in URLs). */
export function linkTo(path: string): string {
  if (!path || path === "/") return "/";
  const full = path.startsWith("/") ? path : `/${path}`;
  const q = full.indexOf("?");
  const pathname = q >= 0 ? full.slice(0, q) : full;
  const search = q >= 0 ? full.slice(q) : "";
  return `${canonicalPathname(pathname)}${search}`;
}

/** Appends " | Fe y Biblia" only while the full title stays within ~65 chars (Google's display width). */
export function withBrand(title: string, max = 65): string {
  const branded = `${title} | ${SITE_NAME}`;
  return branded.length <= max ? branded : title;
}

/**
 * schema.org / Open Graph datetime: a bare "YYYY-MM-DD" becomes a full ISO 8601 datetime with a timezone
 * (Google flags dates without one). Noon UTC keeps the same calendar day in every American timezone.
 */
export function isoDateTime(date: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T12:00:00+00:00` : date;
}
