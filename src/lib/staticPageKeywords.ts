export const HOME_PAGE_KEYWORDS =
  "Faith and Bible homepage, Protestant Scripture hub, English Bible prayers devotionals, Six pillars discipleship";

export const BLOG_PAGE_KEYWORDS =
  "Faith and Bible blog index, Protestant faith articles hub, Scripture prayer study guides catalog";

export const STATIC_PAGE_KEYWORDS: Record<string, string> = {
  "/about":
    "about Faith and Bible, Protestant editorial mission, free Bible study resources team",
  "/donate":
    "support Faith and Bible, donate Protestant Bible resources, Stripe PayPal ministry gift",
  "/contact":
    "contact Faith and Bible, Bible resource questions, Protestant content feedback email",
  "/terms":
    "Faith and Bible terms of use, website terms Protestant quiz editorial",
  "/privacy":
    "Faith and Bible privacy policy, data cookies quiz checkout Protestant site",
  "/quiz":
    "Christian faith quiz Protestant, Bible prayer church assessment, discipleship self check",
  "/checkout":
    "Faith and Bible quiz checkout, Protestant faith assessment purchase",
  "/payment-success":
    "Faith and Bible payment confirmation, quiz purchase receipt Protestant",
  "/quiz-results":
    "Protestant faith quiz results, full score breakdown Faith and Bible",
  "/daily-verse":
    "daily bible verse, daily Bible verse today, verse of the day Protestant WEB, Scripture meditation English",
  "/random-bible-verse":
    "random Bible verse generator, surprise Scripture Protestant canon WEB",
  "/bible-verses":
    "Bible verses hub, verse of the day, random verse topics hope strength anxiety healing Protestant WEB",
  "/404":
    "Faith and Bible page not found, missing URL Protestant resources",
};

export function getStaticPageKeywords(path: string): string {
  /** Routes use trailing slashes (`/bible-verses/`); the registry is keyed without them. */
  const key = path.length > 1 ? path.replace(/\/+$/, "") : path;
  const keywords = STATIC_PAGE_KEYWORDS[key];
  if (!keywords) {
    throw new Error(`Missing static page keywords for path: ${path}`);
  }
  return keywords;
}
