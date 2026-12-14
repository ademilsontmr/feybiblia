/**
 * Head and intro text of the verse tools and hub. The React pages and the build-time prerender both read
 * these, so the HTML a crawler fetches and the page a reader sees never drift apart.
 */
export type VerseToolPage = {
  path: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Visible breadcrumb label for the page itself. */
  crumb: string;
};

export const DAILY_VERSE_PAGE: VerseToolPage = {
  path: "/versiculo-biblico-del-dia",
  title: "Versículo del día de hoy: corto y con reflexión | Fe y Biblia",
  description:
    "El versículo bíblico de hoy, corto y en la Reina-Valera 1909, con una reflexión guiada para orar y meditar. Cambia cada día y enlaza al capítulo completo.",
  h1: "Versículo bíblico del día de hoy",
  lead: "Un pasaje corto de las Escrituras para la fecha de hoy, citado en la Reina-Valera 1909, con una reflexión en tres pasos y el capítulo completo a un clic.",
  crumb: "Versículo del día",
};

export const RANDOM_VERSE_PAGE: VerseToolPage = {
  path: "/versiculo-aleatorio",
  title: "Versículos aleatorios de la Biblia (RV1909) | Fe y Biblia",
  description:
    "Genera versículos aleatorios de la Biblia en la Reina-Valera 1909: toca el botón y recibe un texto nuevo para orar, meditar o memorizar, con su capítulo.",
  h1: "Versículo bíblico aleatorio",
  lead: "Toca el botón para sacar otro pasaje del canon protestante cuando quieras un texto nuevo para orar o memorizar.",
  crumb: "Versículo aleatorio",
};

export const VERSES_HUB_PAGE: VerseToolPage = {
  path: "/versiculos-biblicos",
  title: "Versículos bíblicos: del día, aleatorio y por tema | Fe y Biblia",
  description:
    "Versículo del día, generador de versículos bíblicos aleatorios y guías protestantes seleccionadas: esperanza, fortaleza, ansiedad, sanidad, promesas y Salmos.",
  h1: "Versículos de la Biblia",
  lead: "Empieza con el pasaje de hoy o con un versículo sorpresa, y luego abre guías temáticas y estudios de los Salmos basados en la Biblia protestante.",
  crumb: "Versículos bíblicos",
};

/** Three-step reflection shown under the daily verse (backs the "con reflexión" promise of the title). */
export const DAILY_VERSE_REFLECTION: { title: string; text: string }[] = [
  {
    title: "1. Lee y observa",
    text: "Lee el versículo dos veces, una en voz alta. Pregúntate qué dice acerca de Dios: su carácter, sus promesas o lo que pide de su pueblo.",
  },
  {
    title: "2. Ubícalo en su capítulo",
    text: "Abre el capítulo completo y lee lo que viene antes y después. Así la frase de hoy conserva el sentido que tiene en su contexto.",
  },
  {
    title: "3. Ora y llévalo contigo",
    text: "Convierte el versículo en oración: da gracias, confiesa lo que haga falta y pide ayuda para obedecer. Elige una palabra para recordarlo durante el día.",
  },
];
