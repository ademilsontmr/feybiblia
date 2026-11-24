import type { ProtestantArticle } from "../articleTypes";

/**
 * Practical prayer guides: the Serenity Prayer, how to pray, mealtime grace,
 * and bedtime prayers for families.
 * Scripture quotations: World English Bible (public domain).
 * Traditional prayers quoted here ("Come, Lord Jesus, be our guest";
 * "Now I lay me down to sleep") are centuries old and in the public domain.
 */

const WEB_SOURCE = {
  label: "World English Bible (public domain) — eBible.org",
  url: "https://ebible.org/web/",
};

export const prayerGuideArticles2: ProtestantArticle[] = [
  // ───────────────────────────────────────────── Serenity Prayer
  {
    pillar: "prayers",
    slug: "serenity-prayer",
    title: "The Serenity Prayer: Words, History, and Meaning",
    description:
      "The Serenity Prayer in full: its short and longer forms, Reinhold Niebuhr's role, how AA adopted it, the Bible verses behind it, and how to pray it well.",
    keywords:
      "serenity prayer, serenity prayer full version, reinhold niebuhr serenity prayer, god grant me the serenity, serenity prayer meaning",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New guide to the Serenity Prayer's wording, origins, and biblical roots.",
    readMinutes: 8,
    faq: [
      {
        q: "What are the words of the Serenity Prayer?",
        a: "The short version most people know reads: \"God, grant me the serenity to accept the things I cannot change, courage to change the things I can, and wisdom to know the difference.\"",
      },
      {
        q: "Who wrote the Serenity Prayer?",
        a: "It is credited to the American theologian Reinhold Niebuhr, who used a form of it in sermons and prayers in the 1930s and early 1940s. Researchers have debated earlier sources, but Niebuhr remains the most widely accepted author of the core prayer.",
      },
      {
        q: "Is the Serenity Prayer in the Bible?",
        a: "No. It is a modern Christian prayer, not Scripture. Its themes of acceptance, courage, and wisdom echo many biblical passages, such as James 1:5 and Joshua 1:9, but its wording is not a Bible verse.",
      },
      {
        q: "Why does Alcoholics Anonymous use the Serenity Prayer?",
        a: "Early AA members came across the prayer in the early 1940s and found it captured the heart of recovery: surrendering what you cannot control and taking responsibility for what you can. It has been printed and recited at meetings ever since.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Reinhold Niebuhr",
        url: "https://www.britannica.com/biography/Reinhold-Niebuhr",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Few prayers outside the Bible are as widely known as the Serenity Prayer. It hangs on kitchen walls, appears on coins handed out at recovery meetings, and gets whispered in hospital waiting rooms by people who would not call themselves religious. Its power lies in its honesty. In one sentence it names the three things every struggling person needs: peace about what cannot be changed, nerve to change what can, and the discernment to tell those two apart. This guide gives you the words, traces where they came from, connects them to Scripture, and shows how to pray them as a follower of Jesus.",
      },
      {
        type: "h2",
        text: "The words of the Serenity Prayer",
      },
      {
        type: "p",
        text: "The short form, the one printed in recovery literature and on countless plaques, reads:",
      },
      {
        type: "p",
        text: "\"God, grant me the serenity to accept the things I cannot change, courage to change the things I can, and wisdom to know the difference.\"",
      },
      {
        type: "p",
        text: "Niebuhr's own earliest published wording was a little different and written in the plural. It asked God for grace to accept with serenity the things that cannot be changed, courage to change the things that should be changed, and wisdom to distinguish one from the other. Notice the shift. The popular version speaks of what I \"can\" change; Niebuhr spoke of what \"should\" be changed. His version carries a moral edge: the question is not merely what lies within my power but what is right to pursue.",
      },
      {
        type: "p",
        text: "A longer version also circulates widely. After the familiar opening, it continues with lines about living one day at a time, accepting hardship as a pathway to peace, taking this sinful world as Jesus did rather than as we would like it, trusting that God will make all things right if we surrender to his will, and hoping to be reasonably happy in this life and supremely happy with him in the next. Those added lines are often printed under Niebuhr's name, but their authorship is uncertain, and many historians believe they were attached later by other hands. Because the history is murky, we summarize them here rather than present them as Niebuhr's verified text. Their message, though, is thoroughly Christian: daily dependence, patient endurance, and hope beyond the grave.",
      },
      {
        type: "h2",
        text: "Where the prayer came from",
      },
      {
        type: "p",
        text: "Reinhold Niebuhr (1892–1971) was one of the most influential American Protestant thinkers of the twentieth century. He pastored a congregation in Detroit before teaching for decades at Union Theological Seminary in New York, and he wrote about sin, power, justice, and the limits of human pride. The prayer fits his theology well. Niebuhr believed Christians must work hard for justice in a broken world while never imagining they could build heaven on earth by their own effort. Acceptance and courage, held together by wisdom, sum up that outlook.",
      },
      {
        type: "p",
        text: "Niebuhr's daughter, Elisabeth Sifton, wrote that her father composed the prayer for a summer church service in Massachusetts in the early 1940s. Other researchers have found Niebuhr-attributed versions in church bulletins and newspapers from the 1930s, which suggests he had been using some form of it for several years before that. A few scholars have argued that similar phrases existed even earlier. The honest summary is that the prayer took shape in Niebuhr's preaching during the 1930s and early 1940s and spread quickly from there, sometimes without his name attached.",
      },
      {
        type: "p",
        text: "Its most famous journey came through Alcoholics Anonymous. In the early 1940s, AA's co-founder Bill Wilson and other early members encountered the prayer in print and recognized how closely it matched what they were learning in recovery. They began printing it on cards and reciting it in meetings. Through AA and the many twelve-step groups that followed, the prayer reached millions of people who might never have opened a book of theology. During the Second World War, versions were also distributed to American service members.",
      },
      {
        type: "h2",
        text: "Biblical roots of serenity, courage, and wisdom",
      },
      {
        type: "p",
        text: "The Serenity Prayer is not a Bible verse, and it should never be treated as one. But nearly every phrase draws on themes Scripture teaches plainly. Praying it with those passages in mind keeps it anchored in God's Word rather than in general self-help.",
      },
      {
        type: "ul",
        items: [
          "Serenity and acceptance: Paul wrote, \"I have learned in whatever state I am, to be content in it\" (Philippians 4:11). Contentment is learned, not instant, and it rests on Christ's strength rather than on circumstances.",
          "Courage: God told Joshua, \"Be strong and courageous. Don't be afraid. Don't be dismayed, for Yahweh your God is with you wherever you go\" (Joshua 1:9). Biblical courage is grounded in God's presence, not in self-confidence.",
          "Wisdom: \"If any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him\" (James 1:5). The prayer's final request is exactly the kind God promises to answer.",
          "One day at a time: Jesus said, \"Don't be anxious for tomorrow, for tomorrow will be anxious for itself. Each day's own evil is sufficient\" (Matthew 6:34).",
          "Peace in a troubled world: \"In the world you have trouble; but cheer up! I have overcome the world\" (John 16:33).",
        ],
      },
      {
        type: "p",
        text: "Behind all of these stands Jesus in Gethsemane, praying, \"Father, if you are willing, remove this cup from me. Nevertheless, not my will, but yours, be done\" (Luke 22:42). That is serenity of the deepest kind: not passive resignation, but active trust in a Father who is good. Read the scene in [Luke 22](/bible/luke/22) and you will see acceptance and courage living in the same heart.",
      },
      {
        type: "h2",
        text: "How to pray the Serenity Prayer as a Christian",
      },
      {
        type: "p",
        text: "Because the words are short, they can be rattled off without thought. Try slowing down and letting each line become its own conversation with God.",
      },
      {
        type: "ul",
        items: [
          "Address God personally. Before saying \"grant me,\" pause to remember who you are talking to: your Father in heaven, revealed in Jesus. That keeps the prayer from becoming a mantra.",
          "Name what you cannot change. Be specific: a diagnosis, a past mistake, another person's choices, a loss. Hand each one to God out loud.",
          "Name what you can change. A phone call you have avoided, a habit, an apology, a boundary. Ask for courage for that particular step today.",
          "Ask for wisdom where the line is blurry. Many situations are part one and part the other. Ask God to show you where your responsibility ends, and invite a trusted friend or pastor into the question.",
          "End with surrender and thanks. Close in Jesus's name, thanking God that he holds what you have released.",
        ],
      },
      {
        type: "p",
        text: "The prayer pairs naturally with honest prayers about worry. If anxious thoughts are what you most need to bring to God, our [prayer for anxiety and peace](/prayers/prayer-for-anxiety-and-peace) walks through Philippians 4 step by step, and [faith and mental health](/christian-living/faith-and-mental-health) explains how prayer, community, and professional care work together.",
      },
      {
        type: "h2",
        text: "A Scripture-shaped serenity prayer of your own",
      },
      {
        type: "p",
        text: "Once you know the shape of the prayer, you can expand it in your own words. Here is an original example you might adapt:",
      },
      {
        type: "p",
        text: "Father, this morning I bring You the things that sit outside my hands: the test results I am waiting for, the friend who will not return my calls, the years I cannot relive. I lay them at Your feet and ask for a quiet heart. Show me the one thing I can do today, and give me the nerve to do it instead of putting it off again. Where I cannot tell my part from Yours, give me the wisdom You promise to those who ask. Teach me to live this single day in Your strength, and keep my hope fixed on the day when You make all things new. Through Jesus, who trusted You even in the garden, Amen.",
      },
      {
        type: "p",
        text: "The Serenity Prayer will never replace the pattern Jesus gave his disciples. For that foundation, see our study of [the Lord's Prayer](/prayers/lords-prayer-meaning). But as a short, honest cry for help, it has served believers and seekers for nearly a century, and it can serve you today.",
      },
    ],
  },

  // ───────────────────────────────────────────── How to Pray
  {
    pillar: "prayers",
    slug: "how-to-pray",
    title: "How to Pray: A Simple Biblical Guide for Beginners",
    description:
      "Never sure what to say to God? Learn how to pray from Matthew 6, the Lord's Prayer pattern, the ACTS model, praying Scripture, and honest help with obstacles.",
    keywords:
      "how to pray, how to pray to god, how to pray for beginners, learning to pray christian, acts prayer model, how to start praying",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New beginner's guide to prayer built on Matthew 6 and the Lord's Prayer.",
    readMinutes: 9,
    faq: [
      {
        q: "Is there a right way to pray?",
        a: "There is no magic formula. Jesus warned against showy prayers and empty repetition (Matthew 6:5–8) and then gave a pattern rather than a script. Prayer is sincere, trusting conversation with God the Father through Jesus.",
      },
      {
        q: "What is the ACTS prayer model?",
        a: "ACTS stands for Adoration, Confession, Thanksgiving, and Supplication. It is a simple teaching outline, not a biblical command, that helps beginners include praise, repentance, gratitude, and requests in their prayers.",
      },
      {
        q: "Do I have to close my eyes or kneel to pray?",
        a: "No. Scripture shows people praying standing, kneeling, lying down, with hands lifted, and while walking. Posture can help focus, but God looks at the heart.",
      },
      {
        q: "Why do Christians pray \"in Jesus's name\"?",
        a: "Jesus taught his disciples to ask in his name (John 16:23–24). It means coming to the Father on the basis of who Jesus is and what he has done, not on our own merit. It is a confession of trust, not a password.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Westminster Shorter Catechism (Q&A 98–107) — on prayer",
        url: "https://www.opc.org/sc.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "If you have ever wanted to pray but felt awkward, unsure, or tongue-tied, you are in good company. Jesus's own disciples, men who had grown up in a praying culture, watched him pray and then asked, \"Lord, teach us to pray\" (Luke 11:1). Prayer is something we learn. The good news is that the Bible does not leave beginners guessing. It gives a clear invitation, a simple pattern, and patient encouragement for the days when prayer feels hard. This guide walks you through the essentials so you can start talking with God today.",
      },
      {
        type: "h2",
        text: "What prayer is (and what it is not)",
      },
      {
        type: "p",
        text: "At its heart, prayer is talking with God as a child talks with a loving father. It is not a performance, a technique for getting what we want, or a test of eloquence. Christians pray to the Father, through the Son, by the help of the Holy Spirit. We come not because we are impressive but because Jesus has opened the way. Hebrews puts it boldly: \"Let's therefore draw near with boldness to the throne of grace, that we may receive mercy and may find grace for help in time of need\" (Hebrews 4:16).",
      },
      {
        type: "p",
        text: "Even when words fail, you are not alone. Paul admits, \"we don't know how to pray as we ought. But the Spirit himself makes intercession for us with groanings which can't be uttered\" (Romans 8:26). A sigh offered to God in faith is a real prayer.",
      },
      {
        type: "h2",
        text: "Jesus's first lesson: Matthew 6:5–8",
      },
      {
        type: "p",
        text: "Before Jesus gave his model prayer, he cleared away two bad habits. First, he warned against praying to be seen: \"When you pray, you shall not be as the hypocrites, for they love to stand and pray in the synagogues and in the corners of the streets, that they may be seen by men\" (Matthew 6:5). Instead, \"enter into your inner room, and having shut your door, pray to your Father who is in secret\" (verse 6). Prayer is first of all a private relationship, not a public display.",
      },
      {
        type: "p",
        text: "Second, he warned against piling up words: \"In praying, don't use vain repetitions, as the Gentiles do; for they think that they will be heard for their much speaking\" (verse 7). Then comes one of the most freeing sentences in the Bible: \"your Father knows what things you need, before you ask him\" (verse 8). We do not pray to inform God or wear him down. We pray because he is our Father and delights to hear his children.",
      },
      {
        type: "h2",
        text: "Use the Lord's Prayer as your pattern",
      },
      {
        type: "p",
        text: "Jesus then said, \"Pray like this\" (Matthew 6:9). The Lord's Prayer can be prayed word for word, and many churches do. It also works as an outline you fill in with your own concerns. Each line opens a door:",
      },
      {
        type: "ul",
        items: [
          "\"Our Father in heaven, may your name be kept holy.\" Start with who God is. Praise him for one thing you know about his character.",
          "\"Let your Kingdom come. Let your will be done on earth as it is in heaven.\" Ask for God's purposes in your home, church, city, and the world before your own list.",
          "\"Give us today our daily bread.\" Bring your practical needs: food, work, health, rent, wisdom for a decision.",
          "\"Forgive us our debts, as we also forgive our debtors.\" Confess specific sins and release the people who have wronged you.",
          "\"Bring us not into temptation, but deliver us from the evil one.\" Ask for strength where you are weak and protection from spiritual harm.",
        ],
      },
      {
        type: "p",
        text: "For a deeper phrase-by-phrase study, read our full guide to [the Lord's Prayer meaning](/prayers/lords-prayer-meaning), and read the whole sermon around it in [Matthew 6](/bible/matthew/6).",
      },
      {
        type: "h2",
        text: "The ACTS model: an easy outline",
      },
      {
        type: "p",
        text: "Many churches teach new believers a memory aid called ACTS. It is not found in the Bible as a formula, but it reflects the kinds of prayer Scripture models and keeps your prayers from shrinking to a shopping list.",
      },
      {
        type: "ul",
        items: [
          "Adoration: praise God for who he is, his holiness, mercy, power, and faithfulness. The Psalms are full of examples.",
          "Confession: agree with God about your sin and receive his cleansing. \"If we confess our sins, he is faithful and righteous to forgive us the sins, and to cleanse us from all unrighteousness\" (1 John 1:9).",
          "Thanksgiving: thank him for specific gifts, both large and small. \"In everything give thanks, for this is the will of God in Christ Jesus toward you\" (1 Thessalonians 5:18).",
          "Supplication: bring requests for yourself and others. James reminds us, \"pray for one another, that you may be healed\" (James 5:16).",
        ],
      },
      {
        type: "p",
        text: "A short ACTS prayer might sound like this: \"Lord, You are patient and kind beyond anything I deserve. I confess I was harsh with my brother today and proud about it. Thank You for the job I have and the friend who checked on me this week. Please give my mother relief from her pain, and help me apologize well tonight. In Jesus's name, Amen.\" Thanksgiving deserves its own time too; see our [prayer of gratitude and thanksgiving](/prayers/prayer-of-gratitude-and-thanksgiving).",
      },
      {
        type: "h2",
        text: "Pray the words of Scripture",
      },
      {
        type: "p",
        text: "When you do not know what to say, borrow God's own words. Open to a psalm, read a verse slowly, and turn it into a prayer. Psalm 23 becomes \"Lord, be my shepherd today; lead me beside quiet waters in this hectic week.\" Psalm 139:23 becomes a request for God to search your heart. A good starting place is the Psalms, which are prayers inspired by the Holy Spirit and cover every emotion from joy to despair. Our [Psalm 23 meaning](/bible-study/psalm-23-meaning) study is a helpful companion. Praying Scripture keeps your prayers rooted in truth and slowly teaches you a richer vocabulary for talking with God.",
      },
      {
        type: "h2",
        text: "Keep praying: persistence and common obstacles",
      },
      {
        type: "p",
        text: "Jesus \"spoke a parable to them that they must always pray, and not give up\" (Luke 18:1). He also promised, \"Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you\" (Matthew 7:7). Persistence is not about convincing a reluctant God. It is about staying close to a good one while we wait. Here are obstacles nearly every beginner meets, with a practical response for each:",
      },
      {
        type: "ul",
        items: [
          "\"My mind wanders.\" Pray out loud, write your prayers in a notebook, or walk while you pray. When you drift, simply return without guilt.",
          "\"I don't have time.\" Start with five minutes at a set time and place. Jesus himself rose early to pray in a quiet spot (Mark 1:35). A [morning prayer to start the day](/prayers/morning-prayer-to-start-the-day) is an easy anchor.",
          "\"I feel like God isn't listening.\" Feelings rise and fall; God's promises do not. Keep praying the truths of Scripture, and tell God honestly how you feel. The psalmists did.",
          "\"I'm not good enough to pray.\" No one is. Prayer rests on Jesus's worthiness, not yours. Confession is a doorway into prayer, not a barrier to it.",
          "\"God didn't give me what I asked.\" Sometimes the answer is yes, sometimes wait, sometimes no, and sometimes something better than we imagined. Keep trusting his wisdom and love.",
        ],
      },
      {
        type: "h2",
        text: "Your first week of prayer",
      },
      {
        type: "p",
        text: "Try this simple plan. Each day, choose a quiet moment and spend five to ten minutes with God. On day one, pray the Lord's Prayer slowly, pausing after each line. On day two, use the ACTS outline. On day three, read Psalm 23 and pray it back to God. On day four, write a short list of people you love and pray for each by name. On day five, spend the whole time giving thanks. On day six, confess anything weighing on your conscience and receive God's forgiveness. On day seven, pray with someone else, a spouse, friend, or small group. By the end of the week, you will have practiced the main ways Christians have prayed for two thousand years, and you will discover that the Father has been waiting to hear from you all along.",
      },
    ],
  },

  // ───────────────────────────────────────────── Prayer Before Meals
  {
    pillar: "prayers",
    slug: "prayer-before-meals",
    title: "Prayer Before Meals: Short Graces for Families",
    description:
      "Why Christians give thanks before eating, plus short original mealtime prayers for families, kids, and guests, and the classic \"Come, Lord Jesus\" table prayer.",
    keywords:
      "prayer before meals, mealtime prayer, grace before meals, short prayer before eating, table prayer for kids, christian dinner prayer",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New collection of mealtime graces with the biblical basis for giving thanks.",
    readMinutes: 7,
    faq: [
      {
        q: "Is praying before meals commanded in the Bible?",
        a: "There is no single verse requiring a prayer before every meal, but Scripture repeatedly models giving thanks for food. Jesus gave thanks before feeding crowds, and Paul teaches that food is received with thanksgiving (1 Timothy 4:4–5).",
      },
      {
        q: "What is a short prayer before meals?",
        a: "A simple one is: \"Thank You, Father, for this food and for the hands that made it. Bless our time together, in Jesus's name. Amen.\" Short, sincere words are enough.",
      },
      {
        q: "Where does \"Come, Lord Jesus, be our guest\" come from?",
        a: "It is a traditional table prayer long associated with German Lutheran households and often linked to Martin Luther's tradition. It has been used for generations and is in the public domain.",
      },
      {
        q: "Should I pray before eating in a restaurant?",
        a: "Many Christians do, quietly and briefly. Jesus warned against praying to be seen (Matthew 6:5), so the goal is sincere thanks, not display. A short, unhurried grace is appropriate almost anywhere.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Luther's Small Catechism — blessing before and after meals (Book of Concord)",
        url: "https://bookofconcord.org/small-catechism/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Pausing to pray before a meal is one of the oldest and simplest Christian habits. In many homes it is the one moment each day when the whole family bows together. Mealtime grace can become routine, but at its best it reminds us that every bite is a gift, that God is present at our table, and that gratitude is the right response to his kindness. This guide explains the biblical reasons for giving thanks before eating and offers a collection of short, fresh prayers you can use with children, guests, and on busy weeknights.",
      },
      {
        type: "h2",
        text: "Why Christians give thanks before eating",
      },
      {
        type: "p",
        text: "Israel was taught to connect food with praise from the beginning. Moses told the people, \"You shall eat and be full, and you shall bless Yahweh your God for the good land which he has given you\" (Deuteronomy 8:10). The psalmist saw every creature's daily meal as coming from God's open hand: \"The eyes of all wait for you. You give them their food in due season. You open your hand, and satisfy the desire of every living thing\" (Psalm 145:15–16).",
      },
      {
        type: "p",
        text: "Jesus practiced this habit openly. Before feeding the five thousand, \"he took the five loaves and the two fish, and looking up to heaven, he blessed, broke and gave the loaves\" (Matthew 14:19). John records that \"Jesus took the loaves; and having given thanks, he distributed\" them (John 6:11). After his resurrection, at the table in Emmaus, \"he took the bread and gave thanks\" (Luke 24:30), and the disciples recognized him in that familiar act. Even Paul, on a storm-battered ship, \"took bread, he gave thanks to God in the presence of all, then he broke it and began to eat\" (Acts 27:35), encouraging frightened sailors by his calm gratitude.",
      },
      {
        type: "p",
        text: "Paul also gives the theology behind the practice: \"every creature of God is good, and nothing is to be rejected, if it is received with thanksgiving. For it is sanctified through the word of God and prayer\" (1 Timothy 4:4–5). Grace before meals does not make food magically holy. It receives ordinary food as a gift and sets the meal apart for God's glory, in keeping with \"whether therefore you eat, or drink, or whatever you do, do all to the glory of God\" (1 Corinthians 10:31).",
      },
      {
        type: "h2",
        text: "A traditional table prayer",
      },
      {
        type: "p",
        text: "One of the best-loved graces in Protestant history comes from German Lutheran homes and has been passed down for generations. Its usual English form is:",
      },
      {
        type: "p",
        text: "\"Come, Lord Jesus, be our guest, and let these gifts to us be blessed. Amen.\"",
      },
      {
        type: "p",
        text: "The prayer is short enough for a toddler to learn and rich enough for adults to mean. It asks Jesus to be present at the table as he was in the homes of Mary, Martha, Zacchaeus, and the disciples at Emmaus. Some families add a second line after the meal, thanking God for what they have received. Luther's Small Catechism also encouraged households to pray before and after eating, often using Psalm 145:15–16 at the start of the meal.",
      },
      {
        type: "h2",
        text: "Short mealtime prayers for every day",
      },
      {
        type: "p",
        text: "These original prayers are meant to be read aloud as written or reshaped in your own words.",
      },
      {
        type: "ul",
        items: [
          "Gracious Father, the table is full because Your hand is open. Teach us to eat with thankful hearts and to remember those whose plates are empty tonight. In Jesus's name, Amen.",
          "Lord, thank You for the farmers, drivers, grocers, and cooks whose work brought this meal to us. Bless each one, and bless our conversation as we eat. Amen.",
          "God of every good gift, we did not earn this bread, but You gave it anyway. Make us generous the way You are generous. Through Christ our Lord, Amen.",
          "Father, slow us down for this meal. Quiet the rush of the day, help us really listen to one another, and let this table be a place of kindness. Amen.",
          "Jesus, You fed the hungry crowds and ate with sinners. Sit with us now, nourish our bodies with this food and our souls with Your presence. Amen.",
        ],
      },
      {
        type: "h2",
        text: "Mealtime prayers for kids",
      },
      {
        type: "p",
        text: "Children learn to pray by hearing and repeating simple words. Rhythm and rhyme help them remember. Let them take turns leading, and do not be afraid of giggles; joy belongs at the table too.",
      },
      {
        type: "ul",
        items: [
          "Thank You, God, for crunchy, sweet, and warm things too; every yummy bite we eat is a little gift from You. Amen.",
          "God who made the sun and rain that help the gardens grow, thank You for our food today, and help us share it so. Amen.",
          "Dear Jesus, thank You for my plate and for my family here. Help me use good manners and be kind to those sitting near. Amen.",
          "Thank You, Lord, for milk and bread, for apples, peas, and cheese; You give us all the food we need, so thank You, God, for these! Amen.",
        ],
      },
      {
        type: "p",
        text: "Older children can be invited to name one thing they are thankful for that day before someone closes in prayer. That small practice turns grace into a family conversation and helps kids notice God's kindness in everyday life. For more ideas on faith at home, see [teaching kids the Bible at home](/christian-living/teaching-kids-the-bible-at-home).",
      },
      {
        type: "h2",
        text: "Prayers for holidays, guests, and hard seasons",
      },
      {
        type: "p",
        text: "Special meals often call for a slightly fuller prayer. When guests join you, keep the prayer welcoming and brief so no one feels uncomfortable.",
      },
      {
        type: "ul",
        items: [
          "For a holiday table: Lord of the harvest, thank You for the people gathered here and for the ones we miss today. Bless this feast, heal what is broken among us, and fill this house with gratitude. Amen.",
          "When hosting guests: Father, thank You for friends at our table. Bless this food and this evening, and let everyone here feel at home. Amen.",
          "In a lean season: Provider God, this meal is simpler than we hoped, but it is still Your gift. Thank You for enough for today, and help us trust You for tomorrow. Amen.",
          "After a loss: Lord, the table feels different now. Thank You for the years we shared meals with the one we miss. Comfort us as we eat together. Amen.",
        ],
      },
      {
        type: "h2",
        text: "Keeping grace from becoming a habit without heart",
      },
      {
        type: "p",
        text: "Any repeated prayer can slide into autopilot. That is not a reason to stop, but it is a reason to refresh. Rotate between a memorized grace and a spontaneous one. Sing a short doxology occasionally. Read a single verse such as \"Oh taste and see that Yahweh is good\" (Psalm 34:8) before praying. Pray after the meal as well as before, as the Old Testament pattern of eating, being full, and then blessing God suggests. Most of all, let gratitude spill beyond the table into the rest of life. If you want to cultivate that wider thankfulness, our [prayer of gratitude and thanksgiving](/prayers/prayer-of-gratitude-and-thanksgiving) is a good next step, and our [prayer for family unity](/prayers/prayer-for-family-unity) fits naturally around the dinner table.",
      },
    ],
  },

  // ───────────────────────────────────────────── Bedtime Prayer
  {
    pillar: "prayers",
    slug: "bedtime-prayer",
    title: "Bedtime Prayers for Adults and Kids",
    description:
      "Short bedtime prayers for children and adults, Psalm 4:8, the classic \"Now I lay me down to sleep,\" and simple ways to build a nightly family prayer habit.",
    keywords:
      "bedtime prayer, bedtime prayer for kids, night prayer before sleep, short bedtime prayers, now i lay me down to sleep prayer, children's evening prayer",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New collection of short bedtime prayers and tips for a family prayer routine.",
    readMinutes: 7,
    faq: [
      {
        q: "What is a good short bedtime prayer?",
        a: "Try: \"Lord, thank You for today. Forgive me where I went wrong, watch over the people I love, and give me peaceful sleep. In Jesus's name, Amen.\" Short and honest is best at the end of the day.",
      },
      {
        q: "Who wrote \"Now I lay me down to sleep\"?",
        a: "The author is unknown. The prayer appeared in the New England Primer in the 1700s and was used for generations to teach children to read and pray. It is in the public domain.",
      },
      {
        q: "Is the line \"If I should die before I wake\" too scary for kids?",
        a: "Some children find it unsettling, and many families substitute a gentler line. Others use it to talk calmly about God's care in life and death. Know your child and choose what helps them rest in God's love.",
      },
      {
        q: "What Bible verse is good for bedtime?",
        a: "Psalm 4:8 is a classic: \"In peace I will both lay myself down and sleep, for you, Yahweh alone, make me live in safety.\" Psalm 3:5 and Proverbs 3:24 are also comforting at night.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — The New England Primer",
        url: "https://www.britannica.com/topic/The-New-England-Primer",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The last moments of the day are a natural time to turn toward God. The house grows quiet, the to-do list is set aside, and the heart has space to reflect. For children, a bedtime prayer is often their first experience of talking with God on their own. For adults, it is a way to hand the day back to the Lord before sleep. This guide gathers short prayers for both, explains the classic children's prayer many of us grew up with, and offers practical help for making evening prayer a lasting family habit. If you are wrestling with sleeplessness or a restless mind, our [prayer for peace and sleep](/prayers/prayer-for-peace-and-sleep) goes deeper into that struggle; this page focuses on simple, everyday bedtime prayers.",
      },
      {
        type: "h2",
        text: "The Bible's invitation to pray at night",
      },
      {
        type: "p",
        text: "David wrote one of Scripture's most beloved evening verses: \"In peace I will both lay myself down and sleep, for you, Yahweh alone, make me live in safety\" (Psalm 4:8). In a nearby psalm he recalled, \"I laid myself down and slept. I awakened; for Yahweh sustains me\" (Psalm 3:5). Sleep itself is a gift: \"he gives sleep to his loved ones\" (Psalm 127:2). And God's watchful care does not pause when ours does: \"he who keeps Israel will neither slumber nor sleep\" (Psalm 121:4). Our [Psalm 121 meaning](/bible/psalm-121-meaning) study unpacks that promise further.",
      },
      {
        type: "p",
        text: "Scripture also links bedtime with teaching children. Moses told parents to talk about God's words \"when you sit in your house, and when you walk by the way, and when you lie down, and when you rise up\" (Deuteronomy 6:7). Lying down is named on purpose. The minutes before a child falls asleep are some of the most open and tender of the whole day.",
      },
      {
        type: "h2",
        text: "The classic: \"Now I lay me down to sleep\"",
      },
      {
        type: "p",
        text: "Generations of English-speaking children learned this prayer, which appeared in the New England Primer during the 1700s. Its author is unknown, and it is in the public domain. The traditional words are:",
      },
      {
        type: "p",
        text: "\"Now I lay me down to sleep, I pray the Lord my soul to keep; if I should die before I wake, I pray the Lord my soul to take.\"",
      },
      {
        type: "p",
        text: "The prayer was written in an era when childhood illness was common, and its third line reflects an honest trust in God for both life and death. Some children find that line frightening, though, and many families adapt it. One original alternative is: \"Now I lay me down to sleep, I pray the Lord my soul to keep; hold me close all through the night, and wake me to the morning light.\" Whichever you choose, the heart of the prayer is the same: entrusting ourselves to God, echoing the psalm Jesus prayed from the cross: \"Into your hand I commend my spirit\" (Psalm 31:5; compare Luke 23:46).",
      },
      {
        type: "h2",
        text: "Short bedtime prayers for kids",
      },
      {
        type: "p",
        text: "Young children do best with short words they can repeat or memorize. Let them add names and details of their own.",
      },
      {
        type: "ul",
        items: [
          "Dear God, thank You for my bed, my blanket, and my pillow too. Thank You for the fun today. Help me sleep and dream of You. Amen.",
          "Jesus, You are with me when the lights go out. You are bigger than the dark and stronger than my fears. Please keep me safe tonight. Amen.",
          "Thank You, God, for Mom and Dad, for friends and grandparents and pets. Please bless each one I love tonight, and help me rest. Amen.",
          "Lord, I'm sorry for the times today I wasn't kind. Thank You for forgiving me. Help me start fresh tomorrow. Amen.",
          "God, the stars are shining because You put them there. You know my name and You hold me in Your care. Good night, God. Amen.",
        ],
      },
      {
        type: "h2",
        text: "Short bedtime prayers for adults",
      },
      {
        type: "p",
        text: "Adult evening prayers often include three movements: thanks for the day, honesty about failure, and trust for the night ahead.",
      },
      {
        type: "ul",
        items: [
          "Father, I give back to You the hours of this day: the good conversations and the clumsy ones, the work finished and the work left undone. Thank You that You hold it all. Let me rest in that. Amen.",
          "Lord Jesus, before I sleep, I confess the words I wish I could take back today. Wash me clean, settle my conscience, and help me make things right tomorrow. Amen.",
          "God of the night watches, I name the people on my heart: those who are sick, those who are lonely, those far from You. Keep them tonight as You keep me. Amen.",
          "Father, tomorrow is not mine to carry yet. I set it down beside the bed and trust You with it. Give my body sleep and my soul quiet. Amen.",
        ],
      },
      {
        type: "p",
        text: "For couples, praying together briefly before sleep can be a quiet strength in marriage. One spouse might thank God for something specific about the other, and the other might close by praying for the coming day. It need not take more than a minute. Paul's counsel, \"Don't let the sun go down on your wrath\" (Ephesians 4:26), gives bedtime prayer a special place in reconciling small tensions before they harden.",
      },
      {
        type: "h2",
        text: "Building a bedtime prayer habit",
      },
      {
        type: "p",
        text: "Habits grow from small, repeatable steps attached to things you already do. The goal is not a perfect routine but a steady one.",
      },
      {
        type: "ul",
        items: [
          "Attach prayer to an existing routine: after brushing teeth, after the bedtime story, or when the lamp goes off.",
          "Keep it short at first. Two minutes every night beats twenty minutes once a month.",
          "Let children lead. Start by having them repeat your words, then invite them to add one thing they are thankful for and one person to pray for.",
          "Use a simple pattern, such as \"thank You, sorry, please,\" so everyone knows what to expect.",
          "Read one verse before praying. Psalm 4:8, Proverbs 3:24, or Matthew 11:28 make good bedtime companions.",
          "Put screens away before prayer, so the last words of the day are spoken to God rather than scrolled past.",
          "Be gentle with missed nights. Simply start again; God's mercies do not run out.",
        ],
      },
      {
        type: "p",
        text: "Evening prayer pairs naturally with prayer at dawn. Bookending your day with the Lord, using a [morning prayer to start the day](/prayers/morning-prayer-to-start-the-day) and a short prayer at night, frames everything in between with his presence. If you want a longer reflection for the end of the day, try our [evening devotional reflection](/devotionals/evening-devotional-reflection).",
      },
      {
        type: "h2",
        text: "A closing prayer for tonight",
      },
      {
        type: "p",
        text: "Lord, the day is done and I am tired. Thank You for every grace I noticed and the many I missed. Forgive what I did wrong, and heal what others did against me. Watch over this home, the people I love, and the people I find hard to love. You never sleep, so I can. Into Your hands I place my body, my mind, and my tomorrow. Give me rest, and wake me ready to serve You. In Jesus's name, Amen.",
      },
    ],
  },
];
