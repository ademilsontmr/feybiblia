import type { ArticleMeta } from "@/data/articleTypes";
import { getArticleMeta } from "@/data/articleCatalog";
import { getPillar, type PillarId } from "@/lib/pillars";

type CrossRef = { pillar: PillarId; slug: string };

const EXPLICIT: Partial<Record<string, CrossRef>> = {
  // Bible ↔ prayers & plans
  "biblia/66-libros-de-la-biblia": { pillar: "estudio-biblico", slug: "que-es-sola-scriptura" },
  "biblia/como-leer-la-biblia-para-principiantes": { pillar: "devocionales", slug: "plan-de-lectura-biblica-en-un-ano" },
  "biblia/versiculos-biblicos-para-la-ansiedad": { pillar: "oraciones", slug: "oracion-para-la-ansiedad-y-la-paz" },
  "biblia/versiculos-biblicos-de-sanidad": { pillar: "oraciones", slug: "oracion-por-sanidad-y-fortaleza" },
  "biblia/versiculos-biblicos-sobre-la-esperanza": { pillar: "devocionales", slug: "mensajes-biblicos-semanales-para-la-vida" },
  "biblia/versiculos-biblicos-sobre-el-amor": { pillar: "vida-cristiana", slug: "versiculos-biblicos-sobre-el-matrimonio" },
  "biblia/versiculos-biblicos-sobre-la-fortaleza": { pillar: "oraciones", slug: "oraciones-para-fortalecer-la-fe" },
  "biblia/versiculos-biblicos-sobre-las-promesas-de-dios": { pillar: "protestantismo", slug: "que-es-el-evangelio" },
  "biblia/salmo-91-significado": { pillar: "oraciones", slug: "oracion-de-proteccion" },
  "biblia/salmo-121-significado": { pillar: "oraciones", slug: "oracion-de-proteccion" },
  "biblia/que-es-la-biblia": { pillar: "estudio-biblico", slug: "que-es-sola-scriptura" },
  "biblia/es-confiable-la-biblia": { pillar: "estudio-biblico", slug: "que-es-sola-scriptura" },
  "estudio-biblico/existe-dios": { pillar: "vida-cristiana", slug: "por-que-dios-permite-el-sufrimiento" },
  "estudio-biblico/es-jesus-dios": { pillar: "protestantismo", slug: "que-es-el-evangelio" },
  "vida-cristiana/por-que-dios-permite-el-sufrimiento": { pillar: "biblia", slug: "versiculos-biblicos-sobre-la-esperanza" },
  "biblia/salmo-51-significado": { pillar: "vida-cristiana", slug: "versiculos-biblicos-sobre-el-perdon" },
  "biblia/salmo-35-significado": { pillar: "oraciones", slug: "oracion-de-proteccion" },
  "vida-cristiana/ayuno-de-daniel": { pillar: "devocionales", slug: "plan-de-lectura-biblica-2027" },
  "biblia/versiculos-de-ano-nuevo": { pillar: "oraciones", slug: "oracion-de-ano-nuevo" },
  "oraciones/oracion-de-ano-nuevo": { pillar: "biblia", slug: "versiculos-de-ano-nuevo" },
  "devocionales/devocional-diario-2027": { pillar: "vida-cristiana", slug: "ayuno-de-daniel" },
  "biblia/versiculos-biblicos-de-navidad": { pillar: "devocionales", slug: "plan-de-lectura-de-adviento" },
  "devocionales/plan-de-lectura-de-adviento": { pillar: "biblia", slug: "versiculos-biblicos-de-navidad" },
  "devocionales/plan-de-lectura-biblica-2027": { pillar: "biblia", slug: "como-leer-la-biblia-para-principiantes" },
  "biblia/juan-3-16-significado": { pillar: "protestantismo", slug: "que-es-el-evangelio" },
  "biblia/jeremias-29-11-significado": { pillar: "vida-cristiana", slug: "crecer-en-la-fe-en-tiempos-dificiles" },
  "biblia/isaias-41-10-significado": { pillar: "oraciones", slug: "oracion-para-la-ansiedad-y-la-paz" },
  "biblia/filipenses-4-6-7-significado": { pillar: "oraciones", slug: "oracion-para-la-ansiedad-y-la-paz" },
  "biblia/juan-10-10-significado": { pillar: "estudio-biblico", slug: "salmo-23-significado" },
  // Prayers ↔ Bible & living
  "oraciones/oracion-para-la-ansiedad-y-la-paz": { pillar: "biblia", slug: "versiculos-biblicos-para-la-ansiedad" },
  "oraciones/oracion-para-dormir-en-paz": { pillar: "biblia", slug: "versiculos-biblicos-para-la-ansiedad" },
  "oraciones/oracion-por-sanidad-y-fortaleza": { pillar: "biblia", slug: "versiculos-biblicos-de-sanidad" },
  "oraciones/oracion-de-proteccion": { pillar: "estudio-biblico", slug: "armadura-de-dios-efesios-6" },
  "oraciones/oracion-por-la-unidad-familiar": { pillar: "vida-cristiana", slug: "vida-familiar-cristiana" },
  "oraciones/oraciones-para-fortalecer-la-fe": { pillar: "vida-cristiana", slug: "crecer-en-la-fe-en-tiempos-dificiles" },
  "oraciones/oracion-de-gratitud-y-accion-de-gracias": { pillar: "devocionales", slug: "habito-de-versiculo-diario" },
  "oraciones/padre-nuestro-significado": { pillar: "estudio-biblico", slug: "estudio-del-evangelio-de-juan" },
  "oraciones/oracion-de-la-manana-para-empezar-el-dia": { pillar: "devocionales", slug: "habito-de-versiculo-diario" },
  "oraciones/oracion-por-las-finanzas": { pillar: "vida-cristiana", slug: "discipulado-en-la-vida-diaria" },
  // Devotionals ↔ Bible
  "devocionales/plan-de-lectura-biblica-en-un-ano": { pillar: "biblia", slug: "como-leer-la-biblia-para-principiantes" },
  "devocionales/devocional-nuevo-testamento-90-dias": { pillar: "estudio-biblico", slug: "estudio-del-evangelio-de-juan" },
  "devocionales/habito-de-versiculo-diario": { pillar: "oraciones", slug: "oracion-de-la-manana-para-empezar-el-dia" },
  "devocionales/guia-del-versiculo-diario": { pillar: "biblia", slug: "como-leer-la-biblia-para-principiantes" },
  "protestantismo/quien-fundo-el-protestantismo": { pillar: "devocionales", slug: "guia-del-versiculo-diario" },
  "devocionales/versiculo-biblico-del-dia": { pillar: "oraciones", slug: "oracion-de-la-manana-para-empezar-el-dia" },
  "devocionales/versiculo-aleatorio-vs-versiculo-diario": { pillar: "estudio-biblico", slug: "como-estudiar-un-pasaje-biblico" },
  "devocionales/devocional-de-la-noche": { pillar: "oraciones", slug: "oracion-para-dormir-en-paz" },
  "devocionales/reflexiones-diarias-de-la-biblia": { pillar: "biblia", slug: "versiculos-biblicos-sobre-la-esperanza" },
  "devocionales/mensajes-biblicos-semanales-para-la-vida": { pillar: "estudio-biblico", slug: "estudio-del-fruto-del-espiritu" },
  // Bible study ↔ Bible & Protestantism
  "estudio-biblico/que-es-sola-scriptura": { pillar: "protestantismo", slug: "las-cinco-solas" },
  "estudio-biblico/como-estudiar-la-biblia-por-libros": { pillar: "devocionales", slug: "plan-de-lectura-biblica-en-un-ano" },
  "estudio-biblico/estudio-del-evangelio-de-juan": { pillar: "biblia", slug: "como-leer-la-biblia-para-principiantes" },
  "estudio-biblico/salmo-23-significado": { pillar: "oraciones", slug: "oracion-para-la-ansiedad-y-la-paz" },
  "estudio-biblico/filipenses-4-13-significado": { pillar: "oraciones", slug: "oracion-para-la-ansiedad-y-la-paz" },
  "estudio-biblico/armadura-de-dios-efesios-6": { pillar: "oraciones", slug: "oracion-de-proteccion" },
  "estudio-biblico/estudio-del-fruto-del-espiritu": { pillar: "vida-cristiana", slug: "discipulado-en-la-vida-diaria" },
  "estudio-biblico/metodo-de-estudio-biblico-capitulo-por-capitulo": { pillar: "biblia", slug: "66-libros-de-la-biblia" },
  "estudio-biblico/como-estudiar-un-pasaje-biblico": { pillar: "devocionales", slug: "habito-de-versiculo-diario" },
  "estudio-biblico/estudio-biblico-por-temas": { pillar: "biblia", slug: "versiculos-biblicos-sobre-la-esperanza" },
  "estudio-biblico/guia-de-personajes-biblicos": { pillar: "biblia", slug: "66-libros-de-la-biblia" },
  // Protestantism ↔ study & gospel life
  "protestantismo/que-es-el-evangelio": { pillar: "biblia", slug: "como-leer-la-biblia-para-principiantes" },
  "protestantismo/las-cinco-solas": { pillar: "estudio-biblico", slug: "que-es-sola-scriptura" },
  "protestantismo/calvinismo-vs-arminianismo": { pillar: "estudio-biblico", slug: "como-estudiar-un-pasaje-biblico" },
  "protestantismo/que-es-el-protestantismo": { pillar: "biblia", slug: "66-libros-de-la-biblia" },
  "protestantismo/diferencias-entre-protestantes-y-catolicos": { pillar: "estudio-biblico", slug: "que-es-sola-scriptura" },
  "protestantismo/historia-de-la-reforma-protestante": { pillar: "estudio-biblico", slug: "que-es-sola-scriptura" },
  "protestantismo/contrarreforma-concilio-de-trento": {
    pillar: "protestantismo",
    slug: "diferencias-entre-protestantes-y-catolicos",
  },
  "protestantismo/martin-lutero-cronologia-de-la-reforma": { pillar: "protestantismo", slug: "quien-fundo-el-protestantismo" },
  "protestantismo/lideres-de-la-reforma-ademas-de-lutero": { pillar: "estudio-biblico", slug: "guia-de-personajes-biblicos" },
  "protestantismo/doctrinas-protestantes-fundamentales": { pillar: "devocionales", slug: "mensajes-biblicos-semanales-para-la-vida" },
  "protestantismo/principales-denominaciones-protestantes": { pillar: "vida-cristiana", slug: "discipulado-en-la-vida-diaria" },
  "protestantismo/diferencias-entre-bautistas-metodistas-y-luteranos": { pillar: "vida-cristiana", slug: "matrimonio-cristiano-principios-biblicos" },
  // Christian living ↔ prayers & Bible
  "vida-cristiana/fe-y-salud-mental": { pillar: "oraciones", slug: "oracion-para-la-ansiedad-y-la-paz" },
  "vida-cristiana/crecer-en-la-fe-en-tiempos-dificiles": { pillar: "oraciones", slug: "oraciones-para-fortalecer-la-fe" },
  "vida-cristiana/matrimonio-cristiano-principios-biblicos": { pillar: "oraciones", slug: "oracion-por-la-unidad-familiar" },
  "vida-cristiana/vida-familiar-cristiana": { pillar: "oraciones", slug: "oracion-por-la-unidad-familiar" },
  "vida-cristiana/ensenar-la-biblia-a-los-ninos-en-casa": { pillar: "biblia", slug: "como-leer-la-biblia-para-principiantes" },
  "vida-cristiana/discipulado-en-la-vida-diaria": { pillar: "devocionales", slug: "habito-de-versiculo-diario" },
  "vida-cristiana/sabiduria-biblica-para-las-relaciones": { pillar: "oraciones", slug: "oracion-por-la-unidad-familiar" },
  "vida-cristiana/versiculos-biblicos-sobre-el-matrimonio": { pillar: "oraciones", slug: "oracion-por-la-unidad-familiar" },
  "vida-cristiana/versiculos-biblicos-sobre-el-perdon": { pillar: "biblia", slug: "versiculos-biblicos-sobre-las-promesas-de-dios" },
  "vida-cristiana/versiculos-biblicos-para-el-duelo": { pillar: "oraciones", slug: "oracion-por-sanidad-y-fortaleza" },
};

const PILLAR_DEFAULT: Record<PillarId, CrossRef> = {
  biblia: { pillar: "estudio-biblico", slug: "como-estudiar-la-biblia-por-libros" },
  oraciones: { pillar: "biblia", slug: "versiculos-biblicos-sobre-las-promesas-de-dios" },
  devocionales: { pillar: "biblia", slug: "como-leer-la-biblia-para-principiantes" },
  "estudio-biblico": { pillar: "biblia", slug: "66-libros-de-la-biblia" },
  protestantismo: { pillar: "estudio-biblico", slug: "que-es-sola-scriptura" },
  "vida-cristiana": { pillar: "oraciones", slug: "padre-nuestro-significado" },
};

export type CrossPillarSuggestion = {
  article: ArticleMeta;
  pillarLabel: string;
  pillarPath: string;
};

export function getCrossPillarSuggestion(article: Pick<ArticleMeta, "pillar" | "slug">): CrossPillarSuggestion | undefined {
  const key = `${article.pillar}/${article.slug}`;
  let ref: CrossRef | undefined = EXPLICIT[key];
  if (!ref || ref.pillar === article.pillar) {
    ref = PILLAR_DEFAULT[article.pillar as PillarId];
  }
  if (!ref || ref.pillar === article.pillar) return undefined;
  if (ref.slug === article.slug) return undefined;

  const cross = getArticleMeta(ref.pillar, ref.slug);
  if (!cross) return undefined;
  const pillarMeta = getPillar(ref.pillar);
  return {
    article: cross,
    pillarLabel: pillarMeta?.navLabel ?? ref.pillar,
    pillarPath: pillarMeta?.path ?? `/${ref.pillar}`,
  };
}
