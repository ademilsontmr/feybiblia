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
  { label: "Siempre / totalmente de acuerdo", points: 3 },
  { label: "A menudo", points: 2.5 },
  { label: "A veces", points: 2 },
  { label: "Rara vez", points: 1 },
  { label: "Nunca / todavía no", points: 0 },
] as const;

/** 30 questions: worship (1–7), prayer (8–14), doctrine (15–20), habits (21–26), witness (27–30). */
export const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "¿Con qué frecuencia asistes al culto dominical en tu iglesia?",
    options: [
      { label: "Todos los domingos", points: 3 },
      { label: "La mayoría de los domingos", points: 2.5 },
      { label: "Algunas veces al mes", points: 2 },
      { label: "Solo en días festivos", points: 1 },
      { label: "Rara vez o nunca", points: 0 },
    ],
  },
  {
    id: 2,
    question: "¿Lees o escuchas la Biblia por tu cuenta (fuera de la iglesia)?",
    options: [...scale],
  },
  {
    id: 3,
    question: "Cuando adoras, ¿participas activamente (cantando, escuchando, orando junto con los demás)?",
    options: [...scale],
  },
  {
    id: 4,
    question: "¿Formas parte de un grupo pequeño, un estudio bíblico o una reunión entre semana?",
    options: [...scale],
  },
  {
    id: 5,
    question: "¿Sirves en tu iglesia (bienvenida, enseñanza a niños, música, técnica, evangelismo)?",
    options: [...scale],
  },
  {
    id: 6,
    question: "¿Recuerdas tu bautismo y su significado para tu vida cristiana?",
    options: [...scale],
  },
  {
    id: 7,
    question: "¿Das prioridad a reunirte con otros creyentes en el día del Señor?",
    options: [...scale],
  },
  {
    id: 8,
    question: "¿Oras personalmente al menos una vez al día?",
    options: [...scale],
  },
  {
    id: 9,
    question: "¿Tienes un tiempo devocional regular (Biblia + oración)?",
    options: [...scale],
  },
  {
    id: 10,
    question: "¿Oras el Padre Nuestro o lo usas como modelo para tus oraciones?",
    options: [...scale],
  },
  {
    id: 11,
    question: "¿Oras con tu familia o por tu familia y tu hogar?",
    options: [...scale],
  },
  {
    id: 12,
    question: "Cuando pecas, ¿lo confiesas a Dios y buscas el perdón por medio de Cristo?",
    options: [...scale],
  },
  {
    id: 13,
    question: "¿Practicas la acción de gracias y la alabanza en la oración?",
    options: [...scale],
  },
  {
    id: 14,
    question: "¿Le pides al Espíritu Santo que guíe tus decisiones?",
    options: [...scale],
  },
  {
    id: 15,
    question: "¿Podrías explicar el evangelio (pecado, gracia, fe, Jesús) con palabras sencillas?",
    options: [...scale],
  },
  {
    id: 16,
    question: "¿Crees que la Biblia es la autoridad final para la fe y la vida (Sola Scriptura)?",
    options: [...scale],
  },
  {
    id: 17,
    question: "¿Estudias la Escritura con comentarios, sermones o guías de estudio?",
    options: [...scale],
  },
  {
    id: 18,
    question: "¿Entiendes que la salvación es por gracia mediante la fe, y no por obras?",
    options: [...scale],
  },
  {
    id: 19,
    question: "¿Conoces lo básico del Credo de los Apóstoles o de la declaración de fe de tu iglesia?",
    options: [...scale],
  },
  {
    id: 20,
    question: "¿Aplicas lo que aprendes de la Biblia en tus decisiones diarias?",
    options: [...scale],
  },
  {
    id: 21,
    question: "¿Ofrendas con generosidad a tu iglesia o a causas cristianas?",
    options: [...scale],
  },
  {
    id: 22,
    question: "¿Descansas y adoras en el día del Señor (y no solo trabajas o haces mandados)?",
    options: [...scale],
  },
  {
    id: 23,
    question: "¿Buscas la santidad, huyendo del pecado y eligiendo lo que honra a Dios?",
    options: [...scale],
  },
  {
    id: 24,
    question: "¿Perdonas a otros como Cristo te perdonó?",
    options: [...scale],
  },
  {
    id: 25,
    question: "¿Practicas el ayuno u otras disciplinas espirituales cuando corresponde?",
    options: [...scale],
  },
  {
    id: 26,
    question: "¿Animas a otros creyentes en su caminar con Cristo?",
    options: [...scale],
  },
  {
    id: 27,
    question: "¿Compartes tu fe o invitas a otros a la iglesia?",
    options: [...scale],
  },
  {
    id: 28,
    question: "¿Vives con integridad en el trabajo, la escuela y el hogar?",
    options: [...scale],
  },
  {
    id: 29,
    question: "¿Procuras crecer espiritualmente (libros, sermones, mentores, cursos)?",
    options: [...scale],
  },
  {
    id: 30,
    question: "¿Confías en Dios en las pruebas y señalas a otros la esperanza en Cristo?",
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
    title: "Discípulo maduro",
    description:
      "Caminas de cerca con Cristo en la Palabra, la oración, la iglesia y el testimonio. ¡Sigue animando a otros!",
    emoji: "🏆",
  },
  {
    minScore: 75,
    maxScore: 89,
    title: "Creyente comprometido",
    description: "Tu fe es firme. Profundiza un hábito este mes: la Escritura, la oración o el servicio.",
    emoji: "⭐",
  },
  {
    minScore: 60,
    maxScore: 74,
    title: "Cristiano en crecimiento",
    description: "Vas por buen camino. Afianza un ritmo semanal de adoración y lectura bíblica.",
    emoji: "🌱",
  },
  {
    minScore: 40,
    maxScore: 59,
    title: "Fe en búsqueda",
    description: "Dios recibe tus preguntas. Comienza con los Evangelios y una iglesia local que enseñe la Biblia.",
    emoji: "🔍",
  },
  {
    minScore: 20,
    maxScore: 39,
    title: "Reconectando",
    description: "No es demasiado tarde para volver a Cristo. Da un pequeño paso: ve a la iglesia este domingo y dedica cinco minutos a la oración.",
    emoji: "🏠",
  },
  {
    minScore: 0,
    maxScore: 19,
    title: "Comenzando el camino",
    description: "Todo creyente comienza en algún punto. Pídele a Dios un corazón con hambre de Él y lee el capítulo 1 de Juan esta semana.",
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
