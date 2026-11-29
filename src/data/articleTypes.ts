import type { PillarId } from "@/lib/pillars";
import { linkTo } from "@/lib/site";

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

/** Subject of a biography article; emitted as a schema.org Person in the Article's `about`. */
export type ArticlePerson = {
  name: string;
  alternateName?: string[];
  /** ISO date or year, e.g. "1509-07-10" or "1509". */
  birthDate?: string;
  deathDate?: string;
  birthPlace?: string;
  deathPlace?: string;
  nationality?: string;
  /** Short role, e.g. "Reformador protestante". */
  jobTitle?: string;
  /** Authoritative profile URLs (Wikipedia es/en, Wikidata, Britannica). */
  sameAs?: string[];
};

export type ProtestantArticle = {
  pillar: PillarId;
  slug: string;
  title: string;
  description: string;
  keywords: string;
  published: string;
  /** Last editorial review (E-E-A-T). Falls back to site default when omitted. */
  updated?: string;
  /** Short changelog shown in the update banner. */
  updateNote?: string;
  readMinutes: number;
  blocks: ContentBlock[];
  sources?: { label: string; url: string }[];
  faq?: { q: string; a: string }[];
  /** Set on biographies: the person the article is about. */
  person?: ArticlePerson;
};

/** Light article record shipped to every page (no body, FAQ, or sources). `readMinutes` is computed from the body. */
export type ArticleMeta = Pick<
  ProtestantArticle,
  "pillar" | "slug" | "title" | "description" | "keywords" | "published" | "updated" | "updateNote" | "readMinutes"
>;

export function articlePath(article: Pick<ProtestantArticle, "pillar" | "slug">): string {
  return linkTo(`/${article.pillar}/${article.slug}`);
}
