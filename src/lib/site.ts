export const SITE_NAME = "Faith&Bible";
export const SITE_DOMAIN = "faithandbible.com";
export const SITE_URL = "https://faithandbible.com";
export const SITE_EMAIL = "smartxdigitalx@gmail.com";

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
