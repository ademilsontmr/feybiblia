/**
 * Protestant denominations hub — Pew-style taxonomy (historical families, movements, U.S. traditions).
 * @see principales-denominaciones-protestantes
 */
import { linkTo } from "@/lib/site";

export const PROTESTANT_DENOMINATIONS_HUB_SLUG = "principales-denominaciones-protestantes" as const;
export const PROTESTANT_DENOMINATIONS_HUB_PATH = linkTo(
  `/protestantismo/${PROTESTANT_DENOMINATIONS_HUB_SLUG}`
);

export type DenominationFamilyCategory = "historical" | "movement" | "black-protestant" | "independent";

export type DenominationFamilyLink = {
  slug: string;
  label: string;
  shortLabel: string;
  description: string;
  category: DenominationFamilyCategory;
  /** U.S.-first examples when possible; international noted in articles */
  examples: string;
  /** Classification caveat for hub cards */
  note?: string;
};

export const PROTESTANT_DENOMINATION_FAMILIES: DenominationFamilyLink[] = [
  {
    slug: "iglesia-luterana-explicada",
    label: "Tradición luterana",
    shortLabel: "Luterana",
    description: "Justificación, Palabra y sacramento, liturgia y el legado de Augsburgo.",
    category: "historical",
    examples: "Iglesia Evangélica Luterana, Sínodo de Misuri (EE. UU.); Iglesia de Suecia (global)",
  },
  {
    slug: "tradicion-reformada-calvinista",
    label: "Tradición reformada / calvinista",
    shortLabel: "Reformada",
    description: "Teología del pacto, la soberanía de Dios y las confesiones reformadas.",
    category: "historical",
    examples: "Iglesias reformadas (CRCNA, RCA); iglesias reformadas en Latinoamérica",
  },
  {
    slug: "iglesia-presbiteriana-explicada",
    label: "Tradición presbiteriana",
    shortLabel: "Presbiteriana",
    description: "Doctrina reformada con un gobierno conexional dirigido por ancianos.",
    category: "historical",
    note: "Rama de la familia reformada más amplia",
    examples: "PC(USA), PCA (EE. UU.); Iglesia Nacional Presbiteriana de México",
  },
  {
    slug: "iglesia-bautista-explicada",
    label: "Tradición bautista",
    shortLabel: "Bautista",
    description: "Bautismo de creyentes, gobierno congregacional, misiones y libertad religiosa.",
    category: "historical",
    examples: "Convención Bautista del Sur, Bautistas Americanos, bautistas independientes",
  },
  {
    slug: "tradicion-anabaptista-menonita",
    label: "Tradición anabaptista",
    shortLabel: "Anabaptista",
    description: "Bautismo de creyentes, discipulado, iglesias de paz y ética comunitaria.",
    category: "historical",
    examples: "Menonitas, amish, huteritas",
  },
  {
    slug: "iglesia-anglicana-episcopal",
    label: "Tradición anglicana / episcopal",
    shortLabel: "Anglicana",
    description: "El Libro de Oración Común, la via media y una comunión mundial.",
    category: "historical",
    examples: "ACNA, Iglesia Episcopal (EE. UU.); Iglesia de Inglaterra (global)",
  },
  {
    slug: "tradicion-metodista-wesleyana",
    label: "Tradición metodista / wesleyana",
    shortLabel: "Metodista",
    description: "Gracia, santidad, testimonio social y teología wesleyana-arminiana.",
    category: "historical",
    examples: "Iglesia Metodista Unida, Iglesia Metodista Libre, Iglesia Wesleyana",
  },
  {
    slug: "iglesia-congregacional-explicada",
    label: "Tradición congregacional",
    shortLabel: "Congregacional",
    description: "Autonomía de la iglesia local, comunión de pacto y raíces de los Peregrinos.",
    category: "historical",
    note: "Raíces de los Peregrinos; la Iglesia Unida de Cristo también incluye corrientes reformadas",
    examples: "Iglesia Unida de Cristo, Iglesia Evangélica Congregacional",
  },
  {
    slug: "iglesia-morava-unitas-fratrum",
    label: "Iglesia morava (Unitas Fratrum)",
    shortLabel: "Morava",
    description: "Las misiones de Herrnhut, el fervor pietista y la religión del corazón.",
    category: "historical",
    examples: "Iglesia Morava en América; Iglesia Morava en Nicaragua y Honduras",
  },
  {
    slug: "cuaqueros-sociedad-de-los-amigos",
    label: "Tradición cuáquera (Sociedad de los Amigos)",
    shortLabel: "Cuáquera",
    description: "Luz interior y testimonio de paz; un espectro que va de lo evangélico a lo liberal.",
    category: "historical",
    note: "La FGC es una asociación, no una sola denominación",
    examples: "Amigos Evangélicos; FGC (culto no programado)",
  },
  {
    slug: "movimiento-de-restauracion-iglesias-de-cristo",
    label: "Movimiento de Restauración",
    shortLabel: "Restauracionista",
    description: "Restaurar los patrones del Nuevo Testamento: Discípulos de Cristo e Iglesias de Cristo.",
    category: "historical",
    note: "Su clasificación como protestante se debate; llamado a una restauración centrada en el evangelio",
    examples: "Iglesias de Cristo, Iglesia Cristiana (Discípulos de Cristo)",
  },
  {
    slug: "iglesia-adventista-del-septimo-dia",
    label: "Tradición adventista",
    shortLabel: "Adventista",
    description: "El regreso de Cristo, el sábado como día de reposo, el ministerio de salud y doctrinas distintivas.",
    category: "historical",
    note: "Protestante, con énfasis propios en el santuario y el sábado",
    examples: "Iglesia Adventista del Séptimo Día",
  },
  {
    slug: "pietismo-y-protestantismo-evangelico",
    label: "Tradición pietista",
    shortLabel: "Pietista",
    description: "Religión del corazón, grupos pequeños y semillero del evangelicalismo moderno.",
    category: "historical",
    examples: "Legado de los Hermanos de la Vida Común; pietismo alemán; corrientes de renovación eclesial",
  },
  {
    slug: "iglesia-pentecostal-explicada",
    label: "Tradición pentecostal",
    shortLabel: "Pentecostal",
    description: "Familia de denominaciones y movimiento de avivamiento: bautismo en el Espíritu y dones.",
    category: "movement",
    examples: "Asambleas de Dios, Iglesia de Dios (Cleveland)",
  },
  {
    slug: "movimiento-de-santidad-nazareno",
    label: "Movimiento de santidad",
    shortLabel: "Santidad",
    description: "Avivamiento histórico de santidad centrado en la santificación, no una confesión histórica aparte.",
    category: "movement",
    note: "Un movimiento, no una sola familia eclesiástica definida",
    examples: "Iglesia del Nazareno, Iglesia Wesleyana",
  },
  {
    slug: "movimiento-carismatico-protestante",
    label: "Movimiento carismático",
    shortLabel: "Carismático",
    description: "Renovación del Espíritu que atraviesa denominaciones, dentro de congregaciones luteranas, anglicanas, bautistas y otras.",
    category: "movement",
    note: "Atraviesa familias; no es una denominación",
    examples: "Iglesias influenciadas por Vineyard; renovación en iglesias históricas",
  },
  {
    slug: "neopentecostalismo-explicado",
    label: "Redes neopentecostales",
    shortLabel: "Neopentecostal",
    description: "Ola sociológica contemporánea: megaiglesias, células y liderazgo del Sur global.",
    category: "movement",
    note: "Categoría contemporánea, no una familia de la época de la Reforma",
    examples: "Redes independientes; iglesias neocarismáticas de Brasil y Latinoamérica",
  },
  {
    slug: "iglesias-protestantes-afroamericanas",
    label: "Tradición protestante históricamente afroamericana",
    shortLabel: "Afroamericana",
    description: "Tradición transversal de EE. UU.: corrientes bautistas, metodistas y pentecostales en la vida afroamericana.",
    category: "black-protestant",
    note: "Tradición según Pew: no es una sola denominación",
    examples: "AME, AME Zion, CME, Convención Bautista Nacional, COGIC",
  },
  {
    slug: "iglesias-independientes-no-denominacionales",
    label: "Iglesias independientes y no denominacionales",
    shortLabel: "No denominacional",
    description: "Iglesias bíblicas, Hermanos de Plymouth e iglesias sin etiquetas denominacionales históricas.",
    category: "independent",
    examples: "Iglesias bíblicas, Hermanos Libres, evangélicos no denominacionales",
  },
];

export function denominationFamilyArticlePath(slug: string): string {
  return linkTo(`/protestantismo/${slug}`);
}

export const PROTESTANT_DENOMINATIONS_HISTORICAL = PROTESTANT_DENOMINATION_FAMILIES.filter(
  (f) => f.category === "historical"
);
export const PROTESTANT_DENOMINATIONS_MOVEMENTS = PROTESTANT_DENOMINATION_FAMILIES.filter(
  (f) => f.category === "movement"
);
export const PROTESTANT_DENOMINATIONS_BLACK = PROTESTANT_DENOMINATION_FAMILIES.filter(
  (f) => f.category === "black-protestant"
);
export const PROTESTANT_DENOMINATIONS_INDEPENDENT = PROTESTANT_DENOMINATION_FAMILIES.filter(
  (f) => f.category === "independent"
);

export const PROTESTANT_HUB_SOURCES = [
  { label: "Pew Research — Clasificación de las denominaciones protestantes", url: "https://www.pewresearch.org/religion/" },
  { label: "Pew Research — El cristianismo en el mundo", url: "https://www.pewresearch.org/religion/feature/global-christianity/" },
  { label: "Consejo Latinoamericano de Iglesias (CLAI)", url: "https://www.claiweb.org/" },
] as const;
