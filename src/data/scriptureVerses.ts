export type ScriptureVerse = {
  reference: string;
  text: string;
  translation: string;
};

export const SCRIPTURE_VERSES: ScriptureVerse[] = [
  {
    reference: "John 3:16",
    text: "For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.",
    translation: "ESV",
  },
  {
    reference: "Philippians 4:13",
    text: "I can do all things through him who strengthens me.",
    translation: "ESV",
  },
  {
    reference: "Romans 8:28",
    text: "And we know that for those who love God all things work together for good, for those who are called according to his purpose.",
    translation: "ESV",
  },
  {
    reference: "Psalm 23:1",
    text: "The Lord is my shepherd; I shall not want.",
    translation: "ESV",
  },
  {
    reference: "Proverbs 3:5–6",
    text: "Trust in the Lord with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make straight your paths.",
    translation: "ESV",
  },
  {
    reference: "Isaiah 40:31",
    text: "But they who wait for the Lord shall renew their strength; they shall mount up with wings like eagles.",
    translation: "ESV",
  },
  {
    reference: "Matthew 11:28",
    text: "Come to me, all who labor and are heavy laden, and I will give you rest.",
    translation: "ESV",
  },
  {
    reference: "2 Timothy 3:16",
    text: "All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness.",
    translation: "ESV",
  },
  {
    reference: "Joshua 1:9",
    text: "Be strong and courageous. Do not be frightened, and do not be dismayed, for the Lord your God is with you wherever you go.",
    translation: "ESV",
  },
  {
    reference: "Ephesians 2:8–9",
    text: "For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works.",
    translation: "ESV",
  },
  {
    reference: "Psalm 119:105",
    text: "Your word is a lamp to my feet and a light to my path.",
    translation: "ESV",
  },
  {
    reference: "Hebrews 4:12",
    text: "For the word of God is living and active, sharper than any two-edged sword.",
    translation: "ESV",
  },
  {
    reference: "1 Peter 5:7",
    text: "Casting all your anxieties on him, because he cares for you.",
    translation: "ESV",
  },
  {
    reference: "Galatians 2:20",
    text: "It is no longer I who live, but Christ who lives in me.",
    translation: "ESV",
  },
  {
    reference: "Micah 6:8",
    text: "What does the Lord require of you but to do justice, and to love kindness, and to walk humbly with your God?",
    translation: "ESV",
  },
  {
    reference: "Colossians 3:23",
    text: "Whatever you do, work heartily, as for the Lord and not for men.",
    translation: "ESV",
  },
  {
    reference: "Romans 12:2",
    text: "Be transformed by the renewal of your mind, that by testing you may discern what is the will of God.",
    translation: "ESV",
  },
  {
    reference: "Matthew 5:16",
    text: "Let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven.",
    translation: "ESV",
  },
  {
    reference: "James 1:5",
    text: "If any of you lacks wisdom, let him ask God, who gives generously to all without reproach.",
    translation: "ESV",
  },
  {
    reference: "Psalm 46:10",
    text: "Be still, and know that I am God.",
    translation: "ESV",
  },
  {
    reference: "John 14:6",
    text: "Jesus said to him, “I am the way, and the truth, and the life. No one comes to the Father except through me.”",
    translation: "ESV",
  },
  {
    reference: "1 Corinthians 13:4–5",
    text: "Love is patient and kind; love does not envy or boast; it is not arrogant or rude.",
    translation: "ESV",
  },
  {
    reference: "2 Corinthians 5:17",
    text: "If anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come.",
    translation: "ESV",
  },
  {
    reference: "Psalm 27:1",
    text: "The Lord is my light and my salvation; whom shall I fear?",
    translation: "ESV",
  },
  {
    reference: "Deuteronomy 6:5",
    text: "You shall love the Lord your God with all your heart and with all your soul and with all your might.",
    translation: "ESV",
  },
  {
    reference: "Romans 10:17",
    text: "Faith comes from hearing, and hearing through the word of Christ.",
    translation: "ESV",
  },
  {
    reference: "Psalm 37:4",
    text: "Delight yourself in the Lord, and he will give you the desires of your heart.",
    translation: "ESV",
  },
  {
    reference: "1 John 4:19",
    text: "We love because he first loved us.",
    translation: "ESV",
  },
  {
    reference: "Matthew 28:19",
    text: "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit.",
    translation: "ESV",
  },
  {
    reference: "Psalm 34:18",
    text: "The Lord is near to the brokenhearted and saves the crushed in spirit.",
    translation: "ESV",
  },
  {
    reference: "John 1:1",
    text: "In the beginning was the Word, and the Word was with God, and the Word was God.",
    translation: "ESV",
  },
];

export function getDailyVerse(date = new Date()): ScriptureVerse {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return SCRIPTURE_VERSES[dayOfYear % SCRIPTURE_VERSES.length];
}

export function getRandomVerse(seed?: number): ScriptureVerse {
  const index = seed ?? Math.floor(Math.random() * SCRIPTURE_VERSES.length);
  return SCRIPTURE_VERSES[index % SCRIPTURE_VERSES.length];
}
