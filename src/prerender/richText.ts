import { escapeHtml } from "./escape";
import { linkTo } from "@/lib/site";

const MARKDOWN_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const MARKDOWN_BOLD = /\*\*([^*]+)\*\*/g;

function plainWithBoldToHtml(text: string): string {
  let last = 0;
  const parts: string[] = [];
  const re = new RegExp(MARKDOWN_BOLD.source, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    parts.push(escapeHtml(text.slice(last, m.index)));
    parts.push(`<strong>${escapeHtml(m[1])}</strong>`);
    last = m.index + m[0].length;
  }
  parts.push(escapeHtml(text.slice(last)));
  return parts.join("");
}

function isSafePath(href: string): boolean {
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  return href.startsWith("https://faithandbible.com/");
}

function normalizeHref(href: string): string {
  if (href.startsWith("https://faithandbible.com")) {
    href = href.replace("https://faithandbible.com", "");
  }
  if (href.startsWith("/") && !href.startsWith("//")) {
    return linkTo(href);
  }
  return href;
}

/** Markdown links → HTML anchors for static prerender (matches in-app internal URLs). */
export function richTextToHtml(text: string): string {
  let last = 0;
  const parts: string[] = [];
  const re = new RegExp(MARKDOWN_LINK.source, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    parts.push(plainWithBoldToHtml(text.slice(last, m.index)));
    const label = m[1];
    const href = m[2];
    if (isSafePath(href)) {
      const path = normalizeHref(href);
      parts.push(`<a href="${escapeHtml(path)}">${escapeHtml(label)}</a>`);
    } else {
      parts.push(`<a href="${escapeHtml(href)}" rel="noopener noreferrer">${escapeHtml(label)}</a>`);
    }
    last = m.index + m[0].length;
  }
  parts.push(plainWithBoldToHtml(text.slice(last)));
  return parts.join("");
}
