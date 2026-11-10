import type { ContentBlock } from "../../articleTypes";

/**
 * Extra sections appended to denomination family guides—unique per slug (no shared footer).
 */
export const DENOMINATION_FAMILY_DEPTH: Record<string, ContentBlock[]> = {
  "lutheran-church-tradition-explained": [
    { type: "h2", text: "Book of Concord in the pew" },
    {
      type: "p",
      text: "Confirmands still memorize Small Catechism questions on creed, Lord's Prayer, and sacraments. Formula of Concord settled sixteenth-century disputes on Christ's presence and human choice after justification. Visiting pastors may preach on Romans while quoting Luther's Galatians commentary—confessional Lutherans expect sermons to align with subscribed documents, not merely rhyme with them.",
    },
    { type: "h2", text: "Law and gospel rhythm" },
    {
      type: "p",
      text: "Lutheran preaching alternates accusation (law) and promise (gospel) so congregations hear Christ for sinners, not generic moralism. ELCA parishes may emphasize social witness; LCMS teachers stress scriptural inerrancy in pastoral formation. Both retain weekly Eucharist in many congregations—a Protestant pattern Rome once found surprising.",
    },
    {
      type: "p",
      text: "Compare justification language in [core Protestant doctrines](/protestantism/core-protestant-doctrines) and hymnody with [Methodist Wesleyan](/protestantism/methodist-wesleyan-tradition-explained) grace teachings.",
    },
  ],
  "reformed-calvinist-tradition-explained": [
    { type: "h2", text: "TULIP without caricature" },
    {
      type: "p",
      text: "Canons of Dort framed divine election to comfort persecuted churches, not to breed arrogance. Pastors in the Dutch Reformed tradition still preach Heidelberg's first question: misery, deliverance, gratitude shape the Christian life. American Calvinists debate supralapsarian order at conferences, then serve communion side by side.",
    },
    { type: "h2", text: "Common grace and cultural labor" },
    {
      type: "p",
      text: "Abraham Kuyper's \"every square inch\" motto sent Reformed Christians into universities, labor unions, and art studios. Regulative principle churches sing only Psalms in some parishes; urban Reformed plants adopt hymns and projectors yet keep expository sermons. Korean presbyteries multiply while European state churches shrink—same confessions, different demographics.",
    },
  ],
  "presbyterian-church-tradition-explained": [
    { type: "h2", text: "How a complaint travels" },
    {
      type: "p",
      text: "A member appeals a session decision to presbytery; presbytery may investigate doctrine or discipline. General Assembly committees study sexuality, war, and property disputes—connectionalism means dollars and clergy flow between small towns and seminaries. PCA churches plant quickly in Sun Belt suburbs; PC(USA) congregations debate property after realignments.",
    },
    { type: "h2", text: "Formation and mission" },
    {
      type: "p",
      text: "Westminster Shorter Catechism once trained American literacy alongside doctrine. Today Presbyterian Disaster Assistance and global partner churches carry relief to Haiti, Malawi, and migrant camps. Visitors should ask how elders guard gospel clarity when political petitions reach the session.",
    },
  ],
  "baptist-church-tradition-explained": [
    { type: "h2", text: "Soul competency and democracy" },
    {
      type: "p",
      text: "Roger Williams' Rhode Island experiment tied religious freedom to believer's baptism. Southern Baptist Convention votes by messengers—churches fund seminaries and mission boards through cooperative programs. Independent Baptist storefronts may reject those boards entirely yet preach the same Romans 3 text.",
    },
    { type: "h2", text: "Baptism and the table" },
    {
      type: "p",
      text: "Most Baptists practice believer's immersion as ordinance, not sacramental regeneration. Closed communion protects regenerate membership; open communion welcomes all confessing Christ—ask before you approach the elements. Reformed Baptists (1689 Confession) add Calvinist doctrine without infant baptism.",
    },
    {
      type: "p",
      text: "Triangulate with [Anabaptist](/protestantism/anabaptist-mennonite-tradition-explained) peace ethics and [Restorationist](/protestantism/restorationist-churches-of-christ) patternism debates.",
    },
  ],
  "anabaptist-mennonite-tradition-explained": [
    { type: "h2", text: "Reading the Sermon on the Mount politically" },
    {
      type: "p",
      text: "Anabaptist ethics treat enemy love as ecclesial policy—conscientious objection is not mere private feeling. Switzerland drowned Felix Manz for rebaptism; modern Mennonite Central Committee documents water projects in drylands with the same gospel memory. Urban assimilated Mennonites publish peace theology while Old Order neighbors farm without electricity.",
    },
    { type: "h2", text: "Baptism as church vow" },
    {
      type: "p",
      text: "Believer's baptism follows instruction and mutual discernment; the congregation covenants to disciple the newly baptized. Visitors should respect that membership means accountability—bonnets and suspenders optional, Christ-likeness not optional.",
    },
  ],
  "anglican-episcopal-tradition-explained": [
    { type: "h2", text: "Lex orandi, lex credendi" },
    {
      type: "p",
      text: "What Anglicans pray weekly shapes what they believe. Rite I retains thees; Rite II modernizes while keeping Cranmer's cadence. Nigeria's Anglican provinces outsize England numerically; Sydney evangelicals preach in robes while affirming Protestant inerrancy.",
    },
    { type: "h2", text: "Sacramental range" },
    {
      type: "p",
      text: "Low church Evangelical Catholics affirm real spiritual presence; Anglo-Catholics incense the altar. Both read the same lectionary psalms. When visiting TEC or ACNA parishes, read the local statement on marriage and Scripture before assuming global communion uniformity.",
    },
  ],
  "methodist-wesleyan-tradition-explained": [
    { type: "h2", text: "Wesley's quadrilateral in practice" },
    {
      type: "p",
      text: "Scripture norms Methodist ethics, but tradition, reason, and experience interpret it pastorally. United Methodist Book of Discipline weighs conference votes; Global Methodists formed when sexuality disputes broke historic connectionalism. African bishops may outnumber American members within decades.",
    },
    { type: "h2", text: "Means of grace" },
    {
      type: "ul",
      items: [
        "Works of piety — prayer, fasting, communion, Scripture.",
        "Works of mercy — visiting prisoners, feeding poor, abolitionist legacy.",
        "Societies and class meetings — small-group accountability.",
        "Sanctifying grace — love of God and neighbor deepening after justification.",
      ],
    },
  ],
  "congregational-church-tradition-explained": [
    { type: "h2", text: "Mayflower to voting pews" },
    {
      type: "p",
      text: "New England congregationalists covenanted towns around meetinghouses; each church called its pastor without bishop. Pilgrims and Puritans disagreed on church purity yet shared congregational ballots. Andover Seminary trained missionaries who exported voluntary societies alongside the gospel.",
    },
    { type: "h2", text: "United Church of Christ today" },
    {
      type: "p",
      text: "UCC merges Congregational, Evangelical, and Reformed legacies—local autonomy with national advocacy. National settings pass resolutions; congregations still choose their preacher. Compare [Presbyterian connectionalism](/protestantism/presbyterian-church-tradition-explained) for contrast.",
    },
  ],
  "moravian-church-unitas-fratrum": [
    { type: "h2", text: "Daily Texts and heart piety" },
    {
      type: "p",
      text: "Moravians still print daily watchwords pairing Old and New Testament verses—Pietist DNA in pocket form. Easter sunrise bands in Winston-Salem wake neighborhoods with brass before sunrise service. Christ's wounds language sounds sentimental until you read martyr stories from Herrnhut.",
    },
    { type: "h2", text: "Unity without empire" },
    {
      type: "p",
      text: "Moravians negotiated with planters to evangelize enslaved Caribbeans—a compromised history they now study honestly. Love feast cups pass without transubstantiation claims; communion remains distinct and reverent.",
    },
  ],
  "quaker-friends-church-tradition": [
    { type: "h2", text: "Testimonies as public theology" },
    {
      type: "p",
      text: "SPICES—Simplicity, Peace, Integrity, Community, Equality, Stewardship—frame decisions in many yearly meetings. Civil rights lawyer Bayard Rustin brought Quaker nonviolence into national politics. Evangelical Friends publish Scripture while liberal unprogrammed meetings may resist creeds entirely.",
    },
    { type: "h2", text: "Clearness committees" },
    {
      type: "p",
      text: "Friends surround members discerning marriage, career, or church membership with listening prayer instead of interrogation. Business meetings seek unity; recorded ministers speak when the gathered sense Christ's leading.",
    },
  ],
  "restorationist-churches-of-christ": [
    { type: "h2", text: "Hermeneutic of silence" },
    {
      type: "p",
      text: "Restorationists ask whether the New Testament authorizes organ, kitchen fellowship, or missionary societies. Reasonable Christians disagree on silence: some call it prohibition, others liberty. Graduate School of Harding University still trains biographies of Alexander Campbell for preachers.",
    },
    { type: "h2", text: "Invitation and baptism same hour" },
    {
      type: "p",
      text: "Altar appeals end with immediate trip to baptistry for immersion \"for remission of sins\" in many congregations—language outsiders find unfamiliar yet hear as Acts 2:38 preaching. Weekly communion by tray underlines weekly gospel proclamation.",
    },
  ],
  "seventh-day-adventist-tradition": [
    { type: "h2", text: "Sanctuary doctrine after 1844" },
    {
      type: "p",
      text: "Adventists teach Miller misread Daniel 8:14 horizon: Christ entered a heavenly sanctuary cleansing phase—not earthly return on October 22, 1844. Investigative judgment language describes a pre-Advent heavenly review affirming who abides in Christ. Critics call it peculiar; Adventists hear Daniel, Hebrews, and Revelation woven together. Read slowly with [how to study a Bible passage](/bible-study/how-to-study-a-bible-passage) before debating headlines.",
    },
    { type: "h2", text: "Ellen G. White and the Spirit of prophecy" },
    {
      type: "p",
      text: "White's visions shaped Sabbath schools, hospital menus, and education policy. Official teaching calls her writings a lesser light to Scripture, not a new canon. Debates continue over how to quote her on dress, diet, and last-day events—local churches vary in frequency of citation from pulpit.",
    },
    { type: "h2", text: "Three angels' messages" },
    {
      type: "ul",
      items: [
        "First angel — fear God, honor Creator (Revelation 14:6–7), tied to Sabbath memorial.",
        "Second angel — fall of Babylon, warning against oppressive religious systems.",
        "Third angel — warn against beast worship; perseverance of saints through final crisis.",
      ],
    },
  ],
  "pietist-tradition-evangelical-protestantism": [
    { type: "h2", text: "Collegia pietatis still everywhere" },
    {
      type: "p",
      text: "Spener wanted lay people to read Scripture aloud in homes—not only hear sermons. Wesley's bands, Confessing Church circles under Hitler, and suburban women's Bible studies carry the same impulse. Pietism mistrusted dry orthodoxy yet rarely left Protestant confessions entirely.",
    },
    { type: "h2", text: "Narrow bridge to fundamentalism" },
    {
      type: "p",
      text: "Halle missionaries opposed moral laxity; later Fundamentalist-Modernist fights borrowed Pietist biblicism without Pietist warmth. Modern evangelicals should discern which Pietist roots nurture mission and which collapse into anti-intellectualism.",
    },
  ],
  "pentecostal-church-tradition-explained": [
    { type: "h2", text: "Spirit baptism and mission" },
    {
      type: "p",
      text: "Classical Pentecostals teach tongues as initial evidence of Spirit baptism empowering witness—Assemblies of God retain the phrase in doctrine while allowing pastoral flexibility. Healing lines and altar calls follow detailed teaching on substitutionary atonement in healthier congregations.",
    },
    { type: "h2", text: "Global south dominance" },
    {
      type: "p",
      text: "Brazilian Assemblies, Nigerian Redeemed, and Filipino Jesus Is Lord congregations dwarf historic U.S. headquarters membership rolls. Immigration reshapes American Pentecostal worship—Spanish, Korean, and Haitian Creole services multiply in one building.",
    },
  ],
  "holiness-movement-nazarene-wesleyan": [
    { type: "h2", text: "Second blessing vocabulary" },
    {
      type: "p",
      text: "Phoebe Palmer invited seekers to lay consecration on the altar and claim holiness by faith—a formula Wesley might not recognize yet spawned revival. Nazarene Articles of Faith keep entire sanctification articles while affirming justification by grace through faith.",
    },
    { type: "h2", text: "Education and world mission" },
    {
      type: "p",
      text: "Nazarene universities on six continents train nurses and pastors together—Wesleyan holiness applied to service. Wesleyan Church plants in Philippines and Appalachia share holiness camps with abolitionist memory.",
    },
  ],
  "charismatic-movement-protestant": [
    { type: "h2", text: "Staying in your label" },
    {
      type: "p",
      text: "1970s Lutherans, Episcopalians, and Baptists received tongues without changing denominational bylaws—Vineyard and charismatic renewal conferences supplied theology they lacked locally. Today some Anglican charismatics raise hands during Evensong; Lutheran charismatics keep lectionary preaching.",
    },
    { type: "h2", text: "Discernment amid experience" },
    {
      type: "p",
      text: "Paul's order in 1 Corinthians 14 becomes operating manual: prophecy judged, tongues interpreted, love exceeds gifts. Charismatics who skip exegesis breed novelty; charismatics who flee experience breed dryness.",
    },
  ],
  "neo-pentecostal-tradition-explained": [
    { type: "h2", text: "Cell churches and apostolic networks" },
    {
      type: "p",
      text: "Neo-Pentecostalism multiplies through house cells, apostle-style oversight, and rapid church planting—Brazil's Igreja Universal and Africa's megachurches televise healing while negotiating politics. Titles like apostle and prophet function as leadership roles, not creedal additions.",
    },
    { type: "h2", text: "Prosperity pressure" },
    {
      type: "p",
      text: "Seed-faith theology and architectural spectacle attract seekers; sober teachers recall Pentecost began in mission, not material guarantee. Compare classical [Pentecostal](/protestantism/pentecostal-church-tradition-explained) confessions for doctrinal guardrails.",
    },
  ],
  "historically-black-protestant-tradition": [
    { type: "h2", text: "Freedom church institutions" },
    {
      type: "p",
      text: "Richard Allen's Mother Bethel AME and Charles Mason's COGIC arose because White Protestant doors closed. Black Baptist conventions self-fund seminaries, pension boards, and voter education. Worship tolerates long prayers, shouted praise, and lament in the same service.",
    },
    { type: "h2", text: "Social gospel and scripture" },
    {
      type: "p",
      text: "Exodus liberation language trains civil rights preaching; Jeremiah's justice complaints appear beside Pauline grace sermons. Pew's \"Historically Black Protestant\" label bundles cultural solidarity with doctrinal diversity—visit the local church statement.",
    },
  ],
  "independent-nondenominational-churches": [
    { type: "h2", text: "Governance behind the sign" },
    {
      type: "p",
      text: "Many nondenominational megachurches operate elder boards copied from Baptist polity while trademarks hide affiliation. Multi-site video preaching centralizes theology; satellites inherit whatever senior pastor teaches on baptism or Spirit gifts.",
    },
    { type: "h2", text: "Hidden creeds" },
    {
      type: "p",
      text: "Absence of denominational name does not mean absence of doctrine—statements of faith live on websites, often Calvinist, charismatic, or seeker-targeted. Use [main Protestant denominations hub](/protestantism/main-protestant-denominations-explained) to name what a church actually teaches.",
    },
  ],
};

// Seventh-day Adventist expansion (part 2 — kept separate to avoid one giant paragraph block)
DENOMINATION_FAMILY_DEPTH["seventh-day-adventist-tradition"].push(
  { type: "h2", text: "Sabbath from creation to eternal rest" },
  {
    type: "p",
    text: "Adventists trace seventh-day rest to creation Sabbath in Genesis, not merely Jewish ceremonial law. Friday sundown to Saturday sundown worship frames family, nature walks, and community potlucks. They resist Sunday-only Lord's Day arguments as post-apostolic custom—not divine change of the commandment.",
  },
  { type: "h2", text: "Conditional immortality and resurrection hope" },
  {
    type: "p",
    text: "Soul sleep teaching denies conscious torment of the lost between death and resurrection—hellfire debates with wider evangelicalism continue. Funeral sermons emphasize waking to Christ at last trump, tying Advent hope to 1 Thessalonians 4.",
  },
  { type: "h2", text: "Health message and Loma Linda" },
  {
    type: "ul",
    items: [
      "Wholistic stewardship — body as temple informs diet, exercise, rest.",
      "Early Battle Creek sanitarium experiments influenced Kellogg brothers.",
      "Loma Linda University Medical Center anchors Blue Zone longevity research.",
      "Many members practice vegetarianism; few congregations mandate it for membership.",
    ],
  },
  { type: "h2", text: "Sabbath School and global publishing" },
  {
    type: "p",
    text: "Quarterly lesson study unites Accra, Manila, and Texas classrooms before main service. Adventist Review, Hope Channel, and missionary colleges scale faster than some older Protestant boards—youth Pathfinder clubs blend camping with creation care.",
  },
  {
    type: "p",
    text: "Place this family on the map via [main Protestant denominations](/protestantism/main-protestant-denominations-explained); contrast baptism and Sabbath with [Baptist](/protestantism/baptist-church-tradition-explained) and [Lutheran](/protestantism/lutheran-church-tradition-explained) neighbors.",
  }
);
