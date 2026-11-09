import type { ContentBlock } from "../articleTypes";

type Section = { h2: string; p: string };

function sections(pairs: Section[]): ContentBlock[] {
  return pairs.flatMap(({ h2, p }) => [
    { type: "h2" as const, text: h2 },
    { type: "p" as const, text: p },
  ]);
}

/** Slug-specific longform only — every heading and paragraph is unique to this URL. */
export const CHRISTIAN_LIVING_LONGFORM: Record<string, ContentBlock[]> = {
  "christian-family-life-biblical-guide": sections([
    {
      h2: "Suburban hurry versus Deuteronomy 6",
      p: "American Christians inherit individualism. Family worship counters Hollywood autonomy with covenant belonging. Start where you are, not where Instagram moms pretend to be.",
    },
    {
      h2: "Friday night worship when juice spills",
      p: "Picture Friday at 7 p.m.: phones in basket, lights dim, teenager sighs, toddler spills juice. You read eight verses from Luke anyway. That counts. Reformers never promised cultured quiet—only faithful repetition.",
    },
    {
      h2: "Foreclosure letters and honest prayer",
      p: "Financial stress divides couples; family worship must not become performance denying foreclosure letters. Pray honestly about bills. Deacons exist. Children learn faith when parents cry without cursing God.",
    },
    {
      h2: "Bilingual liturgy in Korean and Spanish homes",
      p: "Immigrant families weave Spanish and English liturgy; Korean households memorize Westminster in two languages. English-only bias wounds saints. Hospitality includes language patience.",
    },
    {
      h2: "When elders must enter the home",
      p: "Church discipline extends to homes when pornography or hitting hides behind doors. Elders visit. Children learn safety matters. Gospel protects bodies.",
    },
    {
      h2: "Empty nest kitchens still host gospel",
      p: "Empty nest transitions hollow kitchens; schedule monthly adult children dinners. Grandparent faith outlives career. Tell stories of God's past provision before dementia steals details.",
    },
    {
      h2: "Refrigerator prayer charts",
      p: "Write prayer requests on refrigerator. Cross off answers with colored markers. Kids see God listens.",
    },
    {
      h2: "Single-parent ten-second blessings",
      p: "Single-parent exhaustion is not failure. Ten-second blessing at door beats guilt over skipping hymn.",
    },
    {
      h2: "Christmas mediation between siblings",
      p: "Adult siblings weaponize Christmas—mediation before December. Rotate hosting fairly.",
    },
    {
      h2: "Marathon faith in ordinary homes",
      p: "Family life is marathon obedience, not Pinterest perfection.",
    },
  ]),
  "growing-faith-in-hard-seasons": sections([
    {
      h2: "Edwards and Lewis knew dry wells",
      p: "Dry wells define eras in Christian biography. Edwards felt cold; Lewis nursed dying wife. You are not defective—you are human.",
    },
    {
      h2: "Catalog grace without denying pain",
      p: "Catalog blessings without denying pain: list ten evidences of grace even if feelings roll eyes.",
    },
    {
      h2: "Sing when affections freeze",
      p: "Music bypasses frozen affections. Sing badly if needed.",
    },
    {
      h2: "Same park, seasonal hope",
      p: "Nature preaches—walk same park weekly; notice seasonal change mirrors resurrection.",
    },
    {
      h2: "Fasting as dependence",
      p: "Fasting declares dependence when pantry taunts.",
    },
    {
      h2: "Borrow psalm complaints",
      p: "Memorize lament psalms until complaints become prayer.",
    },
    {
      h2: "Small groups that permit \"I hate this\"",
      p: "Toxic positivity in small groups silences sufferers; find one friend who permits \"I hate this\" followed by silence.",
    },
    {
      h2: "Insulin is not unbelief",
      p: "Medication is not atheism; insulin is not unbelief.",
    },
    {
      h2: "Lord's Supper when tasteless",
      p: "Return to Lord's Supper weekly even when tasteless—Christ meets there objectively.",
    },
    {
      h2: "Thorns that remain",
      p: "Hard seasons end sometimes; thorns remain sometimes. Both teach Christ suffices.",
    },
  ]),
  "biblical-wisdom-for-relationships": sections([
    {
      h2: "Lonely in a thousand Facebook friends",
      p: "American loneliness epidemic hits church members with thousand Facebook friends. Commit to two face-to-face friendships yearly.",
    },
    {
      h2: "Roommate covenants on paper",
      p: "Roommates need covenant contracts on bills, guests, and quiet hours signed before move-in.",
    },
    {
      h2: "Quarterly listening at work",
      p: "Workplace evangelism listens quarterly before proclaiming.",
    },
    {
      h2: "Dating app accountability",
      p: "Dating apps require accountability partners screenshotting profiles.",
    },
    {
      h2: "Confidentiality for engaged friends",
      p: "Wedding attendants sign confidentiality when counseling engaged friends.",
    },
    {
      h2: "Fence feuds and mediators",
      p: "Neighbor feuds over fences ruin witness; mediators cheap compared to lawsuits.",
    },
    {
      h2: "DMV rides for new immigrants",
      p: "Immigrant neighbors need rides to DMV; relationships precede tracts.",
    },
    {
      h2: "Forgive coworkers without promotions",
      p: "Forgive coworkers without expecting promotion friendship.",
    },
    {
      h2: "Block trolls without cowardice",
      p: "Block trolls; silence is not cowardice.",
    },
    {
      h2: "Budget relationship hours",
      p: "Relationships cost time—budget hours like money.",
    },
  ]),
  "everyday-discipleship-christian-life": sections([
    {
      h2: "Alarm prayer on Monday",
      p: "Monday worship begins with alarm prayer.",
    },
    {
      h2: "Lunch walk without podcasts",
      p: "Lunch breaks walk without podcasts occasionally—notice world God loves.",
    },
    {
      h2: "Honest expense reports",
      p: "Expense reports honesty pleases Lord more than impressive tithe from stolen pens.",
    },
    {
      h2: "Union ethics without automatic sides",
      p: "Union strikes raise ethics questions; pray for wisdom, not automatic sides.",
    },
    {
      h2: "Quarterly charity depth",
      p: "Volunteer quarterly at same charity to build depth.",
    },
    {
      h2: "Garage sale missions",
      p: "Sell possessions yearly audit; garage sales fund missions.",
    },
    {
      h2: "One news pass daily",
      p: "Read news once daily; outrage is not fruit of Spirit.",
    },
    {
      h2: "Sabbath naps as gift",
      p: "Sabbath afternoon naps are gifts, not laziness.",
    },
    {
      h2: "Evening examen",
      p: "Evening examen: where did I see Christ?",
    },
    {
      h2: "Sleep as discipleship",
      p: "Sleep eight hours—burnout preaches no gospel.",
    },
  ]),
  "christian-marriage-biblical-principles": sections([
    {
      h2: "Delay wedding when red flags wave",
      p: "Engagement lengthens when red flags appear; courage delays weddings.",
    },
    {
      h2: "Rehearsal is pastoral",
      p: "Ceremony rehearsal is pastoral, not production show.",
    },
    {
      h2: "Coffee budget meetings",
      p: "Budget meetings monthly with coffee, not midnight accusations.",
    },
    {
      h2: "In-law boundaries signed",
      p: "In-laws boundaries written and signed if needed.",
    },
    {
      h2: "Fertility without miracle clichés",
      p: "Fertility struggles need church prayer without miracle promises every Sunday.",
    },
    {
      h2: "Naming miscarried children",
      p: "Miscarriage grief requires naming children lost.",
    },
    {
      h2: "Accountability software",
      p: "Pornography accountability software non-negotiable for many recoveries.",
    },
    {
      h2: "Hospital handholding",
      p: "Aging couples hold hands in hospital; covenant visible.",
    },
    {
      h2: "Elder panels on divorce grounds",
      p: "Divorce grounds require elder panels, not internet opinions.",
    },
    {
      h2: "Remarriage and children's memories",
      p: "Remarriage honors past without erasing children.",
    },
  ]),
  "faith-and-mental-health": sections([
    {
      h2: "988 stickers in church restrooms",
      p: "988 hotline saves lives—paste in church bathroom stalls.",
    },
    {
      h2: "Therapist list in the lobby",
      p: "Therapist directories in church lobby reduce stigma.",
    },
    {
      h2: "Prozac and prayer together",
      p: "Prayer and Prozac cooperate.",
    },
    {
      h2: "Pastor sabbaticals against burnout",
      p: "Burnout pastors need sabbaticals, not applause.",
    },
    {
      h2: "Parent nights on teen anxiety",
      p: "Teen anxiety epidemic needs parent training nights.",
    },
    {
      h2: "GAD versus Holy Spirit conviction",
      p: "GAD versus conviction requires skilled discernment.",
    },
    {
      h2: "Psychiatry for hallucinations",
      p: "Hallucinations need psychiatry urgently.",
    },
    {
      h2: "Suicide loss groups monthly",
      p: "Support groups for suicide loss survivors meet monthly.",
    },
    {
      h2: "Therapy homework plus verses",
      p: "Scripture memory alongside therapy homework.",
    },
    {
      h2: "Christ knows brain and soul",
      p: "Hope: Christ understands brain and soul.",
    },
  ]),
  "teaching-kids-the-bible-at-home": sections([
    {
      h2: "Let toddlers wiggle",
      p: "Toddlers wiggle—let them.",
    },
    {
      h2: "Dramatize parables with towels",
      p: "Elementary kids dramatize parables with towels and flashlights.",
    },
    {
      h2: "Celebrate teen questions",
      p: "Teens question everything—celebrate questions.",
    },
    {
      h2: "Ice cream for memory effort",
      p: "Charts reward Scripture memory with ice cream, not cash only.",
    },
    {
      h2: "Grandparents on video call catechism",
      p: "Grandparents video-call catechism.",
    },
    {
      h2: "VBS reinforces parents",
      p: "Church VBS reinforces summer, not replaces parents.",
    },
    {
      h2: "Classical music during homework",
      p: "Classical music during homework cultivates attention.",
    },
    {
      h2: "Shooter games and evil talks",
      p: "Limit shooter games; discuss evil biblically when news breaks.",
    },
    {
      h2: "College care packages with Psalms",
      p: "College care packages include Psalms.",
    },
    {
      h2: "Apologize for harsh religion",
      p: "Adult children appreciate apology for harsh religion.",
    },
  ]),
  "bible-verses-about-forgiveness": sections([
    {
      h2: "Psalm 51 before confrontation",
      p: "Pray Psalm 51 before confronting others.",
    },
    {
      h2: "Unsent letters to abusers",
      p: "Write letter unsent to abuser releasing bitterness to God.",
    },
    {
      h2: "Communion after feud ends",
      p: "Celebrate communion after family feud ends.",
    },
    {
      h2: "Joseph's years until reunion",
      p: "Joseph reunion took years—not calendar quick fix.",
    },
    {
      h2: "Seventy times seven hyperbole",
      p: "Jesus seventy times seven is hyperbole against calculators.",
    },
    {
      h2: "Elders mediate church splits",
      p: "Elder mediation for church splits.",
    },
    {
      h2: "Politicians without naive trust",
      p: "Forgive national politicians without naive trust.",
    },
    {
      h2: "Cosign loan conversations",
      p: "Student loan cosign forgiveness conversations.",
    },
    {
      h2: "Adoptee reunions carefully",
      p: "Adult adoptees reunite carefully.",
    },
    {
      h2: "Scale of divine forgiveness",
      p: "God forgave you at infinite cost—remember scale.",
    },
  ]),
  "bible-verses-for-grief": sections([
    {
      h2: "Funerals point to Jesus",
      p: "Funeral homilies point to Jesus, not glorify deceased as savior.",
    },
    {
      h2: "Wind at the graveside",
      p: "Graveside wind reminds breath is gift.",
    },
    {
      h2: "Anniversary dinners for widows",
      p: "Anniversary dinners for widows.",
    },
    {
      h2: "Children's memorial drawings",
      p: "Children draw pictures of deceased for memorial wall.",
    },
    {
      h2: "Never compare grief volumes",
      p: "Avoid comparing losses.",
    },
    {
      h2: "Hospice and pastor partnership",
      p: "Hospice chaplains partner with pastors.",
    },
    {
      h2: "Eight-week sudden loss groups",
      p: "Sudden loss support groups eight weeks.",
    },
    {
      h2: "Pocket Scripture cards",
      p: "Scripture texts on cards mourners pocket.",
    },
    {
      h2: "Holy Week lament services",
      p: "Lament services in Holy Week model Good Friday.",
    },
    {
      h2: "Tears before Easter hurry",
      p: "Resurrection hope without erasing tears.",
    },
  ]),
  "bible-verses-about-marriage-and-love": sections([
    {
      h2: "Covenant sermon before the kiss",
      p: "Wedding sermons explain covenant before kiss.",
    },
    {
      h2: "Vows after Scripture study",
      p: "Vows written personally after Scripture study.",
    },
    {
      h2: "Monthly engagement mentors",
      p: "Engagement mentors meet monthly.",
    },
    {
      h2: "Song of Solomon in premarital class",
      p: "Song of Solomon read maturely in premarital class.",
    },
    {
      h2: "Finances before rings",
      p: "Financial transparency before rings.",
    },
    {
      h2: "Purity with accountability",
      p: "Purity commitments with accountability.",
    },
    {
      h2: "Interfaith child conversations early",
      p: "Interfaith couples discuss children before venue deposit.",
    },
    {
      h2: "Annual Ephesians 5 reread",
      p: "Anniversary Ephesians 5 re-read.",
    },
    {
      h2: "Colossians 3 before sleep",
      p: "Conflict verses Colossians 3 before bed.",
    },
    {
      h2: "Neighbors watch your marriage",
      p: "Love displays Christ to neighbors watching marriage.",
    },
  ]),
};
