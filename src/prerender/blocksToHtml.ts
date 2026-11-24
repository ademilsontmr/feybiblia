import type { ContentBlock } from "@/data/articleTypes";
import { slugifyHeading } from "@/lib/headingSlug";
import { richTextToHtml, type PhraseLinkContext } from "./richText";

export function blocksToHtml(blocks: ContentBlock[], ctx?: PhraseLinkContext): string {
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.type === "p") {
      parts.push(`<p>${richTextToHtml(block.text, ctx)}</p>`);
    } else if (block.type === "h2") {
      const id = slugifyHeading(block.text);
      parts.push(`<h2 id="${escapeId(id)}">${escapeHtml(block.text)}</h2>`);
    } else if (block.type === "h3") {
      const id = slugifyHeading(block.text);
      parts.push(`<h3 id="${escapeId(id)}">${escapeHtml(block.text)}</h3>`);
    } else if (block.type === "ul") {
      parts.push("<ul>");
      for (const item of block.items) {
        parts.push(`<li>${richTextToHtml(item, ctx)}</li>`);
      }
      parts.push("</ul>");
    }
  }
  return parts.join("\n");
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeId(id: string): string {
  return id.replace(/[^a-z0-9-_]/g, "");
}
