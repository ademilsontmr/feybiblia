import { SITE_NAME, absoluteUrl } from "@/lib/site";

/** Open Graph image size used for every generated card (scripts/generate-og-images.mjs). */
export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export const OG_DEFAULT_PATH = "/og-image.png";
export const OG_DEFAULT_ALT = `${SITE_NAME} — guías bíblicas, versículos y oraciones protestantes en español`;

/** Pages that never get their own card (not indexed). */
const NO_CARD = new Set(["/pago", "/pago-exitoso", "/resultados-del-test", "/resultado", "/404"]);

function cleanPath(pathname: string): string {
  const p = pathname.split(/[?#]/)[0].replace(/\/+$/, "");
  return p || "/";
}

/**
 * Site path of the generated card for a page. Chapters share their book's card
 * (/biblia/juan/3 → /og/biblia/juan.png); unknown or non-indexed pages use the default image.
 */
export function ogImagePathFor(pathname: string): string {
  const p = cleanPath(pathname);
  if (NO_CARD.has(p)) return OG_DEFAULT_PATH;
  if (p === "/") return "/og/inicio.png";
  const chapter = p.match(/^\/biblia\/([a-z0-9-]+)\/\d+$/);
  if (chapter) return `/og/biblia/${chapter[1]}.png`;
  return `/og${p}.png`;
}

/** File the generator writes for a route (relative to public/). */
export function ogImageFileFor(pathname: string): string {
  return ogImagePathFor(pathname).replace(/^\//, "");
}

export type OgImage = { url: string; alt: string; width: number; height: number; type: string };

/** Absolute card URL + alt text for a page; the alt names the page and the site. */
export function ogImageFor(pathname: string, pageTitle: string): OgImage {
  const path = ogImagePathFor(pathname);
  const title = pageTitle
    .replace(/\s*\|\s*Fe y Biblia\s*$/, "")
    .replace(/^Fe y Biblia\s*\|\s*/, "")
    .replace(/\s*\|\s*/g, ": ")
    .trim();
  const alt =
    path === OG_DEFAULT_PATH || !title
      ? OG_DEFAULT_ALT
      : title.includes(SITE_NAME)
        ? title
        : `${title} — ${SITE_NAME}`;
  return { url: absoluteUrl(path), alt, width: OG_WIDTH, height: OG_HEIGHT, type: "image/png" };
}
