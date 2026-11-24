import type { ProtestantArticle } from "../articleTypes";

/**
 * Seasonal cluster: Christmas verses, Advent 2026 reading plan, and the 2027 Bible reading plan.
 * Advent 2026 begins Sunday, November 29; Christmas Day 2026 is a Friday; January 1, 2027 is a Friday.
 * Scripture quotations: World English Bible (public domain).
 */

const WEB_SOURCE = {
  label: "World English Bible (public domain) — eBible.org",
  url: "https://ebible.org/web/",
};

export const christmasSeasonArticles: ProtestantArticle[] = [
  {
    pillar: "bible",
    slug: "christmas-bible-verses",
    title: "Christmas Bible Verses: The Story of Jesus' Birth",
    description:
      "The best Christmas Bible verses—Isaiah 9:6, Micah 5:2, Luke 2, Matthew 1—quoted from the WEB with short explanations for cards, family devotions, and worship.",
    keywords:
      "christmas bible verses, bible verses about the birth of jesus, christmas scripture, nativity bible verses, christmas verses for cards",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New seasonal guide to the prophecies and Gospel accounts of Christ's birth.",
    readMinutes: 9,
    faq: [
      {
        q: "What is the main Christmas Bible verse?",
        a: "Luke 2:10–11 is the most read: \"Don't be afraid, for behold, I bring you good news of great joy which will be to all the people. For there is born to you today, in David's city, a Savior, who is Christ the Lord.\" Isaiah 9:6 and John 3:16 are also very popular.",
      },
      {
        q: "Where is the Christmas story in the Bible?",
        a: "The birth of Jesus is told in Matthew 1:18–2:12 and Luke 1:26–2:20. John 1:1–14 explains its meaning: the eternal Word became flesh.",
      },
      {
        q: "Which Old Testament verses predict Jesus's birth?",
        a: "Key prophecies include Isaiah 7:14 (the virgin will conceive), Isaiah 9:6 (a child is born, a son is given), and Micah 5:2 (a ruler from Bethlehem). Matthew quotes Isaiah 7:14 and Micah 5:2 directly.",
      },
      {
        q: "What is a good short Christmas verse for a card?",
        a: "Popular choices are Luke 2:14 (\"Glory to God in the highest, on earth peace, good will toward men\"), Matthew 1:23 (\"God with us\"), and 2 Corinthians 9:15 (\"thanks be to God for his unspeakable gift!\").",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Baptist Press — Most popular Bible verses during Christmas (YouVersion data)",
        url: "https://www.baptistpress.com/resource-library/bptoolbox/most-popular-bible-verses-during-christmas/",
      },
      {
        label: "Bible Gateway — Luke 2",
        url: "https://www.biblegateway.com/passage/?search=Luke+2&version=WEB",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Every December, Bible reading and Bible searches climb as people look for the words behind the carols, cards, and candlelight services. YouVersion's Christmas data show the same passages from Luke and Matthew returning to the top of the list year after year. This guide gathers the most loved Christmas Bible verses, quoted from the public-domain World English Bible, and arranges them as the story unfolds: from ancient promises, to the angel's announcement, to the manger, to the meaning of it all. Use them for family devotions, church slides, social posts, or the inside of a card.",
      },
      {
        type: "h2",
        text: "Promises before the manger",
      },
      {
        type: "p",
        text: "Christmas does not begin in Bethlehem. It begins in Genesis 3:15, when God promised that the offspring of the woman would crush the serpent's head, and it runs through the prophets for centuries. The first Christians read Jesus's birth as the fulfillment of these specific promises.",
      },
      {
        type: "ul",
        items: [
          "Isaiah 9:6 — \"For a child is born to us. A son is given to us; and the government will be on his shoulders. His name will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.\"",
          "Isaiah 9:2 — \"The people who walked in darkness have seen a great light. The light has shined on those who lived in the land of the shadow of death.\"",
          "Isaiah 7:14 — \"Therefore the Lord himself will give you a sign. Behold, the virgin will conceive, and bear a son, and shall call his name Immanuel.\"",
          "Micah 5:2 — \"But you, Bethlehem Ephrathah, being small among the clans of Judah, out of you one will come out to me that is to be ruler in Israel; whose goings out are from of old, from ancient times.\"",
          "Isaiah 60:1 — \"Arise, shine; for your light has come, and Yahweh's glory has risen on you.\"",
        ],
      },
      {
        type: "h3",
        text: "Isaiah 9:6 — four names for one child",
      },
      {
        type: "p",
        text: "Isaiah spoke these words around 700 years before Jesus, when Assyria was crushing the northern tribes of Israel. Into that darkness he promised a child with four names. Wonderful Counselor: a king whose wisdom never fails. Mighty God: a title Isaiah uses for God himself in 10:21. Everlasting Father: a ruler who cares for his people forever. Prince of Peace: one who ends war and brings shalom. No ordinary king could carry those names. Christians see them fulfilled in Jesus, both fully human and fully divine. Handel set this verse to music in Messiah, and it is still one of the most quoted lines of the season.",
      },
      {
        type: "h2",
        text: "The announcements",
      },
      {
        type: "ul",
        items: [
          "Luke 1:30–31 — \"Don't be afraid, Mary, for you have found favor with God. Behold, you will conceive in your womb and give birth to a son, and shall name him 'Jesus.'\"",
          "Luke 1:32–33 — \"He will be great and will be called the Son of the Most High... There will be no end to his Kingdom.\"",
          "Matthew 1:21 — \"She shall give birth to a son. You shall name him Jesus, for it is he who shall save his people from their sins.\"",
          "Matthew 1:23 — \"Behold, the virgin shall be with child, and shall give birth to a son. They shall call his name Immanuel; which is, being interpreted, 'God with us.'\"",
          "Luke 1:46–47 — Mary said, \"My soul magnifies the Lord. My spirit has rejoiced in God my Savior.\"",
        ],
      },
      {
        type: "p",
        text: "The name Jesus is the Greek form of Joshua, which means \"Yahweh saves.\" The angel tells Joseph exactly what that means: he will save his people from their sins. Christmas is not first about a sweet baby, but about a rescuer. Mary's song in Luke 1:46–55, called the Magnificat, celebrates a God who lifts up the humble and fills the hungry with good things.",
      },
      {
        type: "h2",
        text: "The night in Bethlehem",
      },
      {
        type: "ul",
        items: [
          "Luke 2:7 — \"She gave birth to her firstborn son. She wrapped him in bands of cloth, and laid him in a feeding trough, because there was no room for them in the inn.\"",
          "Luke 2:10–11 — \"Don't be afraid, for behold, I bring you good news of great joy which will be to all the people. For there is born to you today, in David's city, a Savior, who is Christ the Lord.\"",
          "Luke 2:12 — \"This is the sign to you: you will find a baby wrapped in strips of cloth, lying in a feeding trough.\"",
          "Luke 2:14 — \"Glory to God in the highest, on earth peace, good will toward men.\"",
          "Luke 2:19 — \"But Mary kept all these sayings, pondering them in her heart.\"",
        ],
      },
      {
        type: "h3",
        text: "Luke 2:10–11 — good news for shepherds",
      },
      {
        type: "p",
        text: "The first people to hear the announcement were shepherds working the night shift, people of low status whose testimony was not even accepted in some courts. The angel gives them three titles in one breath: Savior, Christ (the promised Messiah), and Lord (the name used for God in the Greek Old Testament). The sign that confirms it all is strangely humble: a newborn lying in an animal's feeding trough. The King of glory arrived in a way that anyone, rich or poor, could approach.",
      },
      {
        type: "h2",
        text: "The wise men",
      },
      {
        type: "p",
        text: "Matthew 2 tells of magi from the east who followed a star to Jerusalem and then to Bethlehem. \"When they saw the star, they rejoiced with exceedingly great joy. They came into the house and saw the young child with Mary, his mother, and they fell down and worshiped him\" (Matthew 2:10–11). Their gifts of gold, frankincense, and myrrh have often been read as signs of Jesus's kingship, his divinity, and his coming death. Their visit, remembered at Epiphany on January 6, shows that the child born in Israel came for the nations too.",
      },
      {
        type: "h2",
        text: "What Christmas means",
      },
      {
        type: "ul",
        items: [
          "John 1:14 — \"The Word became flesh, and lived among us. We saw his glory, such glory as of the one and only Son of the Father, full of grace and truth.\"",
          "Galatians 4:4–5 — \"When the fullness of the time came, God sent out his Son, born to a woman, born under the law, that he might redeem those who were under the law, that we might receive the adoption of children.\"",
          "1 Timothy 1:15 — \"Christ Jesus came into the world to save sinners, of whom I am chief.\"",
          "Titus 2:11 — \"For the grace of God has appeared, bringing salvation to all men.\"",
          "2 Corinthians 9:15 — \"Now thanks be to God for his unspeakable gift!\"",
        ],
      },
      {
        type: "p",
        text: "These verses explain why the birth matters. The eternal Son of God took on real human flesh, a doctrine called the incarnation, so that he could live the life we failed to live and die the death we deserved. The manger points to the cross, and the cross to the empty tomb. That is why John 3:16, the most searched verse in the world, is also a Christmas verse: God so loved the world that he gave his Son.",
      },
      {
        type: "h2",
        text: "Short Christmas verses for cards and posts",
      },
      {
        type: "ul",
        items: [
          "\"God with us.\" — Matthew 1:23",
          "\"Glory to God in the highest, on earth peace, good will toward men.\" — Luke 2:14",
          "\"Thanks be to God for his unspeakable gift!\" — 2 Corinthians 9:15",
          "\"The true light that enlightens everyone was coming into the world.\" — John 1:9",
          "\"For a child is born to us. A son is given to us.\" — Isaiah 9:6",
          "\"They rejoiced with exceedingly great joy.\" — Matthew 2:10",
        ],
      },
      {
        type: "p",
        text: "Because these quotations come from the World English Bible, which is in the public domain, you can print and share them freely. For a daily rhythm leading up to December 25, follow our Advent Bible reading plan, and read the full chapters of [Luke 2](/bible/luke/2) and [Matthew 1](/bible/matthew/1) in the Holy Bible reader.",
      },
      {
        type: "h2",
        text: "A Christmas prayer",
      },
      {
        type: "p",
        text: "Father, thank you for keeping your promises and sending your Son, born in Bethlehem. Lord Jesus, Immanuel, you came near to save us from our sins. Holy Spirit, fill our homes with the joy the angels announced and the peace that only Christ gives. Like the shepherds, may we hurry to worship him, and like Mary, may we treasure these things in our hearts. Amen.",
      },
    ],
  },
  {
    pillar: "devotionals",
    slug: "advent-bible-reading-plan",
    title: "Advent Bible Reading Plan 2026: Daily Readings",
    description:
      "A free Advent Bible reading plan for 2026: daily Scripture from November 29 to Christmas Day, with weekly themes of hope, peace, joy, and love for families.",
    keywords:
      "advent bible reading plan, advent reading plan 2026, advent devotional, advent scripture readings, daily advent readings for families",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New dated Advent 2026 plan, November 29 through December 25.",
    readMinutes: 9,
    faq: [
      {
        q: "When does Advent start in 2026?",
        a: "Advent 2026 begins on Sunday, November 29, the fourth Sunday before Christmas. Christmas Day falls on Friday, December 25, so this year's Advent season lasts 26 days plus Christmas.",
      },
      {
        q: "What are the four themes of Advent?",
        a: "Many Protestant churches use hope, peace, joy, and love for the four Sundays, often lighting one candle each week. Some traditions order them differently or use names such as prophecy, Bethlehem, shepherds, and angels.",
      },
      {
        q: "Do Protestants celebrate Advent?",
        a: "Yes. Lutherans, Anglicans, Methodists, Presbyterians, and many Baptist and nondenominational churches observe Advent as a season of preparation for Christmas, though it is not commanded in Scripture.",
      },
      {
        q: "How long does each Advent reading take?",
        a: "Most readings in this plan take five to ten minutes, short enough to read aloud with children at dinner or bedtime.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Advent",
        url: "https://www.britannica.com/topic/Advent",
      },
      {
        label: "Revised Common Lectionary — Vanderbilt Divinity Library",
        url: "https://lectionary.library.vanderbilt.edu/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Advent comes from the Latin adventus, meaning \"coming\" or \"arrival.\" For centuries, Christians have set apart the four weeks before Christmas to remember how God's people waited for the Messiah and to prepare their hearts for his return. In 2026, Advent begins on Sunday, November 29, and Christmas falls on a Friday. This free reading plan gives you one short passage for each day from November 29 through Christmas Day, arranged under the four themes many Protestant churches use: hope, peace, joy, and love. Each reading takes about five to ten minutes.",
      },
      {
        type: "h2",
        text: "How to use this plan",
      },
      {
        type: "p",
        text: "Read the passage, ask one or two questions, and pray briefly. If you have children, read aloud at dinner and let each person share one word or picture from the text. If you use an Advent wreath, light the candle for the week before reading. Missing a day is fine; simply pick up with today's date rather than trying to catch up. The goal is not a perfect streak but a heart that is ready to celebrate Christ.",
      },
      {
        type: "ul",
        items: [
          "What does this passage show about God's promises?",
          "What does it reveal about the coming King?",
          "How should I wait for Christ's return this week?",
        ],
      },
      {
        type: "h2",
        text: "Week 1 — Hope (November 29 – December 5)",
      },
      {
        type: "p",
        text: "The first week looks back to the earliest promises of a Savior. Hope in Scripture is not wishful thinking; it is confidence in what God has said he will do.",
      },
      {
        type: "ul",
        items: [
          "Sun, Nov 29 — Genesis 3:8–15: the first promise that the woman's offspring will crush the serpent.",
          "Mon, Nov 30 — Genesis 12:1–3: through Abraham's family all nations will be blessed.",
          "Tue, Dec 1 — Isaiah 9:1–7: a great light and a child called Prince of Peace.",
          "Wed, Dec 2 — Isaiah 11:1–10: a shoot from Jesse's stump and a kingdom of righteousness.",
          "Thu, Dec 3 — Jeremiah 33:14–16: a righteous Branch for David.",
          "Fri, Dec 4 — Micah 5:2–5: a ruler from little Bethlehem.",
          "Sat, Dec 5 — Romans 15:4–13: the God of hope fills us with joy and peace.",
        ],
      },
      {
        type: "h2",
        text: "Week 2 — Peace (December 6 – 12)",
      },
      {
        type: "p",
        text: "The second week turns to the messengers who prepared the way. God's peace begins with comfort for people who have been far from him.",
      },
      {
        type: "ul",
        items: [
          "Sun, Dec 6 — Isaiah 40:1–11: \"Comfort, comfort my people,\" and a voice in the wilderness.",
          "Mon, Dec 7 — Malachi 3:1–4: the messenger who will prepare the Lord's way.",
          "Tue, Dec 8 — Luke 1:5–25: the angel's promise to Zechariah and Elizabeth.",
          "Wed, Dec 9 — Luke 1:57–80: John the Baptist's birth and Zechariah's song of salvation.",
          "Thu, Dec 10 — Mark 1:1–8: John prepares the way in the wilderness.",
          "Fri, Dec 11 — John 1:1–14: the Word who was with God became flesh.",
          "Sat, Dec 12 — Philippians 4:4–7: the peace of God that guards our hearts.",
        ],
      },
      {
        type: "h2",
        text: "Week 3 — Joy (December 13 – 19)",
      },
      {
        type: "p",
        text: "The third week, sometimes marked with a pink candle, celebrates the joy of salvation drawing near, especially through Mary and Joseph's faith.",
      },
      {
        type: "ul",
        items: [
          "Sun, Dec 13 — Isaiah 35: the desert blooms and the redeemed return singing.",
          "Mon, Dec 14 — Zephaniah 3:14–20: the Lord rejoices over his people with singing.",
          "Tue, Dec 15 — Luke 1:26–38: Gabriel's announcement to Mary.",
          "Wed, Dec 16 — Luke 1:39–56: Mary visits Elizabeth and sings the Magnificat.",
          "Thu, Dec 17 — Matthew 1:18–25: Joseph's dream and the name Immanuel.",
          "Fri, Dec 18 — Psalm 98: sing a new song, for the Lord has done marvelous things.",
          "Sat, Dec 19 — Isaiah 61:1–3: good news for the poor and the brokenhearted.",
        ],
      },
      {
        type: "h2",
        text: "Week 4 — Love (December 20 – 24)",
      },
      {
        type: "p",
        text: "The last days before Christmas focus on the love that moved God to send his Son and the humility of the Son who came.",
      },
      {
        type: "ul",
        items: [
          "Sun, Dec 20 — 1 John 4:7–16: God showed his love by sending his only Son.",
          "Mon, Dec 21 — Galatians 4:4–7: in the fullness of time, God sent his Son so we could be adopted.",
          "Tue, Dec 22 — Philippians 2:5–11: Christ emptied himself and took the form of a servant.",
          "Wed, Dec 23 — Titus 2:11–14: the grace of God has appeared, bringing salvation.",
          "Thu, Dec 24 (Christmas Eve) — Isaiah 52:7–10: how beautiful are the feet of those who bring good news.",
        ],
      },
      {
        type: "h2",
        text: "Christmas Day — Friday, December 25",
      },
      {
        type: "p",
        text: "Read Luke 2:1–20 aloud with your family or church: the journey to Bethlehem, the birth in a feeding trough, the angels' song, and the shepherds' worship. If you have time, add John 3:16–17. For more passages to share today, see our guide to Christmas Bible verses. Then, on January 6, read Matthew 2:1–12 to remember the wise men at Epiphany.",
      },
      {
        type: "h2",
        text: "Advent is also about the second coming",
      },
      {
        type: "p",
        text: "Advent looks in two directions. It remembers the first coming of Jesus in humility, and it looks forward to his second coming in glory. The Bible's last prayer is an Advent prayer: \"Yes, come, Lord Jesus\" (Revelation 22:20). As you read, let the waiting of Israel teach you to wait well for the day when Christ will make all things new. That hope changes how we spend December: less hurry, more worship, and generosity toward people who are struggling this season.",
      },
      {
        type: "h2",
        text: "After Christmas: keep reading",
      },
      {
        type: "p",
        text: "Many people find that a month of daily Advent readings builds a habit they want to keep. When January comes, continue with our 2027 Bible reading plan, which takes you through the whole Bible in a year, or with the daily Bible verse habit guide if you prefer something shorter.",
      },
    ],
  },
  {
    pillar: "devotionals",
    slug: "bible-reading-plan-2027",
    title: "Bible Reading Plan 2027: Month-by-Month Schedule",
    description:
      "A free 2027 Bible reading plan: read the whole Bible from January 1 to December 31 with a simple month-by-month schedule of Old and New Testament readings.",
    keywords:
      "bible reading plan 2027, 2027 bible reading schedule, read the bible in 2027, monthly bible reading plan, whole bible in a year 2027",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New 2027 schedule with balanced monthly Old and New Testament ranges.",
    readMinutes: 8,
    faq: [
      {
        q: "How many chapters a day to read the Bible in 2027?",
        a: "The Protestant Bible has 1,189 chapters. Reading about three and a quarter chapters a day, roughly two and a half from the Old Testament and one from the New Testament, finishes it by December 31, 2027.",
      },
      {
        q: "When should I start the 2027 Bible reading plan?",
        a: "January 1, 2027, which is a Friday, is the natural start. If you begin later, start with the current month's readings and add a few extra chapters on weekends, or simply finish in early 2028.",
      },
      {
        q: "Is this a chronological or canonical plan?",
        a: "It is canonical: it follows the order of books in a Protestant Bible, with one Old Testament track and one New Testament track read side by side.",
      },
      {
        q: "What if I fall behind?",
        a: "Skip to today's date instead of trying to catch up everything at once. Missed readings can be made up later, or the plan can stretch into a second year. Consistency matters more than speed.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Logos — Free Bible reading plans",
        url: "https://www.logos.com/grow/68-free-bible-reading-plans/",
      },
      {
        label: "Center for Bible Engagement — Bible reading and spiritual growth research",
        url: "https://www.centerforbibleengagement.org/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Every December, searches for a new year's Bible reading plan climb as people decide that this will be the year they finally read the whole Bible. This free 2027 plan is built to make that goal realistic. It splits the 1,189 chapters of the Protestant Bible into twelve monthly portions of almost identical length, with two tracks read side by side: one through the Old Testament and one through the New. January 1, 2027 is a Friday, so you can start the year with a short first weekend and settle into the rhythm.",
      },
      {
        type: "h2",
        text: "How the 2027 plan works",
      },
      {
        type: "ul",
        items: [
          "Old Testament track: about 77 chapters a month, or two to three chapters a day.",
          "New Testament track: about 22 chapters a month, or roughly one chapter on most days.",
          "Total: around three and a quarter chapters daily, about 15 to 20 minutes for most readers.",
          "Order: canonical, following your Bible's table of contents, so you always know what comes next.",
          "Flexibility: each month stands alone, so a bad week never ruins the year.",
        ],
      },
      {
        type: "h2",
        text: "Month-by-month schedule",
      },
      {
        type: "p",
        text: "Each line shows the Old Testament range first, then the New Testament range. Divide each range by the number of days in the month, or read a little more on weekends if your weekdays are busy.",
      },
      {
        type: "ul",
        items: [
          "January — Genesis 1 to Exodus 27 · Matthew 1–22",
          "February — Exodus 28 to Deuteronomy 2 · Matthew 23 to Mark 15",
          "March — Deuteronomy 3 to Judges 21 · Mark 16 to Luke 21",
          "April — Ruth 1 to 1 Kings 19 · Luke 22 to John 19",
          "May — 1 Kings 20 to 2 Chronicles 20 · John 20 to Acts 19",
          "June — 2 Chronicles 21 to Job 29 · Acts 20 to Romans 13",
          "July — Job 30 to Psalm 64 · Romans 14 to 2 Corinthians 3",
          "August — Psalms 65–141 · 2 Corinthians 4 to Ephesians 5",
          "September — Psalm 142 to Isaiah 18 · Ephesians 6 to 1 Timothy 5",
          "October — Isaiah 19 to Jeremiah 29 · 1 Timothy 6 to Hebrews 13",
          "November — Jeremiah 30 to Daniel 2 · James 1 to Jude",
          "December — Daniel 3 to Malachi 4 · Revelation 1–22",
        ],
      },
      {
        type: "h2",
        text: "What you will read each season",
      },
      {
        type: "p",
        text: "Winter takes you through the beginnings: creation, the patriarchs, the Exodus, and the law, alongside Matthew and Mark's accounts of Jesus. Spring covers Israel's history in the land and the Gospels of Luke and John, with Easter falling on March 28, 2027, near your reading of the final chapters of Mark and the beginning of Luke's passion story. Summer moves through the end of the kings, Job, and the Psalms, while the New Testament track follows Paul's missionary journeys and his letter to the Romans. Fall brings the great prophets Isaiah and Jeremiah and the shorter letters, and December closes the year with Daniel, the minor prophets, and Revelation, ending with the promise of a new creation just as the Christmas season begins.",
      },
      {
        type: "h2",
        text: "Tips for finishing the year",
      },
      {
        type: "ul",
        items: [
          "Choose a fixed time and place, such as before breakfast or during a lunch break.",
          "Read the New Testament chapter first on busy days so you never lose touch with Jesus's story.",
          "Keep a one-line journal: one thing you learned about God each day.",
          "Use a reading partner or small group and check in once a week.",
          "When you hit difficult books like Leviticus or Chronicles, read an introduction first and look for how they point to Christ.",
          "Mark each finished month on a calendar and celebrate small milestones.",
        ],
      },
      {
        type: "h2",
        text: "Getting ready in December",
      },
      {
        type: "p",
        text: "The best time to prepare for a year of reading is the month before it starts. Pick the Bible you will use, whether a printed copy you can mark or the free online reader. Decide where you will keep track of progress, such as a paper checklist taped inside your Bible or a note on your phone. Tell one friend or family member about your goal and ask them to check on you in February, the month when many readers stall in the laws of Leviticus. If you are following our Advent plan, the habit you build in December will carry you straight into January 1.",
      },
      {
        type: "h2",
        text: "Other ways to read in 2027",
      },
      {
        type: "p",
        text: "A whole-Bible plan is not the only faithful option. If three chapters a day is too much right now, try our 90-day New Testament devotional first, or read one chapter a day through the Gospels and Psalms. For a deeper explanation of different approaches, including chronological and topical plans, see the one-year Bible reading plan guide. Every chapter in this schedule links to the free Holy Bible reader, so you can start reading [Genesis 1](/bible/genesis/1) right now.",
      },
      {
        type: "h2",
        text: "A prayer for a year in God's Word",
      },
      {
        type: "p",
        text: "Lord, as a new year begins, give me a hunger for your Word. Open my eyes to see wonderful things in your law. When I am tired or distracted, help me to keep going, and when I fall behind, remind me that your mercies are new every morning. Let this year of reading draw me closer to Jesus and change the way I love you and others. Amen.",
      },
    ],
  },
];
