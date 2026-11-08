export interface AnswerOption {
  label: string;
  points: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: AnswerOption[];
}

const scale = [
  { label: "Always / strongly agree", points: 3 },
  { label: "Often", points: 2.5 },
  { label: "Sometimes", points: 2 },
  { label: "Rarely", points: 1 },
  { label: "Never / not yet", points: 0 },
] as const;

/** 30 questions: worship (1–7), prayer (8–14), doctrine (15–20), habits (21–26), witness (27–30). */
export const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "How often do you attend Sunday worship at your church?",
    options: [
      { label: "Every Sunday", points: 3 },
      { label: "Most Sundays", points: 2.5 },
      { label: "A few times a month", points: 2 },
      { label: "Only on holidays", points: 1 },
      { label: "Rarely or never", points: 0 },
    ],
  },
  {
    id: 2,
    question: "Do you read or listen to the Bible on your own (outside of church)?",
    options: [...scale],
  },
  {
    id: 3,
    question: "When you worship, do you actively engage (singing, listening, praying along)?",
    options: [...scale],
  },
  {
    id: 4,
    question: "Are you part of a small group, Bible study, or midweek gathering?",
    options: [...scale],
  },
  {
    id: 5,
    question: "Do you serve in your church (greeting, teaching kids, music, tech, outreach)?",
    options: [...scale],
  },
  {
    id: 6,
    question: "Do you remember your baptism and its meaning for your Christian life?",
    options: [...scale],
  },
  {
    id: 7,
    question: "Do you prioritize being with other believers on the Lord's Day?",
    options: [...scale],
  },
  {
    id: 8,
    question: "Do you pray personally at least once a day?",
    options: [...scale],
  },
  {
    id: 9,
    question: "Do you have a regular quiet time (Bible + prayer)?",
    options: [...scale],
  },
  {
    id: 10,
    question: "Do you pray the Lord's Prayer or use it as a model for your prayers?",
    options: [...scale],
  },
  {
    id: 11,
    question: "Do you pray with or for your family or household?",
    options: [...scale],
  },
  {
    id: 12,
    question: "When you sin, do you confess it to God and seek forgiveness through Christ?",
    options: [...scale],
  },
  {
    id: 13,
    question: "Do you practice thanksgiving and praise in prayer?",
    options: [...scale],
  },
  {
    id: 14,
    question: "Do you ask the Holy Spirit to guide your decisions?",
    options: [...scale],
  },
  {
    id: 15,
    question: "Could you explain the gospel (sin, grace, faith, Jesus) in simple words?",
    options: [...scale],
  },
  {
    id: 16,
    question: "Do you believe the Bible is the final authority for faith and life (Sola Scriptura)?",
    options: [...scale],
  },
  {
    id: 17,
    question: "Do you study Scripture with commentaries, sermons, or study guides?",
    options: [...scale],
  },
  {
    id: 18,
    question: "Do you understand that salvation is by grace through faith, not by works?",
    options: [...scale],
  },
  {
    id: 19,
    question: "Do you know the basics of the Apostles' Creed or your church's statement of faith?",
    options: [...scale],
  },
  {
    id: 20,
    question: "Do you apply what you learn from the Bible to daily choices?",
    options: [...scale],
  },
  {
    id: 21,
    question: "Do you practice generous giving to your church or Christian causes?",
    options: [...scale],
  },
  {
    id: 22,
    question: "Do you rest and worship on the Lord's Day (not only work and errands)?",
    options: [...scale],
  },
  {
    id: 23,
    question: "Do you pursue holiness—fleeing sin and choosing what honors God?",
    options: [...scale],
  },
  {
    id: 24,
    question: "Do you forgive others as Christ forgave you?",
    options: [...scale],
  },
  {
    id: 25,
    question: "Do you practice fasting or other spiritual disciplines when appropriate?",
    options: [...scale],
  },
  {
    id: 26,
    question: "Do you encourage other believers in their walk with Christ?",
    options: [...scale],
  },
  {
    id: 27,
    question: "Do you share your faith or invite others to church?",
    options: [...scale],
  },
  {
    id: 28,
    question: "Do you live with integrity at work, school, and home?",
    options: [...scale],
  },
  {
    id: 29,
    question: "Do you seek to grow spiritually (books, sermons, mentors, courses)?",
    options: [...scale],
  },
  {
    id: 30,
    question: "Do you trust God in trials and point others to hope in Christ?",
    options: [...scale],
  },
];

export interface ResultLevel {
  minScore: number;
  maxScore: number;
  title: string;
  description: string;
  emoji: string;
}

export const resultLevels: ResultLevel[] = [
  {
    minScore: 90,
    maxScore: 100,
    title: "Mature Disciple",
    description:
      "You are walking closely with Christ in Word, prayer, church, and witness. Keep encouraging others!",
    emoji: "🏆",
  },
  {
    minScore: 75,
    maxScore: 89,
    title: "Committed Believer",
    description: "Your faith is strong. Deepen one habit this month—Scripture, prayer, or service.",
    emoji: "⭐",
  },
  {
    minScore: 60,
    maxScore: 74,
    title: "Growing Christian",
    description: "You are on the right path. Anchor a weekly rhythm of worship and Bible reading.",
    emoji: "🌱",
  },
  {
    minScore: 40,
    maxScore: 59,
    title: "Seeking Faith",
    description: "God welcomes your questions. Start with the Gospels and a local Bible-teaching church.",
    emoji: "🔍",
  },
  {
    minScore: 20,
    maxScore: 39,
    title: "Reconnecting",
    description: "It is not too late to return to Christ. Take one small step: church this Sunday and five minutes in prayer.",
    emoji: "🏠",
  },
  {
    minScore: 0,
    maxScore: 19,
    title: "Beginning the Journey",
    description: "Every believer starts somewhere. Ask God for a hungry heart and read John chapter 1 this week.",
    emoji: "✨",
  },
];

export function getResultLevel(normalizedScore: number): ResultLevel {
  return (
    resultLevels.find(
      (level) => normalizedScore >= level.minScore && normalizedScore <= level.maxScore
    ) || resultLevels[resultLevels.length - 1]
  );
}

export function calculateNormalizedScore(totalPoints: number): number {
  return Math.round((totalPoints / 90) * 100);
}
