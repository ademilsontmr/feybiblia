import { absoluteUrl, isoDateTime } from "@/lib/site";
import { ogImageFor } from "@/lib/ogImage";
import { escapeAttr, escapeHtml } from "./escape";

export type PrerenderHead = {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  ogType?: string;
  /** article:published_time / modified_time / section (Open Graph article). */
  article?: { publishedTime?: string; modifiedTime?: string; section?: string };
  /** What the share card shows, if not the page title (chapters show their book's card). */
  imageTitle?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function buildHeadInjection(head: PrerenderHead): string {
  const url = absoluteUrl(head.path);
  const robots =
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  /** `data-rh` lets react-helmet-async replace these on hydration instead of duplicating them. */
  const rh = 'data-rh="true"';
  const lines: string[] = [
    "<!-- static prerender -->",
    `<link rel="canonical" href="${escapeAttr(url)}" ${rh} />`,
    `<meta name="robots" content="${robots}" ${rh} />`,
    `<link rel="alternate" hreflang="es" href="${escapeAttr(url)}" ${rh} />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(url)}" ${rh} />`,
  ];
  if (head.keywords) {
    lines.push(`<meta name="keywords" content="${escapeAttr(head.keywords)}" ${rh} />`);
  }
  lines.push(`<meta property="og:title" content="${escapeAttr(head.title)}" ${rh} />`);
  lines.push(`<meta property="og:description" content="${escapeAttr(head.description)}" ${rh} />`);
  lines.push(`<meta property="og:url" content="${escapeAttr(url)}" ${rh} />`);
  lines.push(`<meta property="og:type" content="${escapeAttr(head.ogType ?? "website")}" ${rh} />`);
  if (head.article?.publishedTime)
    lines.push(`<meta property="article:published_time" content="${escapeAttr(isoDateTime(head.article.publishedTime))}" ${rh} />`);
  if (head.article?.modifiedTime)
    lines.push(`<meta property="article:modified_time" content="${escapeAttr(isoDateTime(head.article.modifiedTime))}" ${rh} />`);
  if (head.article?.section)
    lines.push(`<meta property="article:section" content="${escapeAttr(head.article.section)}" ${rh} />`);
  const image = ogImageFor(head.path, head.imageTitle ?? head.title);
  lines.push(`<meta property="og:image" content="${escapeAttr(image.url)}" ${rh} />`);
  lines.push(`<meta property="og:image:secure_url" content="${escapeAttr(image.url)}" ${rh} />`);
  lines.push(`<meta property="og:image:type" content="${image.type}" ${rh} />`);
  lines.push(`<meta property="og:image:width" content="${image.width}" ${rh} />`);
  lines.push(`<meta property="og:image:height" content="${image.height}" ${rh} />`);
  lines.push(`<meta property="og:image:alt" content="${escapeAttr(image.alt)}" ${rh} />`);
  lines.push(`<meta name="twitter:image" content="${escapeAttr(image.url)}" ${rh} />`);
  lines.push(`<meta name="twitter:image:alt" content="${escapeAttr(image.alt)}" ${rh} />`);
  lines.push(`<meta name="twitter:title" content="${escapeAttr(head.title)}" ${rh} />`);
  lines.push(`<meta name="twitter:description" content="${escapeAttr(head.description)}" ${rh} />`);

  const ld = head.jsonLd
    ? Array.isArray(head.jsonLd)
      ? head.jsonLd
      : [head.jsonLd]
    : [];
  for (const item of ld) {
    lines.push(
      `<script type="application/ld+json" ${rh}>${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`
    );
  }
  return lines.join("\n");
}

/** Template meta that buildHeadInjection re-emits per page; leaving them causes duplicates (first one wins for social crawlers). */
const TEMPLATE_META_REPLACED = [
  /<meta\s+name="robots"\s+content="[^"]*"(?:\s+data-rh="true")?\s*\/?>\s*/g,
  /<meta\s+property="og:(?:title|description|url|type)"\s+content="[^"]*"(?:\s+data-rh="true")?\s*\/?>\s*/g,
  /<meta\s+name="twitter:(?:title|description|image|image:alt)"\s+content="[^"]*"(?:\s+data-rh="true")?\s*\/?>\s*/g,
  /<meta\s+property="og:image(?::[a-z_]+)?"\s+content="[^"]*"(?:\s+data-rh="true")?\s*\/?>\s*/g,
];

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Inject react-helmet-async server output; template tags with the same name/property are dropped. */
export function applyHelmetHeadToTemplate(html: string, headHtml: string): string {
  let out = html.replace(/<title>[\s\S]*?<\/title>\s*/, "");
  const keys = new Set(
    [...headHtml.matchAll(/<meta[^>]*\s(?:name|property)="([^"]+)"/g)].map((m) => m[1])
  );
  for (const key of keys) {
    const re = new RegExp(
      `<meta\\s+(?:name|property)="${escapeRegExp(key)}"\\s+content="[^"]*"(?:\\s+data-rh="true")?\\s*\\/?>\\s*`,
      "g"
    );
    out = out.replace(re, "");
  }
  return out.replace("</head>", `<!-- static prerender (ssr) -->\n${headHtml}\n</head>`);
}

export function applyHeadToTemplate(html: string, head: PrerenderHead): string {
  let out = html;
  for (const re of TEMPLATE_META_REPLACED) {
    out = out.replace(re, "");
  }
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(head.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"(?:\s+data-rh="true")?\s*\/?>/,
    `<meta name="description" content="${escapeAttr(head.description)}" data-rh="true" />`
  );
  // Tags PageSEO also renders: mark them so react-helmet replaces them on hydration instead of duplicating.
  out = out.replace(
    /<meta\s+(name|property)="(publisher|article:publisher|twitter:card)"\s+content="([^"]*)"\s*\/?>/g,
    '<meta $1="$2" content="$3" data-rh="true" />'
  );
  out = out.replace("</head>", `${buildHeadInjection(head)}\n</head>`);
  return out;
}
