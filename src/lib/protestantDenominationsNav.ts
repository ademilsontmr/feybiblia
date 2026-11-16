/**
 * Protestant denominations hub — Pew-style taxonomy (historical families, movements, U.S. traditions).
 * @see main-protestant-denominations-explained
 */
import { linkTo } from "@/lib/site";

export const PROTESTANT_DENOMINATIONS_HUB_SLUG = "main-protestant-denominations-explained" as const;
export const PROTESTANT_DENOMINATIONS_HUB_PATH = linkTo(
  `/protestantism/${PROTESTANT_DENOMINATIONS_HUB_SLUG}`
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
    slug: "lutheran-church-tradition-explained",
    label: "Lutheran Church Tradition",
    shortLabel: "Lutheran",
    description: "Justification, Word and sacrament, liturgy, and the Augsburg legacy.",
    category: "historical",
    examples: "ELCA, LCMS (U.S.); Church of Sweden (global)",
  },
  {
    slug: "reformed-calvinist-tradition-explained",
    label: "Reformed / Calvinist Tradition",
    shortLabel: "Reformed",
    description: "Covenant theology, God's sovereignty, and Reformed confessions.",
    category: "historical",
    examples: "CRCNA, RCA, RCUS",
  },
  {
    slug: "presbyterian-church-tradition-explained",
    label: "Presbyterian Tradition",
    shortLabel: "Presbyterian",
    description: "Reformed doctrine with elder-led connectional government.",
    category: "historical",
    note: "Branch of the wider Reformed family",
    examples: "PC(USA), PCA, EPC",
  },
  {
    slug: "baptist-church-tradition-explained",
    label: "Baptist Tradition",
    shortLabel: "Baptist",
    description: "Believer's baptism, congregational polity, missions, and religious liberty.",
    category: "historical",
    examples: "SBC, ABCUSA, independent Baptist",
  },
  {
    slug: "anabaptist-mennonite-tradition-explained",
    label: "Anabaptist Tradition",
    shortLabel: "Anabaptist",
    description: "Believer's baptism, discipleship, peace churches, and community ethics.",
    category: "historical",
    examples: "Mennonite, Amish, Hutterite",
  },
  {
    slug: "anglican-episcopal-tradition-explained",
    label: "Anglican / Episcopal Tradition",
    shortLabel: "Anglican",
    description: "Book of Common Prayer, via media, and a global communion.",
    category: "historical",
    examples: "ACNA, TEC (U.S.); Church of England (global)",
  },
  {
    slug: "methodist-wesleyan-tradition-explained",
    label: "Methodist / Wesleyan Tradition",
    shortLabel: "Methodist",
    description: "Grace, holiness, social witness, and Wesleyan-Arminian theology.",
    category: "historical",
    examples: "UMC, Free Methodist, Wesleyan Church",
  },
  {
    slug: "congregational-church-tradition-explained",
    label: "Congregational Tradition",
    shortLabel: "Congregational",
    description: "Local church autonomy, covenant fellowship, and Pilgrim DNA.",
    category: "historical",
    note: "Pilgrim roots; merged UCC also has Reformed streams",
    examples: "UCC, Evangelical Congregational",
  },
  {
    slug: "moravian-church-unitas-fratrum",
    label: "Moravian Church (Unitas Fratrum)",
    shortLabel: "Moravian",
    description: "Herrnhut missions, Pietist warmth, and heart religion.",
    category: "historical",
    examples: "Moravian Church in America",
  },
  {
    slug: "quaker-friends-church-tradition",
    label: "Quaker (Friends) Tradition",
    shortLabel: "Quaker",
    description: "Inner light, peace testimony; evangelical to liberal spectrum.",
    category: "historical",
    note: "FGC is a fellowship, not a single denomination",
    examples: "Evangelical Friends; FGC (unprogrammed)",
  },
  {
    slug: "restorationist-churches-of-christ",
    label: "Restorationist Movement",
    shortLabel: "Restorationist",
    description: "Restoring New Testament patterns—Disciples, Churches of Christ.",
    category: "historical",
    note: "Protestant classification debated; gospel-centered restoration plea",
    examples: "Churches of Christ, Christian Church (Disciples)",
  },
  {
    slug: "seventh-day-adventist-tradition",
    label: "Adventist Tradition",
    shortLabel: "Adventist",
    description: "Christ's return, Sabbath, health ministry; distinctive doctrines.",
    category: "historical",
    note: "Protestant with unique sanctuary and Sabbath emphases",
    examples: "Seventh-day Adventist Church",
  },
  {
    slug: "pietist-tradition-evangelical-protestantism",
    label: "Pietist Tradition",
    shortLabel: "Pietist",
    description: "Heart religion, small groups, and seedbed of modern evangelicalism.",
    category: "historical",
    examples: "Brethren of the Common Life legacy; German Pietism; church renewal streams",
  },
  {
    slug: "pentecostal-church-tradition-explained",
    label: "Pentecostal Tradition",
    shortLabel: "Pentecostal",
    description: "Denomination family and revival movement—Spirit baptism and gifts.",
    category: "movement",
    examples: "Assemblies of God, Church of God (Cleveland)",
  },
  {
    slug: "holiness-movement-nazarene-wesleyan",
    label: "Holiness Movement",
    shortLabel: "Holiness",
    description: "Historical holiness revival—sanctification, not a separate historic confession.",
    category: "movement",
    note: "Movement, not one tidy ecclesiastical family",
    examples: "Church of the Nazarene, Wesleyan Church",
  },
  {
    slug: "charismatic-movement-protestant",
    label: "Charismatic Movement",
    shortLabel: "Charismatic",
    description: "Transdenominational Spirit renewal inside Lutheran, Anglican, Baptist, and other parishes.",
    category: "movement",
    note: "Crosses families; not a denomination",
    examples: "Vineyard-influenced churches; renewal in mainline bodies",
  },
  {
    slug: "neo-pentecostal-tradition-explained",
    label: "Neo-Pentecostal Networks",
    shortLabel: "Neo-Pentecostal",
    description: "Contemporary sociological wave—megachurches, cells, global South leadership.",
    category: "movement",
    note: "Contemporary category, not a Reformation-era family",
    examples: "Independent networks; Brazilian neo-charismatic churches",
  },
  {
    slug: "historically-black-protestant-tradition",
    label: "Historically Black Protestant Tradition",
    shortLabel: "Black Protestant",
    description: "Cross-cutting U.S. tradition—Baptist, Methodist, and Pentecostal streams in African-American life.",
    category: "black-protestant",
    note: "Pew tradition: not one denomination",
    examples: "AME, AME Zion, CME, National Baptist, COGIC",
  },
  {
    slug: "independent-nondenominational-churches",
    label: "Independent & Nondenominational Churches",
    shortLabel: "Nondenominational",
    description: "Bible churches, Plymouth Brethren, and churches without historic denominational labels.",
    category: "independent",
    examples: "Bible churches, Plymouth Brethren, nondenominational evangelicals",
  },
];

export function denominationFamilyArticlePath(slug: string): string {
  return linkTo(`/protestantism/${slug}`);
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
  { label: "Pew Research — Classification of Protestant Denominations", url: "https://www.pewresearch.org/religion/" },
  { label: "Pew Research — Global Christianity", url: "https://www.pewresearch.org/religion/feature/global-christianity/" },
  { label: "National Council of Churches (USA)", url: "https://nationalcouncilofchurches.us/" },
] as const;
