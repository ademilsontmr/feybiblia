export const BLOG_PAGE_SIZE = 9;

export function getBlogTotalPages(totalArticles: number): number {
  return Math.max(1, Math.ceil(totalArticles / BLOG_PAGE_SIZE));
}

export function parseBlogPageParam(raw: string | null, totalPages: number): number {
  const parsed = parseInt(raw ?? "1", 10);
  if (!Number.isFinite(parsed) || parsed < 1) return 1;
  if (parsed > totalPages) return totalPages;
  return parsed;
}

export function blogPageUrl(page: number): string {
  if (page <= 1) return "/blog/";
  return `/blog/?page=${page}`;
}

/** Up to 7 page buttons with ellipsis for large page counts. */
export function getVisibleBlogPages(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "ellipsis")[] = [1];
  if (current > 3) pages.push("ellipsis");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let p = start; p <= end; p++) pages.push(p);

  if (current < total - 2) pages.push("ellipsis");
  pages.push(total);
  return pages;
}
