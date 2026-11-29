export type PillarId =
  | "biblia"
  | "oraciones"
  | "devocionales"
  | "estudio-biblico"
  | "protestantismo"
  | "vida-cristiana";

export type Pillar = {
  id: PillarId;
  path: `/${string}`;
  navLabel: string;
  /** Compact label for the desktop header. */
  navShort: string;
  badge?: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  keywords: string;
};

export const PILLARS: Pillar[] = [
  {
    id: "biblia",
    path: "/biblia",
    navLabel: "Santa Biblia",
    navShort: "Biblia",
    badge: "Pilar principal",
    seoTitle: "Santa Biblia en línea: 66 libros, versículos y estudio | Fe y Biblia",
    seoDescription:
      "Lee y busca en la Biblia protestante (66 libros) en Reina-Valera 1909. Explicaciones de versículos, guías por capítulo y herramientas para conocer las Escrituras, de Génesis a Apocalipsis.",
    h1: "La Santa Biblia",
    intro:
      "Fe y Biblia se centra en Sola Scriptura: los 66 libros del canon protestante, organizados para leer, buscar y descubrir cada día. Lee capítulo por capítulo en línea, explora guías de estudio y forma hábitos que te mantengan en la Palabra de Dios.",
    keywords:
      "Santa Biblia en línea, 66 libros de la Biblia, versículos bíblicos, lectura de las Escrituras, Biblia Reina-Valera",
  },
  {
    id: "oraciones",
    path: "/oraciones",
    navLabel: "Oraciones cristianas",
    navShort: "Oraciones",
    seoTitle: "Oraciones cristianas para sanidad, paz y fortaleza | Fe y Biblia",
    seoDescription:
      "Oraciones bíblicas para la ansiedad, la familia, la sanidad, la gratitud y la fortaleza espiritual. Aprende el Padre Nuestro y modelos de oración basados en las Escrituras.",
    h1: "Oraciones cristianas",
    intro:
      "Oraciones basadas en la Biblia: para sanidad, protección, familia, ansiedad, gratitud y una fe que necesita fortalecerse. Usa nuestras guías moldeadas por las Escrituras para la mañana, la noche y los momentos de crisis.",
    keywords: "oraciones cristianas, oración para la ansiedad, Padre Nuestro, oración de la mañana bíblica",
  },
  {
    id: "devocionales",
    path: "/devocionales",
    navLabel: "Devocionales diarios",
    navShort: "Devocionales",
    seoTitle: "Devocionales diarios y planes de lectura bíblica | Fe y Biblia",
    seoDescription:
      "Devocionales bíblicos diarios, reflexiones del versículo del día y planes de lectura anuales para pasar tiempo constante en la Palabra de Dios.",
    h1: "Devocionales diarios",
    intro:
      "Reflexiones diarias, planes de lectura de un año y de 90 días, y mensajes bíblicos para cada día de la semana: devocionales breves, con las Escrituras primero, para un ritmo sostenible con Dios.",
    keywords: "devocional diario, versículo bíblico del día, plan de lectura de la Biblia en un año",
  },
  {
    id: "estudio-biblico",
    path: "/estudio-biblico",
    navLabel: "Estudio bíblico",
    navShort: "Estudio bíblico",
    seoTitle: "Guías de estudio bíblico por libro, tema y personaje | Fe y Biblia",
    seoDescription:
      "Recursos protestantes de estudio bíblico: resúmenes de libros, contexto por capítulo, personajes clave, estudios temáticos y preguntas de aplicación.",
    h1: "Estudio bíblico",
    intro:
      "Estudia la Biblia por libro, capítulo, personaje, pasaje y tema: contexto, bosquejos, referencias cruzadas y aplicación centrada en el evangelio para grupos y lectores individuales.",
    keywords: "guía de estudio bíblico, cómo estudiar la Biblia, estudio del evangelio de Juan, estudio bíblico temático",
  },
  {
    id: "protestantismo",
    path: "/protestantismo",
    navLabel: "Protestantismo",
    navShort: "Protestantismo",
    seoTitle: "Fe protestante, la Reforma y denominaciones | Fe y Biblia",
    seoDescription:
      "El cristianismo protestante explicado: cronología de la Reforma, las Cinco Solas, la claridad del evangelio, denominaciones (bautista, luterana, metodista) y diferencias entre protestantes y católicos.",
    h1: "Protestantismo",
    intro:
      "Once guías a fondo sobre la Reforma, la Contrarreforma, la cronología de Martín Lutero, las denominaciones, las Cinco Solas, la claridad del evangelio y las preguntas entre protestantes y católicos, pensadas para los hispanohablantes.",
    keywords:
      "protestantismo guías de la Reforma, Cinco Solas Martín Lutero, denominaciones evangélicas en Latinoamérica",
  },
  {
    id: "vida-cristiana",
    path: "/vida-cristiana",
    navLabel: "Vida cristiana",
    navShort: "Vida cristiana",
    seoTitle: "Vida cristiana: fe, familia y vida diaria | Fe y Biblia",
    seoDescription:
      "Enseñanza bíblica práctica sobre el matrimonio, la crianza, el trabajo, la salud mental y el discipulado en la vida cristiana protestante de cada día.",
    h1: "Vida cristiana",
    intro:
      "Diez guías a fondo: el culto familiar, el pacto matrimonial, versículos para el duelo y el perdón, la salud mental, el discipulado de los niños y el trabajo diario como adoración, para creyentes de habla hispana entre domingo y domingo.",
    keywords: "vida cristiana, matrimonio bíblico, la fe y la ansiedad, crianza cristiana",
  },
];

export function getPillar(id: PillarId): Pillar | undefined {
  return PILLARS.find((p) => p.id === id);
}

/** React Router paths from Cloudflare often end with `/`; pillar.path does not. */
export function getPillarByPath(pathname: string): Pillar | undefined {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PILLARS.find((p) => p.path === normalized);
}
