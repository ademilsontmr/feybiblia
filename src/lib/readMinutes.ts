import type { ContentBlock, ProtestantArticle } from "@/data/articleTypes";

/** Typical adult reading speed for informational Spanish (~200–230 wpm). */
const WORDS_PER_MINUTE = 215;

export function countWordsInBlocks(blocks: ContentBlock[]): number {
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.type === "ul") {
      parts.push(...block.items);
    } else {
      parts.push(block.text);
    }
  }
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}

export function computeReadMinutes(blocks: ContentBlock[]): number {
  const words = countWordsInBlocks(blocks);
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export function getArticleReadMinutes(article: ProtestantArticle): number {
  return computeReadMinutes(article.blocks);
}
