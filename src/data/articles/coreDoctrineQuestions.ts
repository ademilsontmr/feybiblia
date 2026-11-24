import type { ProtestantArticle } from "../articleTypes";

/**
 * Core doctrine questions people search most often
 * (the Trinity, the Holy Spirit, baptism, heaven, the rapture and end times).
 * Scripture quotations: World English Bible (public domain).
 */

const WEB_SOURCE = {
  label: "World English Bible (public domain) — eBible.org",
  url: "https://ebible.org/web/",
};

export const coreDoctrineArticles: ProtestantArticle[] = [
  {
    pillar: "protestantism",
    slug: "what-is-the-trinity",
    title: "What Is the Trinity? One God in Three Persons",
    description:
      "What is the Trinity? A clear Protestant guide to one God in three persons: the biblical basis, the Nicene Creed, modalism and Arianism, and why analogies fall short.",
    keywords:
      "what is the trinity, trinity explained, one god in three persons, is the trinity in the bible, father son and holy spirit",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New guide explaining the doctrine of the Trinity from Scripture and the creeds.",
    readMinutes: 10,
    faq: [
      {
        q: "Is the word \"Trinity\" in the Bible?",
        a: "No. The word was first used in Latin by Tertullian around the early third century. But the teaching it names is drawn from Scripture: there is one God, and the Father, the Son, and the Holy Spirit are each fully God and yet distinct from one another.",
      },
      {
        q: "Do Christians worship three gods?",
        a: "No. Christians are monotheists. The Bible insists there is only one God (Deuteronomy 6:4). The Trinity does not add gods; it describes the one God as he has revealed himself: one being, three persons.",
      },
      {
        q: "Is the Trinity a contradiction?",
        a: "A contradiction would be saying God is one and three in the same sense. The doctrine says God is one in essence or being and three in persons. That is a mystery beyond full human understanding, but it is not a logical contradiction.",
      },
      {
        q: "Which churches deny the Trinity?",
        a: "Groups such as Jehovah's Witnesses, The Church of Jesus Christ of Latter-day Saints, Christadelphians, and Oneness Pentecostals reject the historic doctrine. Lutheran, Reformed, Anglican, Methodist, Baptist, and most Pentecostal churches affirm it as essential Christian teaching.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Trinity (Christianity)",
        url: "https://www.britannica.com/topic/Trinity-Christianity",
      },
      {
        label: "Encyclopaedia Britannica — Nicene Creed",
        url: "https://www.britannica.com/topic/Nicene-Creed",
      },
      {
        label: "Westminster Confession of Faith (chapter 2) — Of God and the Holy Trinity",
        url: "https://www.opc.org/wcf.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Every Sunday, millions of Protestants are baptized, blessed, and dismissed \"in the name of the Father and of the Son and of the Holy Spirit.\" Yet when someone asks, \"What is the Trinity?\" many believers struggle to answer. Some reach for an illustration about water or an egg; others say it is simply a mystery and leave it there. The doctrine is indeed beyond our full comprehension, but it is not vague. Christians across the centuries have stated it with care, because it describes who God actually is. This guide explains the teaching in plain words, shows where it comes from in Scripture, and points out the mistakes the church learned to avoid.",
      },
      {
        type: "h2",
        text: "The Trinity in one sentence",
      },
      {
        type: "p",
        text: "There is one God, eternally existing as three distinct persons, the Father, the Son, and the Holy Spirit, each of whom is fully and equally God. Three claims are packed into that sentence, and the doctrine needs all three at once: God is one; the Father, Son, and Spirit are each truly God; and the three are genuinely distinct from each other, not three names for the same person. Remove any one of these and you end up with something other than the Christian faith.",
      },
      {
        type: "p",
        text: "Theologians use two words to keep this straight. God is one in \"essence\" or \"being\" (what God is), and three in \"persons\" (who God is). The Father is not the Son, the Son is not the Spirit, and the Spirit is not the Father, yet they share one undivided divine life. They are not three parts of God, each holding a third of the divine nature. Each person is wholly God.",
      },
      {
        type: "h2",
        text: "Where the Bible teaches it",
      },
      {
        type: "p",
        text: "The Trinity is not stated in a single verse, but it rises out of the whole biblical story. The Old Testament lays the foundation with an uncompromising confession of one God: \"Hear, Israel: Yahweh is our God. Yahweh is one\" (Deuteronomy 6:4). Through Isaiah, God declares, \"I am Yahweh, and there is no one else. Besides me, there is no God\" (Isaiah 45:5). The New Testament never retreats from this. The apostles were devout Jewish monotheists.",
      },
      {
        type: "p",
        text: "Yet the same apostles worshiped Jesus and spoke of the Spirit as God. John begins his Gospel, \"In the beginning was the Word, and the Word was with God, and the Word was God\" (John 1:1), language that both distinguishes the Word from God the Father and identifies him as God. When Ananias lied about his gift, Peter told him he had lied \"to the Holy Spirit\" and in the next breath, \"You haven't lied to men, but to God\" (Acts 5:3–4). Paul could write that \"to us there is one God, the Father... and one Lord, Jesus Christ, through whom are all things\" (1 Corinthians 8:6), placing Jesus inside Israel's confession of the one Lord.",
      },
      {
        type: "ul",
        items: [
          "At Jesus's baptism all three persons appear together: the Son comes up from the water, the Spirit descends \"as a dove,\" and the Father's voice says, \"This is my beloved Son, with whom I am well pleased\" (Matthew 3:16–17).",
          "The Great Commission names one name shared by three: \"baptizing them in the name of the Father and of the Son and of the Holy Spirit\" (Matthew 28:19).",
          "Paul closes a letter with a three-part blessing: \"The grace of the Lord Jesus Christ, God's love, and the fellowship of the Holy Spirit be with you all\" (2 Corinthians 13:14).",
          "Peter describes salvation as the work of the Father's foreknowledge, the Spirit's sanctifying, and obedience to Jesus Christ (1 Peter 1:2).",
          "Jesus speaks of the Spirit as \"another Counselor\" whom the Father will send (John 14:16), showing that the Spirit is a distinct person, not merely a force.",
        ],
      },
      {
        type: "h2",
        text: "How the church put it into words",
      },
      {
        type: "p",
        text: "Early Christians prayed and baptized in a Trinitarian way long before they wrote formal definitions. Definitions came when teachers proposed ideas that threatened the gospel. The Council of Nicaea in AD 325 confessed that the Son is \"of one being with the Father,\" using the Greek word homoousios. The Council of Constantinople in 381 expanded the creed to confess the Holy Spirit as \"the Lord, the giver of life,\" who \"with the Father and the Son is worshiped and glorified.\" This Nicene-Constantinopolitan Creed is the most widely shared statement of faith in Christianity, recited by Orthodox, Roman Catholic, and many Protestant congregations alike.",
      },
      {
        type: "p",
        text: "The Reformers did not reopen these questions. Luther's Augsburg Confession (1530) begins its first article by affirming the Nicene teaching on God. The Westminster Confession of Faith (1646) states that \"in the unity of the Godhead there be three persons, of one substance, power, and eternity.\" Baptist confessions, Anglican Articles, and Methodist Articles of Religion all say the same. You can read how this fits with other shared convictions in our overview of [core Protestant doctrines](/protestantism/core-protestant-doctrines).",
      },
      {
        type: "h2",
        text: "Three errors the church rejected",
      },
      {
        type: "h3",
        text: "Modalism",
      },
      {
        type: "p",
        text: "Modalism, associated with the third-century teacher Sabellius, says God is one person who appears in three different modes or roles: as Father in creation, as Son in redemption, and as Spirit in the church. It sounds simple, but it cannot explain why the Son prays to the Father, why the Father speaks from heaven while the Son stands in the Jordan, or why Jesus promises to send another Counselor. A version of this view survives today in Oneness Pentecostal churches.",
      },
      {
        type: "h3",
        text: "Tritheism",
      },
      {
        type: "p",
        text: "Tritheism overcorrects in the other direction, treating the Father, Son, and Spirit as three separate gods who cooperate closely. This keeps the distinctions but loses the oneness that Scripture insists upon. Christians do not picture a committee of deities; they worship one God.",
      },
      {
        type: "h3",
        text: "Arianism",
      },
      {
        type: "p",
        text: "Arianism, named after the Alexandrian priest Arius, holds that the Son is the first and highest creature, exalted but not eternal. Its slogan was that there was a time when the Son did not exist. Nicaea rejected this because a created Son could neither reveal God fully nor save us. Similar ideas appear in modern groups that call Jesus a god but not God. For a fuller treatment of Christ's deity, see [Is Jesus God?](/bible-study/is-jesus-god).",
      },
      {
        type: "h2",
        text: "Analogies and their limits",
      },
      {
        type: "p",
        text: "Teachers often reach for comparisons. Water can be ice, liquid, or steam. An egg has a shell, white, and yolk. A man can be a father, a son, and a husband. Each picture captures something, but each also slips into one of the errors above. Water changing states is modalism, because the same thing takes turns being different forms. The egg suggests God has three parts, none of which is fully God. The man with three roles is again one person wearing different hats.",
      },
      {
        type: "p",
        text: "That does not mean analogies are useless; they can help a child grasp that \"three\" and \"one\" can both be true in different senses. But mature faith learns to say where the picture breaks. In the end, the best guide is not an object from nature but the way the Bible itself speaks: the Father sends, the Son is sent and obeys, the Spirit is poured out and testifies, and all three are worshiped as the one Lord.",
      },
      {
        type: "h2",
        text: "Why the Trinity matters",
      },
      {
        type: "ul",
        items: [
          "It shows that God is love in himself. Before creation, the Father loved the Son in the Spirit, so God did not need the world in order to love.",
          "It makes the gospel possible. The Father sends the Son to save, the Son offers himself, and the Spirit applies that salvation to our hearts. Read [What Is the Gospel?](/protestantism/what-is-the-gospel) for how these fit together.",
          "It shapes prayer. Christians pray to the Father, through the Son, in the power of the Spirit (Romans 8:26).",
          "It guards the identity of Jesus. Without the Trinity, either Jesus is not God or the Father and Son collapse into one person.",
        ],
      },
      {
        type: "p",
        text: "Genesis 1:26 already hints at a richness within God when he says, \"Let's make man in our image.\" Christians have long seen in such texts a foreshadowing of what the New Testament makes plain. The Trinity is not an abstract puzzle added to Christianity. It is the shape of the God who meets us in Jesus.",
      },
      {
        type: "h2",
        text: "A prayer to the triune God",
      },
      {
        type: "p",
        text: "Holy Father, thank you for loving me before I knew you. Lord Jesus, eternal Son, thank you for becoming one of us and giving yourself for me. Holy Spirit, thank you for living in me and teaching me to call God my Father. One God, blessed forever, I worship you with my whole heart. Amen.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "who-is-the-holy-spirit",
    title: "Who Is the Holy Spirit? Person, Deity, and Work",
    description:
      "Who is the Holy Spirit? A Protestant guide to the Spirit's personhood and deity, his work in salvation, Scripture, and the church, and the debate over the gifts.",
    keywords:
      "who is the holy spirit, what does the holy spirit do, is the holy spirit a person, holy spirit gifts, cessationism vs continuationism",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New guide on the person and work of the Holy Spirit across Protestant traditions.",
    readMinutes: 11,
    faq: [
      {
        q: "Is the Holy Spirit a force or a person?",
        a: "Scripture presents the Spirit as a person: he teaches, speaks, testifies, intercedes, can be lied to, and can be grieved (John 14:26; Acts 13:2; Ephesians 4:30). An impersonal force cannot be grieved. Historic Christianity confesses the Spirit as the third person of the Trinity.",
      },
      {
        q: "When does a Christian receive the Holy Spirit?",
        a: "Most Protestants teach that every believer receives the Spirit at conversion, since \"if any man doesn't have the Spirit of Christ, he is not his\" (Romans 8:9). Classical Pentecostals add a distinct experience, called baptism in the Spirit, usually marked by speaking in tongues.",
      },
      {
        q: "Are miraculous gifts like tongues and prophecy for today?",
        a: "Protestants disagree. Pentecostal and charismatic believers say all the gifts continue. Cessationists believe the sign gifts ended with the apostolic age. Many others are open but cautious, welcoming the gifts while testing them carefully by Scripture.",
      },
      {
        q: "What is the fruit of the Spirit?",
        a: "Galatians 5:22–23 lists love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. These qualities are the Spirit's character growing in a believer, and every Christian tradition agrees they matter more than any particular gift.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Holy Spirit",
        url: "https://www.britannica.com/topic/Holy-Spirit",
      },
      {
        label: "Encyclopaedia Britannica — Pentecostalism",
        url: "https://www.britannica.com/topic/Pentecostalism",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Of the three persons of the Trinity, the Holy Spirit is the one Christians often find hardest to describe. We can picture a father, and Jesus walked the roads of Galilee, but the Spirit seems invisible and elusive. Older English Bibles called him the Holy Ghost, which only added to the haze. Some believers think of the Spirit as a feeling during worship; others think of a mysterious power. Scripture gives a much clearer picture. The Holy Spirit is God, a personal presence who gives life, speaks through Scripture, unites believers to Christ, and equips the church. This guide walks through what the Bible says and where Protestant traditions agree and differ.",
      },
      {
        type: "h2",
        text: "The Spirit is a person, not a force",
      },
      {
        type: "p",
        text: "Jesus never speaks of the Spirit as an \"it.\" He calls him \"another Counselor\" who \"will be with you forever\" (John 14:16), and the word another implies someone like Jesus himself. \"The Counselor, the Holy Spirit, whom the Father will send in my name, will teach you all things, and will remind you of all that I said to you\" (John 14:26). Teaching and reminding are personal acts.",
      },
      {
        type: "ul",
        items: [
          "He speaks: \"the Holy Spirit said, 'Separate Barnabas and Saul for me'\" (Acts 13:2).",
          "He testifies about Jesus (John 15:26) and assures believers \"that we are children of God\" (Romans 8:16).",
          "He prays for us \"with groanings which can't be uttered\" when we do not know how to pray (Romans 8:26).",
          "He can be grieved: \"Don't grieve the Holy Spirit of God, in whom you were sealed for the day of redemption\" (Ephesians 4:30).",
          "He makes decisions, distributing gifts \"to each one separately as he desires\" (1 Corinthians 12:11).",
        ],
      },
      {
        type: "h2",
        text: "The Spirit is fully God",
      },
      {
        type: "p",
        text: "The Bible treats the Spirit as divine, not as a lesser being. In Acts 5, Peter tells Ananias that lying to the Holy Spirit is lying \"to God\" (Acts 5:3–4). Paul says believers are \"a temple of God\" because \"God's Spirit lives in you\" (1 Corinthians 3:16). The Spirit shares the single divine name in the baptismal formula of Matthew 28:19. He does what only God does: he gives life, searches the depths of God, and raises the dead.",
      },
      {
        type: "p",
        text: "The early church formally confessed this at the Council of Constantinople in AD 381, after some teachers had argued that the Spirit was a created servant. The council added to the Nicene Creed that the Spirit is \"the Lord, the giver of life, who proceeds from the Father,\" and who \"with the Father and the Son is worshiped and glorified.\" Western churches later added the phrase \"and the Son\" (the filioque), a wording most Protestant churches inherited. For how the Spirit relates to the Father and the Son, see our guide [What Is the Trinity?](/protestantism/what-is-the-trinity).",
      },
      {
        type: "h2",
        text: "What the Holy Spirit does",
      },
      {
        type: "h3",
        text: "In salvation",
      },
      {
        type: "p",
        text: "No one comes to faith without the Spirit's work. Jesus said the Spirit \"will convict the world about sin, about righteousness, and about judgment\" (John 16:8). He told Nicodemus that \"unless one is born of water and spirit, he can't enter into God's Kingdom\" (John 3:5). Paul writes that God \"saved us through the washing of regeneration and renewing by the Holy Spirit\" (Titus 3:5). The Spirit opens blind eyes, unites believers to Christ, and seals them as God's own. This is why the Reformers, while insisting on salvation by grace through faith, also insisted that faith itself is the Spirit's gift.",
      },
      {
        type: "h3",
        text: "In Scripture",
      },
      {
        type: "p",
        text: "Peter explains that biblical prophecy did not originate in human will, \"but holy men of God spoke, being moved by the Holy Spirit\" (2 Peter 1:21). Paul calls every Scripture \"God-breathed\" (2 Timothy 3:16). John Calvin spoke of the \"inner testimony of the Holy Spirit,\" by which the same Spirit who inspired the Bible persuades readers that it is God's Word. Protestants hold that the Spirit does not bypass Scripture with new revelations that compete with it; he illuminates and applies what he has already spoken.",
      },
      {
        type: "h3",
        text: "In the Christian life and the church",
      },
      {
        type: "p",
        text: "The Spirit makes believers holy over time, producing \"love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control\" (Galatians 5:22–23). He empowers witness: \"you will receive power when the Holy Spirit has come upon you\" (Acts 1:8). He binds Christians into one body, for \"in one Spirit we were all baptized into one body\" (1 Corinthians 12:13). And he gives gifts \"for the profit of all\" (1 Corinthians 12:7), such as teaching, serving, encouragement, leadership, mercy, healing, and prophecy. Paul's command to \"be filled with the Spirit\" (Ephesians 5:18) is a call to ongoing dependence, not a one-time achievement.",
      },
      {
        type: "h2",
        text: "Pentecost and the debate over spiritual gifts",
      },
      {
        type: "p",
        text: "On the day of Pentecost, the disciples \"were all filled with the Holy Spirit, and began to speak with other languages, as the Spirit gave them the ability to speak\" (Acts 2:4). All Protestants celebrate Pentecost as the birthday of the church. They differ on how much of that day's experience should be expected now. Three broad positions are held by sincere, Bible-believing Christians.",
      },
      {
        type: "ul",
        items: [
          "Pentecostal: Classical Pentecostalism, which grew rapidly after the Azusa Street revival in Los Angeles beginning in 1906, teaches a baptism in the Spirit subsequent to conversion, ordinarily evidenced by speaking in tongues. See our guide to the [Pentecostal tradition](/protestantism/pentecostal-church-tradition-explained).",
          "Charismatic: From around 1960, believers in Episcopal, Lutheran, Catholic, and other churches began embracing tongues, prophecy, and healing without necessarily adopting Pentecostal theology of a second blessing. Learn more about the [charismatic movement](/protestantism/charismatic-movement-protestant).",
          "Cessationist: Many Reformed, Presbyterian, Baptist, and Lutheran teachers, following theologians such as B. B. Warfield, hold that miraculous sign gifts authenticated the apostles and ended once the New Testament was complete. They often cite 1 Corinthians 13:8, though that verse is read differently by each side.",
          "Open but cautious: A large middle group believes God can still give any gift but resists making tongues a test of spiritual maturity, stressing order and the testing of prophecy by Scripture.",
        ],
      },
      {
        type: "p",
        text: "Both sides bring real strengths. Continuationists remind the church that the Spirit is living and active, not a doctrine on a shelf. Cessationists guard the finality and sufficiency of Scripture against claims of new revelation. Paul's own priority in 1 Corinthians 12–14 is clear: gifts are given to build up others, and love is the greater way.",
      },
      {
        type: "h2",
        text: "Why knowing the Spirit matters",
      },
      {
        type: "p",
        text: "If the Spirit is a person, then Christians relate to him, not just about him. Believers are never alone, because Jesus promised the Counselor would live with them and \"be in you\" (John 14:17). Holiness is not a self-improvement project; it is the Spirit's fruit. Prayer is not a performance, because the Spirit helps our weakness. And unity across denominations is possible, since there is \"one body and one Spirit\" (Ephesians 4:4).",
      },
      {
        type: "h2",
        text: "A prayer for the Spirit's help",
      },
      {
        type: "p",
        text: "Holy Spirit, Lord and giver of life, thank you for opening my eyes to Jesus. Teach me through the Scriptures, produce your fruit in me, and use whatever gifts you give me to serve others. Keep me from grieving you, and fill me again today, so that my life points to Christ. Amen.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "what-is-baptism",
    title: "What Is Baptism? Meaning and Protestant Views",
    description:
      "What is baptism? What it means, believer's vs infant baptism, immersion vs sprinkling, and how Baptist, Reformed, Lutheran, Anglican, and Methodist churches differ.",
    keywords:
      "what is baptism, meaning of baptism, infant baptism vs believers baptism, immersion vs sprinkling, does baptism save you",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New guide comparing Protestant teaching and practice on baptism.",
    readMinutes: 11,
    faq: [
      {
        q: "Do you have to be baptized to be saved?",
        a: "Most Protestants teach that salvation is by grace through faith (Ephesians 2:8–9) and that baptism is commanded but not a work that earns salvation; the thief on the cross was promised paradise without it. Lutherans call baptism a means of grace through which God gives forgiveness, while still teaching that faith receives it.",
      },
      {
        q: "Why do some churches baptize babies?",
        a: "Lutheran, Reformed, Presbyterian, Anglican, and Methodist churches see baptism as a sign of God's covenant promise, which extends to believers' children (Acts 2:39), much as circumcision did in Israel. They also point to whole households being baptized in Acts.",
      },
      {
        q: "Is sprinkling a valid form of baptism?",
        a: "Churches that baptize infants generally accept sprinkling, pouring, or immersion. Baptists and many other evangelicals hold that immersion is the biblical mode because the Greek word means to dip and the act pictures burial and resurrection with Christ.",
      },
      {
        q: "Should I be baptized again if I was baptized as a baby?",
        a: "It depends on your convictions and your church. Baptist churches usually ask believers baptized as infants to be baptized as believers. Churches that practice infant baptism regard a valid Trinitarian baptism as unrepeatable. Talk with a pastor and study Romans 6 and Colossians 2.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Baptism",
        url: "https://www.britannica.com/topic/baptism",
      },
      {
        label: "Westminster Confession of Faith (chapter 28) — Of Baptism",
        url: "https://www.opc.org/wcf.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Few Christian practices are as visible, or as debated, as baptism. One church fills a tank behind the pulpit and lowers a teenager under the water while the congregation cheers. Another gathers around a font as a pastor pours water three times over a sleeping infant's head. A third holds baptisms in a river on a summer afternoon. All of them obey the same command of Jesus, and all of them believe baptism matters. Yet they disagree about who should be baptized, how, and what exactly happens. This guide explains what baptism means in the New Testament, then lays out the main Protestant positions fairly so you can understand your own church and your neighbor's.",
      },
      {
        type: "h2",
        text: "Baptism in plain terms",
      },
      {
        type: "p",
        text: "Baptism is the rite of initiation into the Christian church, using water in the name of the triune God. Jesus commanded it before his ascension: \"Go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit\" (Matthew 28:19). Together with the Lord's Supper, it is one of the two ordinances or sacraments that Protestant churches recognize. The word comes from a Greek verb meaning to dip, plunge, or wash.",
      },
      {
        type: "h2",
        text: "What baptism signifies",
      },
      {
        type: "p",
        text: "Whatever their disagreements, Protestants share a common vocabulary drawn from the apostles. Baptism is connected with union with Christ in his death and resurrection: \"We were buried therefore with him through baptism into death, that just as Christ was raised from the dead through the glory of the Father, so we also might walk in newness of life\" (Romans 6:4). It pictures cleansing from sin, as Ananias told Saul, \"Arise, be baptized, and wash away your sins, calling on the name of the Lord\" (Acts 22:16). It marks entry into the one body, because \"in one Spirit we were all baptized into one body\" (1 Corinthians 12:13). And it is a badge of belonging: \"as many of you as were baptized into Christ have put on Christ\" (Galatians 3:27).",
      },
      {
        type: "p",
        text: "Peter offers a striking line: baptism \"now saves you—not the putting away of the filth of the flesh, but the answer of a good conscience toward God, through the resurrection of Jesus Christ\" (1 Peter 3:21). The water itself has no magic; what matters is the response of faith and the risen Christ to whom baptism points. How to hold those words together with salvation by grace is exactly where the traditions part ways.",
      },
      {
        type: "h2",
        text: "Who should be baptized?",
      },
      {
        type: "h3",
        text: "Believer's baptism",
      },
      {
        type: "p",
        text: "Baptists, most Pentecostals, Churches of Christ, many nondenominational congregations, and Anabaptists such as Mennonites baptize only those who personally profess faith. They note that every clear New Testament example involves people who first heard and believed. On the day of Pentecost, \"those who gladly received his word were baptized\" (Acts 2:41). The Ethiopian official asked, \"What is keeping me from being baptized?\" after hearing the gospel (Acts 8:36). For these churches, baptism is a public testimony of a faith already present, and an infant cannot yet make that confession. The modern movement traces back to Zurich in January 1525, when early Anabaptists performed adult baptisms, and to English Baptists in the early seventeenth century. Learn more in our guide to the [Baptist tradition](/protestantism/baptist-church-tradition-explained).",
      },
      {
        type: "h3",
        text: "Infant baptism",
      },
      {
        type: "p",
        text: "Lutherans, Reformed and Presbyterian churches, Anglicans, and Methodists baptize the infant children of believers as well as adult converts. They argue that God has always included children in his covenant: Israelite boys received circumcision as infants, and Paul links circumcision with baptism in Colossians 2:11–12. Peter's Pentecost sermon said, \"the promise is to you, and to your children\" (Acts 2:39). Acts also records entire households being baptized, as when the Philippian jailer \"was immediately baptized, he and all his household\" (Acts 16:33). These churches also stress that infant baptism displays grace that comes before any human response, and they expect baptized children to profess faith personally as they grow, often in confirmation.",
      },
      {
        type: "h2",
        text: "Immersion, pouring, or sprinkling?",
      },
      {
        type: "p",
        text: "Baptists insist on immersion. The meaning of the Greek word, the imagery of burial in Romans 6 and Colossians 2:12, and narratives in which people go \"down into the water\" (Acts 8:38) or gather where \"there was much water\" (John 3:23) all point, they say, to full submersion. English Particular Baptists made immersion a defining mark in their London Confession of 1644.",
      },
      {
        type: "p",
        text: "Churches that baptize infants usually allow any of the three modes. The Westminster Confession states that dipping is not necessary and that baptism is rightly administered by pouring or sprinkling. They note that the Spirit is described as \"poured out\" and that cleansing in the Old Testament often involved sprinkling. Even the early Christian manual known as the Didache, generally dated to the late first or early second century, permitted pouring water on the head when there was not enough water for immersion. Many Lutheran, Anglican, and Methodist churches today offer immersion on request.",
      },
      {
        type: "h2",
        text: "How the major traditions understand it",
      },
      {
        type: "ul",
        items: [
          "Baptist: an ordinance of obedience and public profession, given only to believers by immersion. It symbolizes but does not cause regeneration.",
          "Reformed and Presbyterian: a sacrament and sign and seal of the covenant of grace. The Spirit truly offers what baptism signifies, but its effect is not tied to the moment of administration, and salvation does not depend on it absolutely. See the [Presbyterian tradition](/protestantism/presbyterian-church-tradition-explained).",
          "Lutheran: a means of grace in which God works forgiveness of sins and new birth through the Word joined to the water. Luther's Small Catechism (1529) says it is not water alone that does this but God's Word with the water and faith that trusts it. See the [Lutheran tradition](/protestantism/lutheran-church-tradition-explained).",
          "Anglican: Article 27 of the Thirty-nine Articles calls baptism a sign of regeneration by which those rightly receiving it are grafted into the church. Anglicans range from those who stress the sacrament's objective grace to evangelicals who emphasize the faith that receives it. See the [Anglican tradition](/protestantism/anglican-episcopal-tradition-explained).",
          "Methodist: following John Wesley, a sacrament of initiation and a means of grace, administered to infants and adults by any mode, with personal faith and growth in holiness expected to follow. See the [Methodist tradition](/protestantism/methodist-wesleyan-tradition-explained).",
        ],
      },
      {
        type: "h2",
        text: "Baptism and salvation by grace",
      },
      {
        type: "p",
        text: "Mainstream Protestantism holds firmly that \"by grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, that no one would boast\" (Ephesians 2:8–9). Baptism is therefore not a work by which a person earns God's favor. Paul even said, \"Christ sent me not to baptize, but to preach the Good News\" (1 Corinthians 1:17), which would be strange if the rite itself were the cause of salvation. Most Protestants see baptism as the normal and commanded first step of a believer's obedience, and refusing it deliberately would be a serious matter.",
      },
      {
        type: "p",
        text: "Lutherans would gently add that baptism is not our work at all but God's. In their view, it is precisely because baptism is God's gift that it gives what it promises, received by faith. Reformed Christians speak of baptism as a seal that strengthens faith. Baptists speak of it as faith's first public act. All agree that it points away from ourselves to Christ. Our article on [the five solas](/protestantism/five-solas-explained) explains why grace and faith are central.",
      },
      {
        type: "h2",
        text: "If you are considering baptism",
      },
      {
        type: "p",
        text: "Talk with a pastor about what your church teaches and why. Read Romans 6, Acts 8, and Colossians 2 slowly. If you trust Christ and have never been baptized, do not delay out of fear or embarrassment; the Ethiopian official's question still stands. And if you were baptized as a child, give thanks for the promise spoken over you and take hold of it personally by faith.",
      },
      {
        type: "h2",
        text: "A prayer about baptism",
      },
      {
        type: "p",
        text: "Lord Jesus, thank you for dying and rising for me. Whether I am preparing to be baptized or remembering a baptism long ago, help me to live as one who belongs to you, dead to sin and alive to God. Let my life match the promise of the water. Amen.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "what-is-heaven",
    title: "What Is Heaven? What the Bible Teaches",
    description:
      "What is heaven like? What the Bible says about heaven: being with Christ after death, the resurrection body, and the promised new heavens and new earth.",
    keywords:
      "what is heaven, what is heaven like, what does the bible say about heaven, new heavens and new earth, intermediate state, will we recognize each other in heaven",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New doctrinal guide to the Christian hope of heaven and the new creation.",
    readMinutes: 10,
    faq: [
      {
        q: "Do Christians go to heaven immediately when they die?",
        a: "Most Protestants believe that at death the believer's soul goes immediately to be with Christ. Paul said he would rather \"be absent from the body and to be at home with the Lord\" (2 Corinthians 5:8). This is a conscious, joyful but temporary state awaiting the resurrection of the body.",
      },
      {
        q: "Will we recognize each other in heaven?",
        a: "Scripture suggests yes. The risen Jesus was recognized by his friends, and Paul comforts grieving believers with the promise of being reunited with those who died in Christ (1 Thessalonians 4:13–18). Our identities are not erased but redeemed.",
      },
      {
        q: "Will heaven be boring?",
        a: "The Bible pictures the final state as a renewed creation where God's servants \"will serve him\" and \"see his face\" (Revelation 22:3–4). It is a life of worship, meaningful work, relationships, and endless discovery of God, not floating on clouds.",
      },
      {
        q: "Who goes to heaven?",
        a: "Protestants teach that eternal life is God's gift received through faith in Jesus Christ, not earned by good works. Those who trust in Christ are forgiven and welcomed into God's presence because of his death and resurrection.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Heaven",
        url: "https://www.britannica.com/topic/heaven",
      },
      {
        label: "Heidelberg Catechism (Q&A 57–58) — resurrection and life everlasting",
        url: "https://www.crcna.org/welcome/beliefs/confessions/heidelberg-catechism",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Ask a group of people what heaven is like and you will hear a mix of images: clouds and harps, pearly gates, departed loved ones watching from above, or simply a vague sense of peace. Many of these pictures owe more to cartoons and greeting cards than to the Bible. Scripture's teaching is both more modest and far more thrilling. It speaks of being with Christ the moment a believer dies, and then of something even greater: the resurrection of the body and a renewed creation where God lives with his people forever. This guide sets out what the Bible says about heaven as a doctrine, so that Christian hope rests on God's promises rather than on guesswork.",
      },
      {
        type: "h2",
        text: "What \"heaven\" means in Scripture",
      },
      {
        type: "p",
        text: "The Bible uses the word heaven in several ways. Sometimes it means the sky, where birds fly and rain falls. Sometimes it refers to the realm of stars. Most importantly, it names the dwelling place of God, the unseen reality where his rule is perfectly obeyed. That is why Jesus taught his disciples to pray that God's will be done \"on earth as it is in heaven.\" Heaven is first of all where God is, and the Christian hope is to be where he is.",
      },
      {
        type: "p",
        text: "Jesus described his Father's house as a place of welcome: \"In my Father's house are many homes. If it weren't so, I would have told you. I am going to prepare a place for you\" (John 14:2). Notice that the heart of the promise is relational. He continues, \"I will come again, and will receive you to myself; that where I am, you may be there also\" (John 14:3). Heaven without Jesus would not be heaven at all.",
      },
      {
        type: "h2",
        text: "Stage one: with Christ at death",
      },
      {
        type: "p",
        text: "Theologians call the period between a person's death and the final resurrection the \"intermediate state.\" The New Testament says that believers who die go immediately into the presence of the Lord. Jesus told the dying thief, \"today you will be with me in Paradise\" (Luke 23:43). Paul, facing possible execution, wrote, \"to me to live is Christ, and to die is gain,\" and he described his desire \"to depart and be with Christ, which is far better\" (Philippians 1:21, 23). Elsewhere he said Christians are willing \"to be absent from the body and to be at home with the Lord\" (2 Corinthians 5:8).",
      },
      {
        type: "p",
        text: "This state is conscious and blessed. Hebrews describes \"the spirits of just men made perfect\" gathered in \"the heavenly Jerusalem\" (Hebrews 12:22–23). The Westminster Confession says the souls of the righteous are received into the highest heavens, where they behold the face of God while waiting for the full redemption of their bodies. Most Protestants hold this view. A minority, including some who speak of \"soul sleep,\" understand death as an unconscious rest until the resurrection; Luther himself sometimes used the language of sleep, though he did not mean the dead were simply gone. Either way, the believer's next conscious moment is with Christ.",
      },
      {
        type: "p",
        text: "Yet this stage is not the end. Being with Christ without a body is wonderful, but Scripture calls it incomplete. The final hope is bigger.",
      },
      {
        type: "h2",
        text: "Stage two: the resurrection of the body",
      },
      {
        type: "p",
        text: "Christianity does not teach that souls escape their bodies forever. The Apostles' Creed confesses belief in \"the resurrection of the body.\" Jesus's own resurrection is the model. He invited his disciples, \"See my hands and my feet, that it is truly me. Touch me and see, for a spirit doesn't have flesh and bones, as you see that I have\" (Luke 24:39). Paul calls the risen Christ \"the first fruits of those who are asleep\" (1 Corinthians 15:20), meaning his resurrection is the first portion of a harvest to come.",
      },
      {
        type: "p",
        text: "What will that body be like? Paul answers with contrasts: \"The body is sown perishable; it is raised imperishable. It is sown in dishonor; it is raised in glory. It is sown in weakness; it is raised in power. It is sown a natural body; it is raised a spiritual body\" (1 Corinthians 15:42–44). \"Spiritual\" here does not mean ghostly; it means fully animated by God's Spirit. Christ \"will change the body of our humiliation to be conformed to the body of his glory\" (Philippians 3:21). The same person will rise, healed and transformed, with no more sickness, aging, or decay. As John admits, \"It is not yet revealed what we will be; but we know that when he is revealed, we will be like him; for we will see him just as he is\" (1 John 3:2).",
      },
      {
        type: "h2",
        text: "Stage three: new heavens and a new earth",
      },
      {
        type: "p",
        text: "The Bible's last chapters do not show believers leaving earth for a distant spiritual realm. They show heaven coming down. Isaiah heard God promise, \"behold, I create new heavens and a new earth\" (Isaiah 65:17), and Peter wrote that \"we look for new heavens and a new earth, in which righteousness dwells\" (2 Peter 3:13). Paul says creation itself \"will be delivered from the bondage of decay into the liberty of the glory of the children of God\" (Romans 8:21).",
      },
      {
        type: "p",
        text: "John's vision in [Revelation 21](/bible/revelation/21) gathers these threads: \"I saw a new heaven and a new earth\" (Revelation 21:1), and a voice announced, \"Behold, God's dwelling is with people, and he will dwell with them\" (21:3). Then comes the promise that has comforted countless mourners: \"He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more\" (21:4). The story that began in a garden ends in a garden city, with the curse lifted and God present without any barrier.",
      },
      {
        type: "h2",
        text: "What is heaven like?",
      },
      {
        type: "ul",
        items: [
          "God is seen. \"They will see his face\" (Revelation 22:4). Christians have long called this the beatific vision, the deepest joy of the redeemed.",
          "Evil is gone. \"There will be no curse any more\" (Revelation 22:3). No sin, injustice, or death will spoil the new creation.",
          "Life is active. \"His servants will serve him\" and \"reign forever and ever\" (Revelation 22:3, 5). Rest is not idleness but work without frustration.",
          "God's people are diverse. John saw \"a great multitude... out of every nation and of all tribes, peoples, and languages\" (Revelation 7:9).",
          "It surpasses imagination. Things \"which an eye didn't see, and an ear didn't hear\" are what \"God has prepared for those who love him\" (1 Corinthians 2:9).",
        ],
      },
      {
        type: "p",
        text: "Some questions Scripture leaves open, such as exactly what our daily activities will be or how time will work. Wise teachers avoid filling these gaps with speculation or with stories of near-death visits, which cannot carry the weight of God's Word.",
      },
      {
        type: "h2",
        text: "How heaven shapes life now",
      },
      {
        type: "p",
        text: "Paul reminds believers that \"our citizenship is in heaven, from where we also wait for a Savior, the Lord Jesus Christ\" (Philippians 3:20). That hope does not make Christians careless about this world; it does the opposite. If God will renew creation and raise the body, then caring for people, bodies, and the earth matters now. The Heidelberg Catechism draws comfort from this, teaching that believers already taste the beginning of eternal joy in their hearts. Grief is real, but Christians do not \"grieve like the rest, who have no hope\" (1 Thessalonians 4:13). Heaven is not earned by good deeds; it is received as a gift through faith in Jesus. Read [What Is the Gospel?](/protestantism/what-is-the-gospel) to see how that gift is offered, and our guide to the [rapture and end times](/protestantism/rapture-and-end-times) for how Christ's return fits the story.",
      },
      {
        type: "h2",
        text: "A prayer of hope",
      },
      {
        type: "p",
        text: "Lord Jesus, thank you for going ahead to prepare a place for me. When I grieve, remind me that death is not the end. When I am weary, lift my eyes to the day you make all things new. Until then, help me live as a citizen of your kingdom, and keep me close to you, now and forever. Amen.",
      },
    ],
  },
  {
    pillar: "protestantism",
    slug: "rapture-and-end-times",
    title: "The Rapture and End Times: Protestant Views",
    description:
      "What is the rapture? Pre-, mid-, and post-tribulation views, the three millennial positions, dispensationalism, and what all orthodox Protestants agree on.",
    keywords:
      "rapture and end times, what is the rapture, pre tribulation rapture, premillennialism vs amillennialism, dispensationalism explained, second coming of christ",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "New guide comparing Protestant views of the rapture, the millennium, and Christ's return.",
    readMinutes: 11,
    faq: [
      {
        q: "Is the word \"rapture\" in the Bible?",
        a: "Not in English. It comes from the Latin rapiemur, used in the Vulgate for \"we will be caught up\" in 1 Thessalonians 4:17. All Christians believe believers will be caught up to meet the Lord; they disagree about when this happens and whether it is separate from the second coming.",
      },
      {
        q: "What is the pre-tribulation rapture?",
        a: "It is the view, popular among dispensational evangelicals, that Christ will remove believers from the earth before a seven-year tribulation, then return visibly with them afterward. Others place the rapture in the middle or at the end of the tribulation.",
      },
      {
        q: "Can we know when Jesus will return?",
        a: "No. Jesus said, \"no one knows of that day and hour, not even the angels of heaven, but my Father only\" (Matthew 24:36). Every attempt to set a date has failed, and Scripture calls believers to readiness rather than calculation.",
      },
      {
        q: "Is belief in the rapture required to be a Christian?",
        a: "Belief in Christ's personal return, the resurrection, and final judgment is part of historic Christian faith. Specific views about the timing of the rapture or the nature of the millennium are secondary matters on which faithful Protestants differ.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Dispensationalism",
        url: "https://www.britannica.com/topic/dispensationalism",
      },
      {
        label: "Westminster Confession of Faith (chapters 32–33) — the resurrection and last judgment",
        url: "https://www.opc.org/wcf.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Few topics generate more books, sermon series, and late-night debates than the end times. Novels and films have made the rapture a household word, and every war in the Middle East seems to bring a new wave of charts and predictions. At the same time, many churchgoers feel confused. Is the rapture the same as the second coming? What is the tribulation? Why does one pastor talk about a thousand-year reign while another says we are in the millennium now? This guide lays out the main Protestant positions as fairly as possible, explains the vocabulary, and then highlights the far larger ground that all orthodox Christians share.",
      },
      {
        type: "h2",
        text: "What every orthodox Protestant agrees on",
      },
      {
        type: "p",
        text: "Before looking at disagreements, it helps to see the common foundation. The Apostles' Creed confesses that Christ \"will come to judge the living and the dead,\" and every major Protestant confession affirms it. When Jesus ascended, angels told the disciples, \"This Jesus, who was received up from you into the sky, will come back in the same way as you saw him going into the sky\" (Acts 1:11). His return will be personal, bodily, and visible.",
      },
      {
        type: "ul",
        items: [
          "Christ will return in glory: they \"will see the Son of Man coming on the clouds of the sky with power and great glory\" (Matthew 24:30).",
          "The dead will be raised: \"all who are in the tombs will hear his voice, and will come out\" (John 5:28–29).",
          "There will be a final judgment: \"we must all be revealed before the judgment seat of Christ\" (2 Corinthians 5:10), and God \"has appointed a day in which he will judge the world in righteousness\" (Acts 17:31).",
          "God will make all things new, bringing a new heavens and new earth where his people live with him forever. See [What Is Heaven?](/protestantism/what-is-heaven).",
          "No one knows the date, and believers are called to be ready, faithful, and hopeful.",
        ],
      },
      {
        type: "h2",
        text: "What is the rapture?",
      },
      {
        type: "p",
        text: "The key passage is [1 Thessalonians 4](/bible/1-thessalonians/4): \"For the Lord himself will descend from heaven with a shout, with the voice of the archangel and with God's trumpet. The dead in Christ will rise first, then we who are alive, who are left, will be caught up together with them in the clouds, to meet the Lord in the air. So we will be with the Lord forever\" (1 Thessalonians 4:16–17). Paul adds in 1 Corinthians 15:52 that this will happen \"in a moment, in the twinkling of an eye, at the last trumpet.\"",
      },
      {
        type: "p",
        text: "The English word rapture comes from the Latin rapiemur, \"we will be caught up.\" Every Bible-believing Christian affirms that living believers will be caught up to meet Christ. The debate is about timing: is this a separate event before Christ's visible return, or is it part of that single return? That question is bound up with how one understands the \"tribulation,\" a period of intense distress Jesus described as \"great suffering, such as has not been from the beginning of the world until now\" (Matthew 24:21).",
      },
      {
        type: "h2",
        text: "Pre-, mid-, and post-tribulation views",
      },
      {
        type: "ul",
        items: [
          "Pre-tribulation: Christ removes the church before a seven-year tribulation, often linked to the \"one week\" of Daniel 9:27. Supporters point to promises such as \"God didn't appoint us to wrath\" (1 Thessalonians 5:9) and \"I also will keep you from the hour of testing\" (Revelation 3:10). They see the rapture as a coming for his saints and the second coming as a coming with them.",
          "Mid-tribulation: believers are caught up halfway through the seven years, before the most severe judgments. Some link this to the \"middle of the week\" in Daniel 9:27 or to the last trumpet. This view has fewer advocates today.",
          "Pre-wrath: a related view places the rapture later in the tribulation but before the outpouring of God's final wrath.",
          "Post-tribulation: the church passes through the tribulation, and the catching up happens at Christ's single, visible return. Believers rise to meet him in the air and accompany him back to earth, the way citizens went out to welcome an arriving king. Supporters note that Matthew 24:31 places the gathering of the elect after the tribulation and that 2 Thessalonians 2:3 says the rebellion comes first.",
        ],
      },
      {
        type: "p",
        text: "Many amillennial and postmillennial Christians do not use the rapture category at all in the popular sense, seeing 1 Thessalonians 4 as describing the general resurrection at the one second coming.",
      },
      {
        type: "h2",
        text: "Three views of the millennium",
      },
      {
        type: "p",
        text: "[Revelation 20](/bible/revelation/20) describes saints who \"lived and reigned with Christ for a thousand years\" (Revelation 20:4). How to read that passage divides Protestants into three main camps.",
      },
      {
        type: "h3",
        text: "Premillennialism",
      },
      {
        type: "p",
        text: "Christ returns before (pre-) the millennium and reigns on earth for a literal or extended period before the final judgment. Historic premillennialism, represented by some church fathers and by twentieth-century scholars such as George Eldon Ladd, generally places the rapture at the end of the tribulation. Dispensational premillennialism usually holds a pre-tribulation rapture.",
      },
      {
        type: "h3",
        text: "Amillennialism",
      },
      {
        type: "p",
        text: "The thousand years is symbolic of the present age between Christ's first and second comings, during which Christ reigns from heaven and the souls of departed believers reign with him. Shaped by Augustine's City of God, this view has been common among Lutheran, Reformed, and Anglican churches. The Augsburg Confession (1530), Article 17, rejects the idea of an earthly kingdom of the saints before the resurrection of the dead.",
      },
      {
        type: "h3",
        text: "Postmillennialism",
      },
      {
        type: "p",
        text: "Christ returns after (post-) a long era in which the gospel spreads and the world is widely transformed by Christian faith. Many Puritans held this hopeful outlook, as did Jonathan Edwards and numerous nineteenth-century American evangelicals who linked it to missions and social reform. It declined after the world wars but still has advocates in some Reformed circles.",
      },
      {
        type: "h2",
        text: "Dispensationalism explained",
      },
      {
        type: "p",
        text: "Dispensationalism is a system of interpretation developed by John Nelson Darby, a leader among the Plymouth Brethren, in the 1830s. It divides history into distinct eras, or dispensations, and keeps a strong distinction between God's purposes for Israel and for the church. It spread in America through Bible conferences and especially the Scofield Reference Bible of 1909. Later, Hal Lindsey's The Late Great Planet Earth (1970) and the Left Behind novels beginning in 1995 brought pre-tribulation teaching to a mass audience. Today it is widespread among Baptist, Bible church, and many Pentecostal congregations, though some evangelicals hold modified \"progressive dispensational\" positions. Covenant theology, held by Reformed and Presbyterian churches, sees more continuity between Israel and the church. Our article on [Calvinism vs Arminianism](/protestantism/calvinism-vs-arminianism) touches on related Reformed distinctives.",
      },
      {
        type: "h2",
        text: "A warning against date-setting",
      },
      {
        type: "p",
        text: "Jesus could not have been clearer: \"no one knows of that day and hour, not even the angels of heaven, but my Father only\" (Matthew 24:36). Before ascending he told the apostles, \"It isn't for you to know times or seasons which the Father has set within his own authority\" (Acts 1:7). History is littered with failed predictions. William Miller's followers expected Christ in 1843 and then on October 22, 1844, a day remembered as the Great Disappointment. Radio broadcaster Harold Camping announced May 21, 2011, and was wrong again. Such predictions damage faith, mislead the vulnerable, and give unbelievers reason to mock.",
      },
      {
        type: "p",
        text: "Scripture's emphasis is readiness, not speculation: \"be ready, for in an hour that you don't expect, the Son of Man will come\" (Matthew 24:44). The delay is itself an act of mercy, for the Lord \"is patient with us, not wishing that anyone should perish, but that all should come to repentance\" (2 Peter 3:9).",
      },
      {
        type: "h2",
        text: "Living in hope",
      },
      {
        type: "p",
        text: "Paul ended his teaching on the catching up of believers not with a timeline but with pastoral care: \"comfort one another with these words\" (1 Thessalonians 4:18). Christians of every eschatological view can share that comfort, along with the church's oldest prayer, the cry at the close of the Bible: \"Yes, come, Lord Jesus\" (Revelation 22:20). Hold your convictions humbly, love those who read the details differently, and keep your eyes on \"the blessed hope and appearing of the glory of our great God and Savior, Jesus Christ\" (Titus 2:13).",
      },
      {
        type: "h2",
        text: "A prayer for the Lord's return",
      },
      {
        type: "p",
        text: "Lord Jesus, I believe you are coming again. Keep me awake and faithful, not anxious about dates or headlines, but busy with the work you have given me. Comfort those who grieve with the hope of the resurrection, and make me ready to meet you with joy. Come, Lord Jesus. Amen.",
      },
    ],
  },
];
