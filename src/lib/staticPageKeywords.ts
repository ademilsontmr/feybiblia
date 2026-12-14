export const HOME_PAGE_KEYWORDS =
  "Fe y Biblia inicio, recursos bíblicos protestantes, Biblia oraciones devocionales en español, seis pilares discipulado";

export const BLOG_PAGE_KEYWORDS =
  "blog Fe y Biblia, artículos de fe protestante, guías de oración y estudio bíblico";

export const STATIC_PAGE_KEYWORDS: Record<string, string> = {
  "/acerca-de":
    "acerca de Fe y Biblia, misión editorial protestante, equipo de recursos bíblicos gratuitos",
  "/equipo-editorial":
    "equipo editorial Fe y Biblia, quién escribe Fe y Biblia, proceso de revisión bíblica y fuentes, política de correcciones",
  "/donar":
    "apoyar a Fe y Biblia, donar recursos bíblicos protestantes, ofrenda ministerio Stripe PayPal",
  "/contacto":
    "contacto Fe y Biblia, preguntas sobre recursos bíblicos, comentarios correo electrónico",
  "/terminos":
    "términos de uso Fe y Biblia, condiciones del sitio test de fe contenido editorial",
  "/privacidad":
    "política de privacidad Fe y Biblia, datos cookies test pago sitio protestante",
  "/test":
    "test de fe cristiana protestante, evaluación de Biblia oración e iglesia, autoevaluación de discipulado",
  "/pago":
    "pago del test Fe y Biblia, compra evaluación de fe protestante",
  "/pago-exitoso":
    "confirmación de pago Fe y Biblia, recibo de compra del test",
  "/resultados-del-test":
    "resultados del test de fe protestante, puntuación completa Fe y Biblia",
  "/versiculo-biblico-del-dia":
    "versículo del día, versículo bíblico de hoy, versículo diario Reina-Valera 1909, meditación en las Escrituras",
  "/versiculo-aleatorio":
    "versículo bíblico aleatorio, generador de versículos, Escritura sorpresa canon protestante",
  "/versiculos-biblicos":
    "versículos bíblicos por tema, versículo del día, versículos de esperanza fortaleza ansiedad sanidad",
  "/404":
    "Fe y Biblia página no encontrada, enlace no disponible recursos protestantes",
};

export function getStaticPageKeywords(path: string): string {
  /** Routes use trailing slashes (`/versiculos-biblicos/`); the registry is keyed without them. */
  const key = path.length > 1 ? path.replace(/\/+$/, "") : path;
  const keywords = STATIC_PAGE_KEYWORDS[key];
  if (!keywords) {
    throw new Error(`Missing static page keywords for path: ${path}`);
  }
  return keywords;
}
