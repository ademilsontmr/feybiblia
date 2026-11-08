import { jsPDF } from "jspdf";

interface GuideData {
  userName: string;
  score: number;
  levelTitle: string;
}

export const generateProtestantGuidePDF = ({ userName, score, levelTitle }: GuideData) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  const firstName = userName.split(" ")[0];

  const centerText = (text: string, y: number, size: number = 12) => {
    doc.setFontSize(size);
    const textWidth = doc.getTextWidth(text);
    doc.text(text, (pageWidth - textWidth) / 2, y);
  };

  const addParagraph = (text: string, startY: number, fontSize: number = 11): number => {
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(text, contentWidth);
    doc.text(lines, margin, startY);
    return startY + lines.length * (fontSize * 0.4);
  };

  const addTitle = (text: string, y: number) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(12, 75, 148);
    centerText(text, y, 16);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
  };

  const addSubtitle = (text: string, y: number) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(212, 160, 23);
    doc.text(text, margin, y);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
    return y + 8;
  };

  const addPageNumber = (pageNum: number) => {
    doc.setFontSize(10);
    doc.setTextColor(128, 128, 128);
    centerText(`- ${pageNum} -`, pageHeight - 25, 10);
    doc.setTextColor(0, 0, 0);
  };

  const addFooter = () => {
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    centerText("Protestant Growth Guide | Faith&Bible", pageHeight - 15, 8);
    doc.setFontSize(9);
    doc.setTextColor(12, 75, 148);
    centerText("faithandbible.com", pageHeight - 8, 9);
    doc.setTextColor(0, 0, 0);
  };

  // Page 1 — cover
  doc.setFillColor(12, 75, 148);
  doc.rect(0, 0, pageWidth, 80, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  centerText("PROTESTANT", 35, 28);
  centerText("GROWTH GUIDE", 50, 24);
  doc.setFont("helvetica", "normal");
  centerText("Scripture, Prayer, and Discipleship", 65, 12);

  doc.setTextColor(0, 0, 0);

  doc.setDrawColor(212, 160, 23);
  doc.setLineWidth(3);
  doc.line(pageWidth / 2, 100, pageWidth / 2, 140);
  doc.line(pageWidth / 2 - 15, 115, pageWidth / 2 + 15, 115);

  doc.setFontSize(14);
  centerText("Prepared especially for", 160, 14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(12, 75, 148);
  centerText(userName, 175, 20);

  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  centerText(`Quiz score: ${score}%`, 195, 12);
  centerText(`Level: ${levelTitle}`, 205, 12);

  doc.setFontSize(10);
  doc.setTextColor(128, 128, 128);
  centerText('"Seek first the kingdom of God"', 230, 11);
  centerText("— Matthew 6:33 (ESV)", 240, 10);

  addFooter();
  addPageNumber(1);

  // Page 2 — introduction
  doc.addPage();
  addTitle("Introduction: Called to Holiness", 30);

  let y = 50;
  y = addParagraph(`Dear ${firstName},`, y);
  y += 8;

  y = addParagraph(
    "This guide is a companion for your walk with Christ. Protestant Christians hold that Scripture is the supreme authority for faith and life, that we are saved by grace alone through faith alone in Christ alone, and that the Holy Spirit forms us into disciples who love God and neighbor.",
    y
  );
  y += 10;

  y = addParagraph(
    "Inside you will find core prayers, an overview of baptism and the Lord's Supper as ordinances, habits of Bible reading, and a simple plan for daily devotion. Our aim is Scripture-centered, Christ-exalting growth—not performance, but faithful obedience.",
    y
  );
  y += 10;

  y = addSubtitle("How to use this guide", y);
  y = addParagraph(
    "• Set aside a quiet time each day\n• Read slowly and pray as you go\n• Practice one habit at a time\n• Share progress with a trusted friend or small group\n• Keep your eyes on Jesus, not comparison with others",
    y
  );
  y += 10;

  y = addParagraph(
    "Prayer is the breath of the soul. Without it, spiritual life fades. May this guide help you draw nearer to the Father through his Son.",
    y
  );

  addFooter();
  addPageNumber(2);

  // Page 3 — foundational prayers
  doc.addPage();
  addTitle("Foundational Christian Prayers", 30);

  y = 45;
  y = addSubtitle("The Lord's Prayer", y);
  y = addParagraph(
    "Our Father in heaven, hallowed be your name. Your kingdom come, your will be done, on earth as it is in heaven. Give us this day our daily bread, and forgive us our debts, as we also have forgiven our debtors. And lead us not into temptation, but deliver us from evil. For yours is the kingdom and the power and the glory, forever. Amen.",
    y
  );
  y += 5;
  y = addParagraph(
    "Jesus taught this prayer to his disciples. It shapes our priorities: God's glory, his kingdom, daily dependence, forgiveness, and protection from sin.",
    y,
    10
  );
  y += 8;

  y = addSubtitle("The Apostles' Creed (summary)", y);
  y = addParagraph(
    "I believe in God the Father Almighty, Maker of heaven and earth; and in Jesus Christ his only Son our Lord, who was conceived by the Holy Spirit, born of the virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried. He rose again on the third day, ascended into heaven, and will come to judge the living and the dead. I believe in the Holy Spirit, the holy catholic church, the communion of saints, the forgiveness of sins, the resurrection of the body, and the life everlasting. Amen.",
    y,
    10
  );
  y += 8;

  y = addSubtitle("A simple blessing", y);
  y = addParagraph(
    "The grace of the Lord Jesus Christ and the love of God and the fellowship of the Holy Spirit be with you all. Amen. (2 Corinthians 13:14)",
    y
  );

  addFooter();
  addPageNumber(3);

  // Page 4 — Scripture & solas
  doc.addPage();
  addTitle("Scripture and the Five Solas", 30);

  y = 45;
  y = addParagraph(
    "The Protestant Reformation recovered biblical clarity on how sinners are saved and how the church must live. These five truths summarize that recovery:",
    y
  );
  y += 10;

  y = addParagraph(
    "Sola Scriptura — Scripture alone is the final authority.\nSola Fide — We are justified by faith alone, not works.\nSola Gratia — Salvation is by grace alone, God's free gift.\nSolus Christus — Christ alone is our mediator and Savior.\nSoli Deo Gloria — All glory belongs to God alone.",
    y,
    10
  );
  y += 10;

  y = addSubtitle("Reading the Bible", y);
  y = addParagraph(
    "Start with prayer, read in context, ask what the text says about God and about you, and obey one clear step. The Psalms teach us to pray; the Gospels reveal Christ; the Epistles apply gospel truth to daily life.",
    y
  );
  y += 8;

  y = addParagraph(
    "Suggested rhythm: one chapter per day, or a book-at-a-time plan. Keep a journal of insights and prayers. Memorize verses that strengthen you in temptation.",
    y
  );

  addFooter();
  addPageNumber(4);

  // Page 5 — ordinances
  doc.addPage();
  addTitle("Baptism and the Lord's Supper", 30);

  y = 45;
  y = addParagraph(
    "Christ gave his church two ordinances (sacraments): visible signs of invisible grace that strengthen faith and proclaim the gospel.",
    y
  );
  y += 10;

  y = addSubtitle("Believer's baptism", y);
  y = addParagraph(
    "Baptism symbolizes union with Christ in his death and resurrection (Romans 6). It is a public confession of faith, not a means of earning salvation. If you have trusted Christ, speak with your pastor about baptism.",
    y,
    10
  );
  y += 8;

  y = addSubtitle("The Lord's Supper", y);
  y = addParagraph(
    "At the Table, believers remember Christ's body broken and blood shed for us (1 Corinthians 11). We examine our hearts, receive grace, and proclaim his death until he comes. Participate regularly with a local congregation when possible.",
    y,
    10
  );
  y += 8;

  y = addSubtitle("Church membership", y);
  y = addParagraph(
    "God saves us into a family—the body of Christ. Commit to a Bible-teaching church: worship, hear the Word preached, serve, give, and practice accountability.",
    y
  );

  addFooter();
  addPageNumber(5);

  // Page 6 — prayer life
  doc.addPage();
  addTitle("A Life of Prayer", 30);

  y = 45;
  y = addParagraph('"Pray without ceasing" (1 Thessalonians 5:17). Prayer is conversation with God: praise, confession, thanksgiving, and requests.',
    y
  );
  y += 10;

  y = addSubtitle("Morning", y);
  y = addParagraph(
    "Lord, thank you for this day. I belong to you. Guide my thoughts, words, and actions. Help me love others as you have loved me. Amen.",
    y
  );
  y += 10;

  y = addSubtitle("Evening", y);
  y = addParagraph(
    "Father, I confess where I failed today. Thank you for your forgiveness in Christ. Guard my rest and prepare me to serve you tomorrow. Amen.",
    y
  );
  y += 10;

  y = addSubtitle("ACTS pattern", y);
  y = addParagraph(
    "Adoration — worship God for who he is.\nConfession — agree with God about sin.\nThanksgiving — name his gifts.\nSupplication — bring needs for yourself and others.",
    y,
    10
  );

  addFooter();
  addPageNumber(6);

  // Page 7 — repentance & the commandments
  doc.addPage();
  addTitle("Repentance and the Law of Love", 30);

  y = 45;
  y = addParagraph(
    "The Ten Commandments reveal God's holiness and our need for a Savior. Jesus summed up the law: love God with all your heart and love your neighbor as yourself (Matthew 22:37–39).",
    y
  );
  y += 10;

  y = addSubtitle("Steps of repentance", y);
  y = addParagraph(
    "1. Acknowledge sin honestly before God.\n2. Turn from it, trusting Christ's forgiveness.\n3. Make restitution where you have wronged others.\n4. Walk in the Spirit by new habits of obedience.",
    y,
    10
  );
  y += 10;

  y = addSubtitle("The Ten Commandments (summary)", y);
  y = addParagraph(
    "1. No other gods\n2. No idolatry\n3. Honor God's name\n4. Keep the Sabbath (rest and worship)\n5. Honor parents\n6. Do not murder\n7. Do not commit adultery\n8. Do not steal\n9. Do not bear false witness\n10. Do not covet",
    y,
    10
  );

  addFooter();
  addPageNumber(7);

  // Page 8 — Holy Spirit
  doc.addPage();
  addTitle("The Holy Spirit and Fruit", 30);

  y = 45;
  y = addParagraph(
    "Every believer receives the Holy Spirit at conversion. The Spirit teaches, convicts, comforts, and empowers us for holy living and witness (John 14–16; Galatians 5).",
    y
  );
  y += 10;

  y = addSubtitle("Fruit of the Spirit", y);
  y = addParagraph(
    "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control. These grow as we abide in Christ and refuse the flesh.",
    y
  );
  y += 10;

  y = addSubtitle("Gifts of the Spirit", y);
  y = addParagraph(
    "God distributes gifts to build up the church (1 Corinthians 12). Use your gifts humbly for others, not for pride. All gifts serve the mission of making disciples.",
    y
  );

  addFooter();
  addPageNumber(8);

  // Page 9 — witness & mercy
  doc.addPage();
  addTitle("Witness, Mercy, and Mission", 30);

  y = 45;
  y = addParagraph(
    "Christians are sent into the world as salt and light (Matthew 5). Share the gospel with clarity and kindness. Serve the poor, visit the lonely, and forgive as you have been forgiven.",
    y
  );
  y += 10;

  y = addSubtitle("Evangelism", y);
  y = addParagraph(
    "Tell what Christ has done for you. Explain the gospel: God, sin, Christ, faith, response. Invite people to read Scripture and come to church with you.",
    y
  );
  y += 10;

  y = addSubtitle("Stewardship", y);
  y = addParagraph(
    "Time, talents, and money belong to God. Give generously, work with integrity, and support gospel ministry locally and globally.",
    y
  );

  addFooter();
  addPageNumber(9);

  // Page 10 — spiritual plan
  doc.addPage();
  addTitle("Your Spiritual Growth Plan", 30);

  y = 45;
  y = addParagraph(
    `${firstName}, choose a realistic rhythm and begin this week. Small faithful steps honor God more than ambitious plans we never keep.`,
    y
  );
  y += 10;

  y = addSubtitle("Daily", y);
  y = addParagraph(
    "• Scripture reading (10–20 minutes)\n• Prayer (ACTS or Lord's Prayer)\n• Brief journal or one verse memorized",
    y,
    10
  );
  y += 10;

  y = addSubtitle("Weekly", y);
  y = addParagraph(
    "• Worship and Lord's Supper with your church\n• One act of service or encouragement\n• Review: Where did I see God at work?",
    y,
    10
  );
  y += 10;

  y = addSubtitle("Personal commitment", y);
  y = addParagraph(
    `I, ${userName}, commit to growing in Christ by:\n\n1. Reading God's Word regularly\n2. Praying daily\n3. Participating in a local church\n4. Confessing sin quickly and walking in repentance\n5. Sharing faith and serving others in love`,
    y,
    10
  );
  y += 10;

  doc.setFillColor(12, 75, 148);
  doc.rect(margin, y, contentWidth, 35, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(11);
  const finalQuote = '"It is no longer I who live, but Christ who lives in me." — Galatians 2:20';
  const quoteLines = doc.splitTextToSize(finalQuote, contentWidth - 10);
  doc.text(quoteLines, margin + 5, y + 15);

  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "normal");

  addFooter();
  addPageNumber(10);

  doc.save("Faith-and-Bible-Protestant-Growth-Guide.pdf");
};

/** @deprecated Use generateProtestantGuidePDF */
export const generateCatholicGuidePDF = generateProtestantGuidePDF;
