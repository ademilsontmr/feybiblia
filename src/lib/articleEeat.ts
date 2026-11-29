import type { ProtestantArticle } from "@/data/articleTypes";
import type { Pillar } from "@/lib/pillars";
import { slugifyHeading } from "@/lib/headingSlug";

export type ArticleSource = { label: string; url: string };
export type ArticleFaqItem = { question: string; answer: string };

export const EDITORIAL_TEAM_NAME = "Equipo editorial de Fe y Biblia";

export const EDITORIAL_MISSION =
  "El equipo editorial de Fe y Biblia investiga la enseñanza bíblica protestante, la oración, la devoción y la vida de iglesia. Antes de publicarse, cada guía se revisa para asegurar su fidelidad a las Escrituras, su claridad y su utilidad para el discipulado diario.";

/** Default content review stamp when an article has no custom `updated` field. */
export const DEFAULT_CONTENT_REVIEWED = "2026-11-09";

export const DEFAULT_UPDATE_NOTE =
  "Revisado para mayor claridad, exactitud en las referencias bíblicas y fidelidad a la doctrina protestante histórica.";

export const DEFAULT_SOURCES: ArticleSource[] = [
  {
    label: "Reina-Valera 1909 (dominio público) — Bible Gateway",
    url: "https://www.biblegateway.com/versions/Reina-Valera-1909-RVR1909-Biblia/",
  },
  {
    label: "Sociedades Bíblicas Unidas",
    url: "https://www.unitedbiblesocieties.org/",
  },
  {
    label: "Christian Classics Ethereal Library (biblioteca de clásicos cristianos)",
    url: "https://ccel.org/",
  },
];

const PILLAR_FAQ: Record<string, ArticleFaqItem[]> = {
  biblia: [
    {
      question: "¿Qué traducción de la Biblia usa Fe y Biblia?",
      answer:
        "Citamos las Escrituras en la Reina-Valera 1909, una traducción protestante clásica de dominio público. Para un estudio más profundo, compárala con una traducción moderna en español.",
    },
    {
      question: "¿Esta guía reemplaza a un pastor o a un grupo de estudio?",
      answer:
        "No. Los artículos apoyan tu lectura personal; la enseñanza de la iglesia local y la rendición de cuentas siguen siendo esenciales.",
    },
  ],
  oraciones: [
    {
      question: "¿Estas oraciones pertenecen a una sola denominación?",
      answer:
        "Las oraciones siguen patrones bíblicos (alabanza, confesión, gratitud y petición) que comparten las tradiciones protestantes.",
    },
    {
      question: "¿Puedo orar estas palabras tal como están?",
      answer:
        "Sí. Úsalas tal como están escritas o adáptalas con tus propias palabras. Dios escucha la oración sincera en el nombre de Cristo.",
    },
  ],
  devocionales: [
    {
      question: "¿Cuánto tiempo debe durar un devocional diario?",
      answer:
        "Muchos lectores dedican de 10 a 15 minutos a las Escrituras y a una breve reflexión. La constancia importa más que la duración.",
    },
    {
      question: "¿Qué pasa si me salto un día?",
      answer:
        "Retoma al día siguiente sin culpa. La devoción es una relación, no una racha que mantener.",
    },
  ],
  "estudio-biblico": [
    {
      question: "¿Necesito estudios en un seminario para estudiar la Biblia?",
      answer:
        "No. El contexto, la oración y una buena traducción te llevan lejos. Las guías de estudio y los maestros de tu iglesia te ayudan a crecer.",
    },
    {
      question: "¿Cómo interpretan los protestantes los pasajes difíciles?",
      answer:
        "La Escritura interpreta a la Escritura: los pasajes más claros iluminan los más difíciles, dentro de la historia del evangelio de Cristo.",
    },
  ],
  protestantismo: [
    {
      question: "¿Es Fe y Biblia neutral respecto a la enseñanza católica?",
      answer:
        "Explicamos con claridad las convicciones protestantes, incluidas las diferencias sobre la autoridad y la salvación, sin hostilidad hacia las personas.",
    },
    {
      question: "¿Dónde puedo leer fuentes originales de la Reforma?",
      answer:
        "Muchas obras de los reformadores son de dominio público en CCEL y archivos similares; en Fuentes enlazamos sitios de referencia confiables.",
    },
  ],
  "vida-cristiana": [
    {
      question: "¿Las guías prácticas son legalistas?",
      answer:
        "Los artículos sobre hábitos apuntan a la gratitud y al amor, no a ganar el favor de Dios. La santificación fluye de la gracia ya recibida en Cristo.",
    },
    {
      question: "¿Cuándo debo buscar consejo pastoral?",
      answer:
        "Ante patrones de pecado, crisis matrimoniales, abuso o problemas de salud mental, habla con un pastor preparado o con un consejero profesional.",
    },
  ],
};

const GLOBAL_FAQ: ArticleFaqItem[] = [
  {
    question: "¿Quién escribe los artículos de Fe y Biblia?",
    answer:
      "Las guías son investigadas y editadas por el equipo editorial de Fe y Biblia, con revisión de su exactitud teológica y su claridad.",
  },
  {
    question: "¿Con qué frecuencia se actualizan los artículos?",
    answer:
      "Revisamos las guías cuando la redacción doctrinal, las citas o la facilidad de uso necesitan mejorar. La fecha de actualización al inicio refleja la revisión más reciente.",
  },
];

/** Last review date; never earlier than the publication date (new articles default to their own date). */
export function getArticleUpdated(article: Pick<ProtestantArticle, "updated"> & { published?: string }): string {
  const reviewed = article.updated ?? DEFAULT_CONTENT_REVIEWED;
  return article.published && article.published > reviewed ? article.published : reviewed;
}

export function getArticleUpdateNote(article: Pick<ProtestantArticle, "updateNote">): string {
  return article.updateNote ?? DEFAULT_UPDATE_NOTE;
}

export function getArticleSources(article: ProtestantArticle): ArticleSource[] {
  return article.sources?.length ? article.sources : DEFAULT_SOURCES;
}

export const CATHOLIC_CONTEXT_PARAGRAPH =
  "Fe y Biblia explica este tema desde una perspectiva protestante. Los cristianos católicos responden a las mismas preguntas desde su propia enseñanza: [Guide Catholic](https://guidecatholic.com/) recorre la fe y la práctica católicas (en inglés), y [Catholic Bible Online](https://catholicbibleonline.com/) permite leer la Biblia católica (en inglés), incluidos los libros que las iglesias protestantes no consideran base de doctrina.";

/** Roman Catholic topics. The creed phrase "santa iglesia católica" means universal, not Rome. */
export function articleMentionsCatholicism(article: ProtestantArticle): boolean {
  const chunks: string[] = [article.title, article.description, article.keywords];
  for (const block of article.blocks) {
    if (block.type === "ul") chunks.push(...block.items);
    else chunks.push(block.text);
  }
  for (const item of article.faq ?? []) {
    chunks.push(item.q, item.a);
  }
  const text = chunks
    .join(" ")
    .toLowerCase()
    .replace(/(santa )?iglesia cat[oó]lica( y apost[oó]lica)? universal/g, "")
    .replace(/santa iglesia cat[oó]lica/g, "")
    .replace(/holy catholic/g, "");
  return /(^|[^\p{L}])(catolicismo|cat[oó]lic[oa]s?|contrarreforma|contra-reforma|concilio de trento|catholic)(?![\p{L}])/u.test(text);
}

export function withCatholicContext(blocks: ProtestantArticle["blocks"], article: ProtestantArticle) {
  if (!articleMentionsCatholicism(article)) return blocks;
  if (blocks.some((block) => block.type !== "ul" && block.text.includes("guidecatholic.com"))) return blocks;
  return [...blocks, { type: "p" as const, text: CATHOLIC_CONTEXT_PARAGRAPH }];
}

export function getArticleFaq(article: ProtestantArticle): ArticleFaqItem[] {
  const pillarFaqs = PILLAR_FAQ[article.pillar] ?? [];
  const custom = article.faq?.map((f) => ({ question: f.q, answer: f.a })) ?? [];
  if (custom.length) return [...custom, ...GLOBAL_FAQ.slice(0, 1)];
  return [...pillarFaqs, ...GLOBAL_FAQ];
}

export function getTocFromArticle(article: ProtestantArticle): { id: string; label: string }[] {
  return article.blocks
    .filter((b): b is { type: "h2"; text: string } => b.type === "h2")
    .map((b) => ({ id: slugifyHeading(b.text), label: b.text }));
}

export function formatArticleDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  const date = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date(iso);
  return date.toLocaleDateString("es", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function articleBreadcrumbs(pillar: Pillar, articleTitle: string) {
  return [
    { label: "Inicio", to: "/" },
    { label: pillar.navLabel, to: pillar.path },
    { label: articleTitle, to: null as string | null },
  ];
}
