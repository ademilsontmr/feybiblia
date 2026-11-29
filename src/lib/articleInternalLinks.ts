import { ARTICLE_CATALOG } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import { PILLARS } from "@/lib/pillars";
import { linkTo } from "@/lib/site";

export type PhraseLink = {
  phrase: string;
  path: string;
  /** Case-insensitive match (default true) */
  ignoreCase?: boolean;
};

const CURATED: PhraseLink[] = [
  { phrase: "Sola Scriptura", path: "/estudio-biblico/que-es-sola-scriptura" },
  { phrase: "solo la Escritura", path: "/estudio-biblico/que-es-sola-scriptura" },
  { phrase: "las Cinco Solas", path: "/protestantismo/las-cinco-solas" },
  { phrase: "Cinco Solas", path: "/protestantismo/las-cinco-solas" },
  { phrase: "Padre Nuestro", path: "/oraciones/padre-nuestro-significado" },
  { phrase: "fruto del Espíritu", path: "/estudio-biblico/estudio-del-fruto-del-espiritu" },
  { phrase: "plan de lectura bíblica en un año", path: "/devocionales/plan-de-lectura-biblica-en-un-ano" },
  { phrase: "66 libros", path: "/biblia/66-libros-de-la-biblia" },
  { phrase: "canon protestante", path: "/biblia/66-libros-de-la-biblia" },
  { phrase: "evangelio de Juan", path: "/estudio-biblico/estudio-del-evangelio-de-juan" },
  { phrase: "la Reforma", path: "/protestantismo/historia-de-la-reforma-protestante" },
  { phrase: "Martín Lutero", path: "/protestantismo/martin-lutero-cronologia-de-la-reforma" },
  { phrase: "justificación por la fe", path: "/protestantismo/doctrinas-protestantes-fundamentales" },
  { phrase: "devocional diario", path: "/devocionales/habito-de-versiculo-diario" },
  { phrase: "versículo bíblico diario", path: "/devocionales/guia-del-versiculo-diario", ignoreCase: true },
  { phrase: "versículo diario", path: "/devocionales/guia-del-versiculo-diario", ignoreCase: true },
  { phrase: "versículo bíblico del día", path: "/devocionales/versiculo-biblico-del-dia", ignoreCase: true },
  { phrase: "Versículo del Día", path: "/versiculo-del-dia" },
  { phrase: "versículo bíblico aleatorio", path: "/versiculo-aleatorio", ignoreCase: true },
  { phrase: "Versículos Bíblicos", path: "/versiculos-biblicos" },
  { phrase: "oración de la mañana", path: "/oraciones/oracion-de-la-manana-para-empezar-el-dia" },
  { phrase: "matrimonio cristiano", path: "/vida-cristiana/matrimonio-cristiano-principios-biblicos" },
  { phrase: "salud mental", path: "/vida-cristiana/fe-y-salud-mental" },
  { phrase: "Santa Biblia", path: "/biblia" },
  { phrase: "lector de la Biblia", path: "/biblia" },
  { phrase: "Reina-Valera 1909", path: "/biblia" },
  { phrase: "Salmo 91", path: "/biblia/salmo-91-significado" },
  { phrase: "Salmo 23", path: "/estudio-biblico/salmo-23-significado" },
  { phrase: "Filipenses 4:13", path: "/estudio-biblico/filipenses-4-13-significado" },
  { phrase: "armadura de Dios", path: "/estudio-biblico/armadura-de-dios-efesios-6" },
  { phrase: "¿Qué es el evangelio?", path: "/protestantismo/que-es-el-evangelio" },
  { phrase: "qué es el evangelio", path: "/protestantismo/que-es-el-evangelio" },
  { phrase: "el evangelio", path: "/protestantismo/que-es-el-evangelio" },
  { phrase: "protestantes vs. católicos", path: "/protestantismo/diferencias-entre-protestantes-y-catolicos", ignoreCase: true },
  { phrase: "protestantes y católicos", path: "/protestantismo/diferencias-entre-protestantes-y-catolicos" },
  { phrase: "diferencia entre protestantes y católicos", path: "/protestantismo/diferencias-entre-protestantes-y-catolicos" },
  { phrase: "diferencias entre protestantes y católicos", path: "/protestantismo/diferencias-entre-protestantes-y-catolicos" },
  { phrase: "catolicismo y protestantismo", path: "/protestantismo/diferencias-entre-protestantes-y-catolicos" },
  { phrase: "Contrarreforma", path: "/protestantismo/contrarreforma-concilio-de-trento" },
  { phrase: "Concilio de Trento", path: "/protestantismo/contrarreforma-concilio-de-trento" },
  { phrase: "indulgencias", path: "/protestantismo/martin-lutero-cronologia-de-la-reforma" },
  { phrase: "tipos de protestantismo", path: "/protestantismo/principales-denominaciones-protestantes" },
  { phrase: "historia de la Reforma protestante", path: "/protestantismo/historia-de-la-reforma-protestante" },
  { phrase: "cronología de la Reforma", path: "/protestantismo/martin-lutero-cronologia-de-la-reforma" },
  { phrase: "95 tesis", path: "/protestantismo/martin-lutero-cronologia-de-la-reforma" },
  { phrase: "líderes de la Reforma", path: "/protestantismo/lideres-de-la-reforma-ademas-de-lutero" },
  { phrase: "¿Qué es el protestantismo?", path: "/protestantismo/que-es-el-protestantismo" },
  { phrase: "qué es el protestantismo", path: "/protestantismo/que-es-el-protestantismo" },
  { phrase: "quién fundó el protestantismo", path: "/protestantismo/quien-fundo-el-protestantismo", ignoreCase: true },
  { phrase: "calvinismo vs. arminianismo", path: "/protestantismo/calvinismo-vs-arminianismo", ignoreCase: true },
  { phrase: "calvinismo y arminianismo", path: "/protestantismo/calvinismo-vs-arminianismo", ignoreCase: true },
  { phrase: "arminianismo", path: "/protestantismo/calvinismo-vs-arminianismo" },
  { phrase: "definición de protestantismo", path: "/protestantismo/que-es-el-protestantismo", ignoreCase: true },
  { phrase: "Sola Fide", path: "/protestantismo/las-cinco-solas" },
  { phrase: "Sola Gratia", path: "/protestantismo/las-cinco-solas" },
  { phrase: "Solus Christus", path: "/protestantismo/las-cinco-solas" },
  { phrase: "Soli Deo Gloria", path: "/protestantismo/las-cinco-solas" },
  { phrase: "doctrinas protestantes fundamentales", path: "/protestantismo/doctrinas-protestantes-fundamentales" },
  { phrase: "principales denominaciones protestantes", path: "/protestantismo/principales-denominaciones-protestantes" },
  { phrase: "denominaciones protestantes", path: "/protestantismo/principales-denominaciones-protestantes" },
  { phrase: "iglesia luterana", path: "/protestantismo/iglesia-luterana-explicada", ignoreCase: true },
  { phrase: "iglesia bautista", path: "/protestantismo/iglesia-bautista-explicada", ignoreCase: true },
  { phrase: "iglesia pentecostal", path: "/protestantismo/iglesia-pentecostal-explicada", ignoreCase: true },
  { phrase: "adventista del séptimo día", path: "/protestantismo/iglesia-adventista-del-septimo-dia", ignoreCase: true },
  { phrase: "movimiento de santidad", path: "/protestantismo/movimiento-de-santidad-nazareno", ignoreCase: true },
  { phrase: "iglesias protestantes afroamericanas", path: "/protestantismo/iglesias-protestantes-afroamericanas", ignoreCase: true },
  { phrase: "iglesia no denominacional", path: "/protestantismo/iglesias-independientes-no-denominacionales", ignoreCase: true },
  { phrase: "pietismo", path: "/protestantismo/pietismo-y-protestantismo-evangelico", ignoreCase: true },
  { phrase: "bautistas, metodistas y luteranos", path: "/protestantismo/diferencias-entre-bautistas-metodistas-y-luteranos" },
  { phrase: "bautistas y metodistas", path: "/protestantismo/diferencias-entre-bautistas-metodistas-y-luteranos" },
  { phrase: "luteranos y bautistas", path: "/protestantismo/diferencias-entre-bautistas-metodistas-y-luteranos" },
  { phrase: "justificación solo por gracia mediante la fe sola", path: "/protestantismo/que-es-el-evangelio" },
  { phrase: "Declaración Conjunta", path: "/protestantismo/las-cinco-solas" },
  { phrase: "66 libros de la Biblia", path: "/biblia/66-libros-de-la-biblia" },
  { phrase: "cómo leer la Biblia", path: "/biblia/como-leer-la-biblia-para-principiantes" },
  { phrase: "versículos bíblicos de sanidad", path: "/biblia/versiculos-biblicos-de-sanidad" },
  { phrase: "versículos bíblicos para la ansiedad", path: "/biblia/versiculos-biblicos-para-la-ansiedad" },
  { phrase: "versículos bíblicos sobre la esperanza", path: "/biblia/versiculos-biblicos-sobre-la-esperanza" },
  { phrase: "versículos bíblicos sobre el amor", path: "/biblia/versiculos-biblicos-sobre-el-amor" },
  { phrase: "Juan 3:16", path: "/biblia/juan-3-16-significado" },
  { phrase: "1 Corintios 13", path: "/biblia/1-corintios-13-significado" },
  { phrase: "Proverbios 31", path: "/biblia/la-mujer-de-proverbios-31" },
  { phrase: "Eclesiastés 3", path: "/biblia/eclesiastes-3-significado" },
  { phrase: "Salmo 139", path: "/biblia/salmo-139-significado" },
  { phrase: "Salmo 27", path: "/biblia/salmo-27-significado" },
  { phrase: "Isaías 53", path: "/biblia/isaias-53-significado" },
  { phrase: "2 Timoteo 1:7", path: "/biblia/2-timoteo-1-7-significado" },
  { phrase: "Mateo 11:28", path: "/biblia/mateo-11-28-30-significado" },
  { phrase: "Hebreos 11:1", path: "/biblia/hebreos-11-1-significado" },
  { phrase: "Romanos 12:2", path: "/biblia/romanos-12-2-significado" },
  { phrase: "Filipenses 4:19", path: "/biblia/filipenses-4-19-significado" },
  { phrase: "camino de Romanos", path: "/protestantismo/el-camino-de-romanos-a-la-salvacion" },
  { phrase: "Gran Comisión", path: "/estudio-biblico/la-gran-comision" },
  { phrase: "versículos bíblicos para bodas", path: "/biblia/versiculos-biblicos-para-bodas" },
  { phrase: "versículos bíblicos de cumpleaños", path: "/biblia/versiculos-biblicos-de-cumpleanos" },
  { phrase: "Proverbios 3:5", path: "/biblia/proverbios-3-5-6-significado" },
  { phrase: "Josué 1:9", path: "/biblia/josue-1-9-significado" },
  { phrase: "Romanos 8:28", path: "/biblia/romanos-8-28-significado" },
  { phrase: "Isaías 40:31", path: "/biblia/isaias-40-31-significado" },
  { phrase: "Mateo 6:33", path: "/biblia/mateo-6-33-significado" },
  { phrase: "Salmo 46:10", path: "/biblia/salmo-46-10-significado" },
  { phrase: "Juan 14:6", path: "/biblia/juan-14-6-significado" },
  { phrase: "Diez Mandamientos", path: "/estudio-biblico/los-diez-mandamientos" },
  { phrase: "las Bienaventuranzas", path: "/estudio-biblico/las-bienaventuranzas" },
  { phrase: "Oración de la Serenidad", path: "/oraciones/oracion-de-la-serenidad" },
  { phrase: "doctrina de la Trinidad", path: "/protestantismo/que-es-la-trinidad" },
  { phrase: "persona del Espíritu Santo", path: "/protestantismo/quien-es-el-espiritu-santo" },
  { phrase: "bautismo de creyentes", path: "/protestantismo/que-es-el-bautismo" },
  { phrase: "bautismo de infantes", path: "/protestantismo/que-es-el-bautismo" },
  { phrase: "el rapto", path: "/protestantismo/el-rapto-y-los-ultimos-tiempos" },
  { phrase: "versículos bíblicos de ánimo", path: "/biblia/versiculos-biblicos-de-animo" },
  { phrase: "versículos bíblicos sobre la paz", path: "/biblia/versiculos-biblicos-sobre-la-paz" },
  { phrase: "versículos bíblicos sobre la fe", path: "/biblia/versiculos-biblicos-sobre-la-fe" },
  { phrase: "versículos bíblicos de Navidad", path: "/biblia/versiculos-biblicos-de-navidad" },
  { phrase: "plan de lectura de Adviento", path: "/devocionales/plan-de-lectura-de-adviento" },
  { phrase: "plan de Adviento", path: "/devocionales/plan-de-lectura-de-adviento" },
  { phrase: "plan de lectura bíblica 2027", path: "/devocionales/plan-de-lectura-biblica-2027" },
  { phrase: "por qué Dios permite el sufrimiento", path: "/vida-cristiana/por-que-dios-permite-el-sufrimiento" },
  { phrase: "problema del mal", path: "/vida-cristiana/por-que-dios-permite-el-sufrimiento" },
  { phrase: "si Dios existe", path: "/estudio-biblico/existe-dios" },
  { phrase: "existencia de Dios", path: "/estudio-biblico/existe-dios" },
  { phrase: "si Jesús es Dios", path: "/estudio-biblico/es-jesus-dios" },
  { phrase: "deidad de Cristo", path: "/estudio-biblico/es-jesus-dios" },
  { phrase: "si la Biblia es confiable", path: "/biblia/es-confiable-la-biblia" },
  { phrase: "rollos del mar Muerto", path: "/biblia/es-confiable-la-biblia" },
  { phrase: "qué es la Biblia", path: "/biblia/que-es-la-biblia" },
  { phrase: "Jeremías 29:11", path: "/biblia/jeremias-29-11-significado" },
  { phrase: "Isaías 41:10", path: "/biblia/isaias-41-10-significado" },
  { phrase: "Filipenses 4:6", path: "/biblia/filipenses-4-6-7-significado" },
  { phrase: "Juan 10:10", path: "/biblia/juan-10-10-significado" },
  { phrase: "promesas de Dios", path: "/biblia/versiculos-biblicos-sobre-las-promesas-de-dios" },
  { phrase: "Salmo 121", path: "/biblia/salmo-121-significado" },
  { phrase: "significado del Salmo 91", path: "/biblia/salmo-91-significado" },
  { phrase: "oración para la ansiedad", path: "/oraciones/oracion-para-la-ansiedad-y-la-paz" },
  { phrase: "oración por sanidad", path: "/oraciones/oracion-por-sanidad-y-fortaleza" },
  { phrase: "oración por la familia", path: "/oraciones/oracion-por-la-unidad-familiar" },
  { phrase: "Nuevo Testamento en 90 días", path: "/devocionales/devocional-nuevo-testamento-90-dias" },
  { phrase: "plan de lectura bíblica", path: "/devocionales/plan-de-lectura-biblica-en-un-ano" },
  { phrase: "cómo estudiar la Biblia", path: "/estudio-biblico/como-estudiar-la-biblia-por-libros" },
  { phrase: "libro de Juan", path: "/estudio-biblico/estudio-del-evangelio-de-juan" },
  { phrase: "Efesios 6", path: "/estudio-biblico/armadura-de-dios-efesios-6" },
  { phrase: "estudio bíblico temático", path: "/estudio-biblico/estudio-biblico-por-temas" },
  { phrase: "estudio bíblico por temas", path: "/estudio-biblico/estudio-biblico-por-temas" },
  { phrase: "fe y salud mental", path: "/vida-cristiana/fe-y-salud-mental" },
  { phrase: "enseñar la Biblia a los niños", path: "/vida-cristiana/ensenar-la-biblia-a-los-ninos-en-casa" },
  { phrase: "matrimonio bíblico", path: "/vida-cristiana/matrimonio-cristiano-principios-biblicos" },
  { phrase: "Estudio bíblico", path: "/estudio-biblico" },
  { phrase: "Oraciones cristianas", path: "/oraciones" },
  { phrase: "Devocionales diarios", path: "/devocionales" },
  { phrase: "Vida cristiana", path: "/vida-cristiana" },
];

function articleTitleLinks(): PhraseLink[] {
  return ARTICLE_CATALOG.filter((a) => a.title.length >= 12 && a.title.length <= 72).map((a) => ({
    phrase: a.title,
    path: articlePath(a),
  }));
}

function pillarLinks(): PhraseLink[] {
  return PILLARS.flatMap((p) => [
    { phrase: p.navLabel, path: linkTo(p.path) },
    { phrase: p.h1, path: linkTo(p.path) },
  ]);
}

/** Sorted longest phrase first to avoid partial overlaps. */
export function getArticlePhraseLinks(): PhraseLink[] {
  const merged = [...CURATED, ...articleTitleLinks(), ...pillarLinks()];
  const seen = new Set<string>();
  const unique: PhraseLink[] = [];
  for (const entry of merged.sort((a, b) => b.phrase.length - a.phrase.length)) {
    const key = `${entry.phrase.toLowerCase()}|${entry.path}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push({ ...entry, path: linkTo(entry.path) });
  }
  return unique;
}
