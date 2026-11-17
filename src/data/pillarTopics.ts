import type { PillarId } from "@/lib/pillars";

export type PillarTopic = {
  id: string;
  title: string;
  description: string;
  /** Article slugs within this pillar */
  articleSlugs: string[];
};

export const PILLAR_TOPICS: Record<PillarId, PillarTopic[]> = {
  bible: [
    {
      id: "canon-reading",
      title: "Canon & how to read",
      description: "The 66-book Protestant Bible, translations, and habits for new readers.",
      articleSlugs: [
        "66-books-of-the-bible",
        "how-to-read-the-bible-for-beginners",
        "bible-verses-about-strength",
        "psalm-91-meaning",
        "psalm-121-meaning",
        "bible-verses-about-gods-promises",
        "bible-verses-about-love",
        "bible-verses-about-hope",
        "bible-verses-about-anxiety-and-worry",
        "bible-verses-for-healing",
      ],
    },
  ],
  prayers: [
    {
      id: "healing",
      title: "Prayers for healing",
      description: "Scripture-shaped prayers when body, mind, or community needs God's restoring hand.",
      articleSlugs: [
        "prayer-for-healing-and-strength",
        "lords-prayer-meaning",
        "prayers-to-strengthen-faith",
        "prayer-for-peace-and-sleep",
      ],
    },
    {
      id: "protection",
      title: "Prayers for protection",
      description: "Ask God for refuge, wisdom, and spiritual armor for you and your household.",
      articleSlugs: [
        "prayer-for-protection-and-safety",
        "lords-prayer-meaning",
        "prayer-for-peace-and-sleep",
      ],
    },
    {
      id: "family",
      title: "Prayers for family",
      description: "Intercede for spouse, children, parents, and unity in Christ-centered homes.",
      articleSlugs: [
        "prayer-for-family-unity",
        "morning-prayer-to-start-the-day",
        "prayer-for-protection-and-safety",
        "lords-prayer-meaning",
      ],
    },
    {
      id: "anxiety",
      title: "Prayers for anxiety & peace",
      description: "Biblical patterns for worry, panic, and sleepless nights—truth over fear.",
      articleSlugs: [
        "prayer-for-anxiety-and-peace",
        "prayer-for-peace-and-sleep",
        "morning-prayer-to-start-the-day",
        "prayers-to-strengthen-faith",
      ],
    },
    {
      id: "stewardship",
      title: "Stewardship & daily needs",
      description: "Money, work, and contentment—prayers shaped by Matthew 6 and Proverbs.",
      articleSlugs: [
        "prayer-for-finances",
        "prayer-of-gratitude-and-thanksgiving",
        "morning-prayer-to-start-the-day",
      ],
    },
    {
      id: "gratitude",
      title: "Prayers of gratitude",
      description: "Thanksgiving prayers that fight entitlement and deepen joy in Christ.",
      articleSlugs: [
        "prayer-of-gratitude-and-thanksgiving",
        "lords-prayer-meaning",
        "morning-prayer-to-start-the-day",
        "prayer-for-family-unity",
      ],
    },
    {
      id: "faith",
      title: "Strengthening faith",
      description: "When belief feels thin—petitions rooted in God's promises, not performance.",
      articleSlugs: [
        "prayers-to-strengthen-faith",
        "lords-prayer-meaning",
        "prayer-for-healing-and-strength",
        "prayer-for-anxiety-and-peace",
      ],
    },
  ],
  devotionals: [
    {
      id: "daily",
      title: "Daily reflections",
      description: "Short, repeatable rhythms: one passage, one prayer, one step of obedience.",
      articleSlugs: [
        "daily-bible-verse-guide",
        "bible-verse-of-the-day",
        "random-vs-daily-bible-verse",
        "daily-bible-verse-habit",
        "evening-devotional-reflection",
        "daily-reflection-messages-scripture",
        "weekly-biblical-messages-for-life",
      ],
    },
    {
      id: "plans",
      title: "Reading plans",
      description: "Year-long and seasonal Scripture schedules for whole-Bible literacy.",
      articleSlugs: [
        "one-year-bible-reading-plan",
        "90-day-new-testament-devotional",
        "daily-bible-verse-habit",
        "evening-devotional-reflection",
      ],
    },
    {
      id: "messages",
      title: "Biblical messages",
      description: "Gospel-centered themes for weekdays—hope, holiness, and the fruit of the Spirit.",
      articleSlugs: ["weekly-biblical-messages-for-life"],
    },
  ],
  "bible-study": [
    {
      id: "book",
      title: "Study by book",
      description: "Outlines, context, and themes for entire biblical books.",
      articleSlugs: [
        "book-of-john-study-guide",
        "how-to-study-bible-by-book",
        "chapter-by-chapter-bible-study-method",
        "major-bible-characters-study-guide",
      ],
    },
    {
      id: "chapter",
      title: "Study by chapter",
      description: "Observation, interpretation, and application one chapter at a time.",
      articleSlugs: [
        "chapter-by-chapter-bible-study-method",
        "how-to-study-a-bible-passage",
        "how-to-study-bible-by-book",
      ],
    },
    {
      id: "character",
      title: "Bible characters",
      description: "Faith and failure in the lives God used across redemptive history.",
      articleSlugs: [
        "major-bible-characters-study-guide",
        "book-of-john-study-guide",
        "topical-bible-study-themes",
      ],
    },
    {
      id: "passage",
      title: "Passage studies",
      description: "Dig into a single paragraph with context, cross-references, and Christ-centered focus.",
      articleSlugs: [
        "how-to-study-a-bible-passage",
        "what-is-sola-scriptura",
        "philippians-4-13-meaning",
        "psalm-23-meaning",
        "armor-of-god-ephesians-6",
      ],
    },
    {
      id: "theme",
      title: "Topical & thematic",
      description: "Trace one doctrine or virtue across the Protestant canon.",
      articleSlugs: [
        "fruit-of-the-spirit-study",
        "topical-bible-study-themes",
        "what-is-sola-scriptura",
        "philippians-4-13-meaning",
      ],
    },
  ],
  protestantism: [
    {
      id: "reformation",
      title: "Reformation history",
      description: "From Wittenberg to the modern church—why Protestants still say Sola Scriptura.",
      articleSlugs: [
        "who-founded-protestantism",
        "martin-luther-reformation-timeline",
        "protestant-reformation-history-guide",
      ],
    },
    {
      id: "denominations",
      title: "Denominations",
      description: "Lutheran, Reformed, Baptist, Anglican, Pentecostal—family resemblances and distinctives.",
      articleSlugs: [
        "main-protestant-denominations-explained",
        "lutheran-church-tradition-explained",
        "baptist-church-tradition-explained",
        "pentecostal-church-tradition-explained",
        "baptist-methodist-lutheran-differences",
      ],
    },
    {
      id: "doctrine",
      title: "Core doctrines",
      description: "Scripture, grace, faith, Christ, church, and last things in Protestant confession.",
      articleSlugs: [
        "five-solas-explained",
        "core-protestant-doctrines",
        "what-is-protestantism",
        "what-is-the-gospel",
        "calvinism-vs-arminianism",
        "protestant-vs-catholic-key-differences",
      ],
    },
    {
      id: "reformers",
      title: "Reformers & leaders",
      description: "Luther, Calvin, Zwingli, Knox, and the women and laypeople who spread Reformation fire.",
      articleSlugs: ["who-founded-protestantism", "key-reformation-leaders-beyond-luther", "martin-luther-reformation-timeline"],
    },
  ],
  "christian-living": [
    {
      id: "family",
      title: "Family life",
      description: "Household worship, boundaries, and generational faithfulness.",
      articleSlugs: [
        "christian-family-life-biblical-guide",
        "teaching-kids-the-bible-at-home",
        "christian-marriage-biblical-principles",
        "everyday-discipleship-christian-life",
      ],
    },
    {
      id: "marriage",
      title: "Marriage",
      description: "Covenant love, forgiveness, and roles under Christ—not culture's mood.",
      articleSlugs: ["christian-marriage-biblical-principles", "bible-verses-about-marriage-and-love"],
    },
    {
      id: "faith",
      title: "Growing faith",
      description: "Doubts, dry seasons, and habits that keep you near the means of grace.",
      articleSlugs: ["growing-faith-in-hard-seasons", "faith-and-mental-health"],
    },
    {
      id: "relationships",
      title: "Relationships",
      description: "Friendship, forgiveness, boundaries, and speaking truth in love.",
      articleSlugs: [
        "biblical-wisdom-for-relationships",
        "bible-verses-about-forgiveness",
        "bible-verses-for-grief",
      ],
    },
    {
      id: "teaching",
      title: "Teaching & discipleship",
      description: "Mentoring others and being mentored in local church life.",
      articleSlugs: ["everyday-discipleship-christian-life"],
    },
    {
      id: "life",
      title: "Everyday Christian life",
      description: "Work, money, rest, and ordinary holiness in a distracted age.",
      articleSlugs: ["everyday-discipleship-christian-life", "faith-and-mental-health"],
    },
  ],
};

export function topicForArticle(pillar: PillarId, slug: string): PillarTopic | undefined {
  return PILLAR_TOPICS[pillar]?.find((t) => t.articleSlugs.includes(slug));
}
