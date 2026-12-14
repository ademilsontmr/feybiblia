import type { ArticleMeta } from "@/data/articleTypes";
import { getArticleMeta as getArticle, getArticleMetasByPillar as getArticlesByPillar } from "@/data/articleCatalog";
import { PILLAR_TOPICS } from "@/data/pillarTopics";
import type { PillarId } from "@/lib/pillars";

/** Curated “read next” graph per article (same pillar). */
const RELATED_SLUGS: Partial<Record<string, string[]>> = {
  "protestantismo/historia-de-la-reforma-protestante": [
    "contrarreforma-concilio-de-trento",
    "martin-lutero-cronologia-de-la-reforma",
    "lideres-de-la-reforma-ademas-de-lutero",
    "las-cinco-solas",
    "que-es-el-protestantismo",
    "diferencias-entre-protestantes-y-catolicos",
  ],
  "protestantismo/contrarreforma-concilio-de-trento": [
    "historia-de-la-reforma-protestante",
    "martin-lutero-cronologia-de-la-reforma",
    "diferencias-entre-protestantes-y-catolicos",
    "las-cinco-solas",
    "que-es-el-protestantismo",
  ],
  "protestantismo/martin-lutero-cronologia-de-la-reforma": [
    "quien-fundo-el-protestantismo",
    "historia-de-la-reforma-protestante",
    "contrarreforma-concilio-de-trento",
    "lideres-de-la-reforma-ademas-de-lutero",
    "las-cinco-solas",
    "que-es-el-evangelio",
  ],
  "protestantismo/quien-fundo-el-protestantismo": [
    "martin-lutero-cronologia-de-la-reforma",
    "que-es-el-protestantismo",
    "historia-de-la-reforma-protestante",
    "lideres-de-la-reforma-ademas-de-lutero",
    "diferencias-entre-protestantes-y-catolicos",
  ],
  "protestantismo/lideres-de-la-reforma-ademas-de-lutero": [
    "martin-lutero-cronologia-de-la-reforma",
    "historia-de-la-reforma-protestante",
    "principales-denominaciones-protestantes",
    "las-cinco-solas",
  ],
  "protestantismo/que-es-el-protestantismo": [
    "quien-fundo-el-protestantismo",
    "las-cinco-solas",
    "que-es-el-evangelio",
    "diferencias-entre-protestantes-y-catolicos",
    "principales-denominaciones-protestantes",
    "doctrinas-protestantes-fundamentales",
  ],
  "protestantismo/las-cinco-solas": [
    "que-es-el-evangelio",
    "doctrinas-protestantes-fundamentales",
    "diferencias-entre-protestantes-y-catolicos",
    "que-es-el-protestantismo",
  ],
  "protestantismo/calvinismo-vs-arminianismo": [
    "tradicion-reformada-calvinista",
    "tradicion-metodista-wesleyana",
    "las-cinco-solas",
    "que-es-el-evangelio",
    "diferencias-entre-bautistas-metodistas-y-luteranos",
  ],
  "protestantismo/tradicion-reformada-calvinista": [
    "calvinismo-vs-arminianismo",
    "iglesia-presbiteriana-explicada",
    "lideres-de-la-reforma-ademas-de-lutero",
    "las-cinco-solas",
  ],
  "protestantismo/tradicion-metodista-wesleyana": [
    "calvinismo-vs-arminianismo",
    "movimiento-de-santidad-nazareno",
    "diferencias-entre-bautistas-metodistas-y-luteranos",
    "principales-denominaciones-protestantes",
  ],
  "protestantismo/doctrinas-protestantes-fundamentales": [
    "que-es-el-evangelio",
    "las-cinco-solas",
    "diferencias-entre-protestantes-y-catolicos",
    "principales-denominaciones-protestantes",
  ],
  "protestantismo/principales-denominaciones-protestantes": [
    "iglesia-luterana-explicada",
    "tradicion-reformada-calvinista",
    "iglesia-bautista-explicada",
    "iglesia-pentecostal-explicada",
    "quien-fundo-el-protestantismo",
    "diferencias-entre-bautistas-metodistas-y-luteranos",
    "que-es-el-protestantismo",
  ],
  "protestantismo/diferencias-entre-bautistas-metodistas-y-luteranos": [
    "calvinismo-vs-arminianismo",
    "principales-denominaciones-protestantes",
    "que-es-el-protestantismo",
    "que-es-el-evangelio",
    "doctrinas-protestantes-fundamentales",
  ],
  "protestantismo/que-es-el-evangelio": [
    "las-cinco-solas",
    "doctrinas-protestantes-fundamentales",
    "que-es-el-protestantismo",
    "diferencias-entre-bautistas-metodistas-y-luteranos",
  ],
  "protestantismo/diferencias-entre-protestantes-y-catolicos": [
    "que-es-el-protestantismo",
    "contrarreforma-concilio-de-trento",
    "las-cinco-solas",
    "que-es-el-evangelio",
    "doctrinas-protestantes-fundamentales",
    "historia-de-la-reforma-protestante",
  ],
  "biblia/66-libros-de-la-biblia": [
    "como-leer-la-biblia-para-principiantes",
    "versiculos-biblicos-sobre-las-promesas-de-dios",
    "salmo-23-significado",
    "versiculos-biblicos-sobre-la-fortaleza",
  ],
  "biblia/salmo-51-significado": [
    "salmo-139-significado",
    "isaias-53-significado",
    "salmo-27-significado",
    "romanos-8-28-significado",
  ],
  "biblia/salmo-35-significado": [
    "salmo-91-significado",
    "salmo-27-significado",
    "salmo-121-significado",
    "isaias-41-10-significado",
  ],
  "vida-cristiana/ayuno-de-daniel": [
    "discipulado-en-la-vida-diaria",
    "crecer-en-la-fe-en-tiempos-dificiles",
    "teologia-de-la-prosperidad-que-dice-la-biblia",
    "vida-familiar-cristiana",
  ],
  "biblia/versiculos-de-ano-nuevo": [
    "jeremias-29-11-significado",
    "proverbios-3-5-6-significado",
    "versiculos-biblicos-sobre-las-promesas-de-dios",
    "versiculos-biblicos-de-navidad",
  ],
  "oraciones/oracion-de-ano-nuevo": [
    "oracion-de-gratitud-y-accion-de-gracias",
    "oracion-de-la-manana-para-empezar-el-dia",
    "oracion-por-la-unidad-familiar",
    "oracion-por-las-finanzas",
  ],
  "devocionales/devocional-diario-2027": [
    "plan-de-lectura-biblica-2027",
    "culto-de-fin-de-ano-y-vigilia",
    "guia-del-versiculo-diario",
    "devocional-nuevo-testamento-90-dias",
  ],
  "biblia/versiculos-biblicos-de-navidad": [
    "juan-3-16-significado",
    "isaias-41-10-significado",
    "versiculos-biblicos-sobre-el-amor",
    "versiculos-biblicos-sobre-la-esperanza",
  ],
  "devocionales/plan-de-lectura-de-adviento": [
    "plan-de-lectura-biblica-2027",
    "habito-de-versiculo-diario",
    "plan-de-lectura-biblica-en-un-ano",
    "devocional-de-la-noche",
  ],
  "devocionales/plan-de-lectura-biblica-2027": [
    "devocional-diario-2027",
    "plan-de-lectura-biblica-en-un-ano",
    "devocional-nuevo-testamento-90-dias",
    "habito-de-versiculo-diario",
  ],
  "devocionales/culto-de-fin-de-ano-y-vigilia": [
    "devocional-diario-2027",
    "plan-de-lectura-biblica-2027",
    "semana-santa-evangelica",
    "plan-de-lectura-de-adviento",
  ],
  "biblia/que-es-la-biblia": [
    "66-libros-de-la-biblia",
    "es-confiable-la-biblia",
    "como-leer-la-biblia-para-principiantes",
    "juan-3-16-significado",
  ],
  "biblia/es-confiable-la-biblia": [
    "que-es-la-biblia",
    "66-libros-de-la-biblia",
    "como-leer-la-biblia-para-principiantes",
    "juan-3-16-significado",
  ],
  "estudio-biblico/existe-dios": [
    "es-jesus-dios",
    "que-es-sola-scriptura",
    "estudio-del-evangelio-de-juan",
    "salmo-23-significado",
  ],
  "estudio-biblico/es-jesus-dios": [
    "existe-dios",
    "estudio-del-evangelio-de-juan",
    "que-es-sola-scriptura",
    "como-estudiar-un-pasaje-biblico",
  ],
  "vida-cristiana/por-que-dios-permite-el-sufrimiento": [
    "crecer-en-la-fe-en-tiempos-dificiles",
    "fe-y-salud-mental",
    "discipulado-en-la-vida-diaria",
    "sabiduria-biblica-para-las-relaciones",
  ],
  "biblia/juan-3-16-significado": [
    "versiculos-biblicos-de-navidad",
    "versiculos-biblicos-sobre-el-amor",
    "juan-10-10-significado",
    "versiculos-biblicos-sobre-las-promesas-de-dios",
    "jeremias-29-11-significado",
  ],
  "biblia/jeremias-29-11-significado": [
    "versiculos-biblicos-sobre-la-esperanza",
    "versiculos-biblicos-sobre-las-promesas-de-dios",
    "isaias-41-10-significado",
    "juan-3-16-significado",
  ],
  "biblia/isaias-41-10-significado": [
    "versiculos-biblicos-para-la-ansiedad",
    "filipenses-4-6-7-significado",
    "salmo-91-significado",
    "versiculos-biblicos-sobre-la-fortaleza",
  ],
  "biblia/filipenses-4-6-7-significado": [
    "versiculos-biblicos-para-la-ansiedad",
    "isaias-41-10-significado",
    "salmo-121-significado",
    "jeremias-29-11-significado",
  ],
  "biblia/juan-10-10-significado": [
    "juan-3-16-significado",
    "salmo-91-significado",
    "versiculos-biblicos-sobre-las-promesas-de-dios",
    "versiculos-biblicos-sobre-la-esperanza",
  ],
  "biblia/versiculos-biblicos-sobre-el-amor": [
    "versiculos-biblicos-sobre-las-promesas-de-dios",
    "versiculos-biblicos-sobre-la-esperanza",
    "salmo-91-significado",
    "versiculos-biblicos-para-la-ansiedad",
  ],
  "biblia/como-leer-la-biblia-para-principiantes": [
    "66-libros-de-la-biblia",
    "versiculos-biblicos-sobre-la-esperanza",
    "versiculos-biblicos-para-la-ansiedad",
    "versiculos-biblicos-de-sanidad",
  ],
  "oraciones/padre-nuestro-significado": [
    "oracion-de-la-manana-para-empezar-el-dia",
    "oracion-para-la-ansiedad-y-la-paz",
    "oracion-de-gratitud-y-accion-de-gracias",
    "oraciones-para-fortalecer-la-fe",
  ],
  "oraciones/oracion-para-la-ansiedad-y-la-paz": [
    "oracion-para-dormir-en-paz",
    "oraciones-para-fortalecer-la-fe",
    "oracion-de-la-manana-para-empezar-el-dia",
    "padre-nuestro-significado",
  ],
  "devocionales/plan-de-lectura-biblica-en-un-ano": [
    "plan-de-lectura-biblica-2027",
    "habito-de-versiculo-diario",
    "guia-del-versiculo-diario",
    "devocional-nuevo-testamento-90-dias",
    "devocional-de-la-noche",
    "mensajes-biblicos-semanales-para-la-vida",
  ],
  "devocionales/guia-del-versiculo-diario": [
    "versiculo-biblico-del-dia",
    "versiculo-aleatorio-vs-versiculo-diario",
    "habito-de-versiculo-diario",
    "oracion-de-la-manana-para-empezar-el-dia",
  ],
  "devocionales/versiculo-biblico-del-dia": [
    "guia-del-versiculo-diario",
    "versiculo-aleatorio-vs-versiculo-diario",
    "habito-de-versiculo-diario",
    "devocional-de-la-noche",
  ],
  "devocionales/versiculo-aleatorio-vs-versiculo-diario": [
    "guia-del-versiculo-diario",
    "versiculo-biblico-del-dia",
    "habito-de-versiculo-diario",
    "plan-de-lectura-biblica-en-un-ano",
  ],
  "devocionales/habito-de-versiculo-diario": [
    "plan-de-lectura-biblica-2027",
    "guia-del-versiculo-diario",
    "versiculo-biblico-del-dia",
    "versiculo-aleatorio-vs-versiculo-diario",
    "plan-de-lectura-biblica-en-un-ano",
  ],
  "estudio-biblico/como-estudiar-la-biblia-por-libros": [
    "metodo-de-estudio-biblico-capitulo-por-capitulo",
    "estudio-del-evangelio-de-juan",
    "como-estudiar-un-pasaje-biblico",
    "que-es-sola-scriptura",
  ],
  "estudio-biblico/estudio-del-evangelio-de-juan": [
    "como-estudiar-la-biblia-por-libros",
    "que-es-sola-scriptura",
    "estudio-del-fruto-del-espiritu",
    "como-estudiar-un-pasaje-biblico",
  ],
  "vida-cristiana/matrimonio-cristiano-principios-biblicos": [
    "versiculos-biblicos-sobre-el-matrimonio",
    "vida-familiar-cristiana",
    "sabiduria-biblica-para-las-relaciones",
    "versiculos-biblicos-sobre-el-perdon",
  ],
  "vida-cristiana/fe-y-salud-mental": [
    "crecer-en-la-fe-en-tiempos-dificiles",
    "sabiduria-biblica-para-las-relaciones",
    "discipulado-en-la-vida-diaria",
    "versiculos-biblicos-para-el-duelo",
  ],
};

/** Flagship slugs when topic clusters are thin (same pillar only). */
const PILLAR_HUB_SLUGS: Record<PillarId, string[]> = {
  biblia: [
    "versiculos-biblicos-de-navidad",
    "versiculos-biblicos-cortos",
    "1-corintios-13-significado",
    "salmo-139-significado",
    "versiculos-biblicos-de-animo",
    "proverbios-3-5-6-significado",
    "que-es-la-biblia",
    "es-confiable-la-biblia",
    "66-libros-de-la-biblia",
    "como-leer-la-biblia-para-principiantes",
    "versiculos-biblicos-para-la-ansiedad",
    "versiculos-biblicos-sobre-el-amor",
    "juan-3-16-significado",
    "jeremias-29-11-significado",
    "isaias-41-10-significado",
    "versiculos-biblicos-de-sanidad",
    "versiculos-biblicos-sobre-la-esperanza",
    "salmo-91-significado",
    "salmo-23-significado",
    "versiculos-biblicos-sobre-las-promesas-de-dios",
  ],
  oraciones: [
    "como-orar",
    "oracion-de-la-serenidad",
    "padre-nuestro-significado",
    "oracion-de-la-manana-para-empezar-el-dia",
    "oracion-para-la-ansiedad-y-la-paz",
    "oracion-por-sanidad-y-fortaleza",
    "oracion-por-la-unidad-familiar",
    "oracion-de-gratitud-y-accion-de-gracias",
    "oraciones-para-fortalecer-la-fe",
    "oracion-para-dormir-en-paz",
  ],
  devocionales: [
    "plan-de-lectura-de-adviento",
    "plan-de-lectura-biblica-2027",
    "guia-del-versiculo-diario",
    "versiculo-biblico-del-dia",
    "versiculo-aleatorio-vs-versiculo-diario",
    "plan-de-lectura-biblica-en-un-ano",
    "habito-de-versiculo-diario",
    "devocional-nuevo-testamento-90-dias",
    "devocional-de-la-noche",
    "reflexiones-diarias-de-la-biblia",
    "mensajes-biblicos-semanales-para-la-vida",
  ],
  "estudio-biblico": [
    "los-diez-mandamientos",
    "las-bienaventuranzas",
    "existe-dios",
    "es-jesus-dios",
    "como-estudiar-la-biblia-por-libros",
    "estudio-del-evangelio-de-juan",
    "que-es-sola-scriptura",
    "metodo-de-estudio-biblico-capitulo-por-capitulo",
    "armadura-de-dios-efesios-6",
    "salmo-23-significado",
    "estudio-del-fruto-del-espiritu",
  ],
  protestantismo: [
    "el-camino-de-romanos-a-la-salvacion",
    "que-es-la-trinidad",
    "que-es-el-bautismo",
    "quien-fundo-el-protestantismo",
    "que-es-el-protestantismo",
    "martin-lutero-cronologia-de-la-reforma",
    "diferencias-entre-protestantes-y-catolicos",
    "las-cinco-solas",
    "que-es-el-evangelio",
    "calvinismo-vs-arminianismo",
    "historia-de-la-reforma-protestante",
    "doctrinas-protestantes-fundamentales",
  ],
  "vida-cristiana": [
    "por-que-dios-permite-el-sufrimiento",
    "que-dice-la-biblia-sobre-el-divorcio",
    "matrimonio-cristiano-principios-biblicos",
    "vida-familiar-cristiana",
    "fe-y-salud-mental",
    "crecer-en-la-fe-en-tiempos-dificiles",
    "ensenar-la-biblia-a-los-ninos-en-casa",
    "discipulado-en-la-vida-diaria",
    "sabiduria-biblica-para-las-relaciones",
  ],
};

function slugListToArticles(pillar: string, slugs: string[], excludeSlug: string): ArticleMeta[] {
  return slugs
    .filter((s) => s !== excludeSlug)
    .map((s) => getArticle(pillar, s))
    .filter((a): a is ArticleMeta => Boolean(a));
}

function mergeArticles(
  target: ArticleMeta[],
  incoming: ArticleMeta[],
  limit: number
): ArticleMeta[] {
  const seen = new Set(target.map((a) => a.slug));
  for (const a of incoming) {
    if (target.length >= limit) break;
    if (seen.has(a.slug)) continue;
    seen.add(a.slug);
    target.push(a);
  }
  return target;
}

function relatedFromPillarTopic(article: Pick<ArticleMeta, "pillar" | "slug">, limit: number): ArticleMeta[] {
  const topics = PILLAR_TOPICS[article.pillar as PillarId] ?? [];
  const topic = topics.find((t) => t.articleSlugs.includes(article.slug));
  if (!topic) return [];
  return slugListToArticles(article.pillar, topic.articleSlugs, article.slug).slice(0, limit);
}

function relatedFromPillarHub(article: Pick<ArticleMeta, "pillar" | "slug">, limit: number): ArticleMeta[] {
  const hubs = PILLAR_HUB_SLUGS[article.pillar as PillarId] ?? [];
  if (!hubs.length) return [];
  return slugListToArticles(article.pillar, hubs, article.slug).slice(0, limit);
}

export function getRelatedArticles(article: Pick<ArticleMeta, "pillar" | "slug">, limit = 5): ArticleMeta[] {
  const key = `${article.pillar}/${article.slug}`;
  let related: ArticleMeta[] = [];

  const curated = RELATED_SLUGS[key];
  if (curated?.length) {
    related = mergeArticles(related, slugListToArticles(article.pillar, curated, article.slug), limit);
  }

  if (related.length < limit) {
    related = mergeArticles(related, relatedFromPillarTopic(article, limit), limit);
  }

  if (related.length < limit) {
    related = mergeArticles(related, relatedFromPillarHub(article, limit), limit);
  }

  if (related.length < limit) {
    const rest = getArticlesByPillar(article.pillar).filter((a) => a.slug !== article.slug);
    related = mergeArticles(related, rest, limit);
  }

  return related.slice(0, limit);
}
