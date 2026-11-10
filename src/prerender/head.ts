import { absoluteUrl } from "@/lib/site";
import { escapeAttr, escapeHtml } from "./escape";

export type PrerenderHead = {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  ogType?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function buildHeadInjection(head: PrerenderHead): string {
  const url = absoluteUrl(head.path);
  const robots =
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const lines: string[] = [
    "<!-- static prerender -->",
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
    `<meta name="robots" content="${robots}" />`,
  ];
  if (head.keywords) {
    lines.push(`<meta name="keywords" content="${escapeAttr(head.keywords)}" />`);
  }
  lines.push(`<meta property="og:title" content="${escapeAttr(head.title)}" />`);
  lines.push(`<meta property="og:description" content="${escapeAttr(head.description)}" />`);
  lines.push(`<meta property="og:url" content="${escapeAttr(url)}" />`);
  lines.push(`<meta property="og:type" content="${escapeAttr(head.ogType ?? "website")}" />`);
  lines.push(`<meta name="twitter:title" content="${escapeAttr(head.title)}" />`);
  lines.push(`<meta name="twitter:description" content="${escapeAttr(head.description)}" />`);

  const ld = head.jsonLd
    ? Array.isArray(head.jsonLd)
      ? head.jsonLd
      : [head.jsonLd]
    : [];
  for (const item of ld) {
    lines.push(
      `<script type="application/ld+json">${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`
    );
  }
  return lines.join("\n");
}

export function applyHeadToTemplate(html: string, head: PrerenderHead): string {
  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(head.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(head.description)}" />`
  );
  out = out.replace("</head>", `${buildHeadInjection(head)}\n</head>`);
  return out;
}
