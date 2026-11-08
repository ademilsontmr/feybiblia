export type PillarId =
  | "bible"
  | "prayers"
  | "devotionals"
  | "bible-study"
  | "protestantism"
  | "christian-living";

export type Pillar = {
  id: PillarId;
  path: `/${string}`;
  navLabel: string;
  badge?: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  keywords: string;
};

export const PILLARS: Pillar[] = [
  {
    id: "bible",
    path: "/bible",
    navLabel: "Holy Bible",
    badge: "Core pillar",
    seoTitle: "Holy Bible Online: 66 Books, Verses & Study Tools | Faith&Bible",
    seoDescription:
      "Read and search the Protestant Bible (66 books). Verse explanations, chapter guides, and tools to help you know Scripture—from Genesis to Revelation.",
    h1: "The Holy Bible",
    intro:
      "Faith&Bible centers on Sola Scriptura: the 66 books of the Protestant canon, organized for reading, search, and daily discovery.",
    keywords:
      "Holy Bible online, 66 books of the Bible, Bible verses, Scripture reading, Protestant Bible",
  },
  {
    id: "prayers",
    path: "/prayers",
    navLabel: "Christian Prayers",
    seoTitle: "Christian Prayers for Healing, Peace & Strength | Faith&Bible",
    seoDescription:
      "Biblical prayers for anxiety, family, healing, gratitude, and spiritual strength. Learn the Lord's Prayer and prayer models rooted in Scripture.",
    h1: "Christian Prayers",
    intro:
      "Prayers grounded in the Bible—for morning and night, for worry and thanksgiving, and for families walking with Christ.",
    keywords: "Christian prayers, prayer for anxiety, Lord's prayer, morning prayer Bible",
  },
  {
    id: "devotionals",
    path: "/devotionals",
    navLabel: "Daily Devotionals",
    seoTitle: "Daily Devotionals & Bible Reading Plans | Faith&Bible",
    seoDescription:
      "Daily Bible devotionals, verse-of-the-day reflections, and yearly reading plans to build consistent time in God's Word.",
    h1: "Daily Devotionals",
    intro:
      "Short, Scripture-first devotionals and reading plans designed for busy believers who want a sustainable rhythm with God.",
    keywords: "daily devotional, Bible verse of the day, one year Bible reading plan",
  },
  {
    id: "bible-study",
    path: "/bible-study",
    navLabel: "Bible Study",
    seoTitle: "Bible Study Guides by Book, Theme & Character | Faith&Bible",
    seoDescription:
      "Protestant Bible study resources: book summaries, chapter context, key characters, topical studies, and application questions.",
    h1: "Bible Study",
    intro:
      "Go deeper book by book—context, themes, cross-references, and application for small groups and personal study.",
    keywords: "Bible study guide, how to study the Bible, book of John study, topical Bible study",
  },
  {
    id: "protestantism",
    path: "/protestantism",
    navLabel: "Protestantism",
    seoTitle: "Protestant Faith, Reformation & Denominations | Faith&Bible",
    seoDescription:
      "Learn Protestant Christianity: the Reformation, the Five Solas, major denominations, and core doctrines taught in evangelical churches.",
    h1: "Protestantism",
    intro:
      "History, theology, and clarity on what Protestants believe—from Luther and the Reformation to local church life today.",
    keywords:
      "what is Protestantism, Five Solas, Martin Luther Reformation, evangelical beliefs",
  },
  {
    id: "christian-living",
    path: "/christian-living",
    navLabel: "Christian Living",
    seoTitle: "Christian Living: Faith, Family & Everyday Life | Faith&Bible",
    seoDescription:
      "Practical biblical teaching on marriage, parenting, work, mental health, and discipleship in everyday Protestant Christian life.",
    h1: "Christian Living",
    intro:
      "Apply Scripture to real life—relationships, character, work, and hope that honors Christ in the modern world.",
    keywords: "Christian living, biblical marriage, faith and anxiety, Christian parenting",
  },
];

export function getPillar(id: PillarId): Pillar | undefined {
  return PILLARS.find((p) => p.id === id);
}

export function getPillarByPath(path: string): Pillar | undefined {
  return PILLARS.find((p) => p.path === path);
}
