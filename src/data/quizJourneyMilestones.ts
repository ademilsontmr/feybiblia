/** Shown after completing question index 9 (Q10) and 19 (Q20). */
export const QUIZ_MILESTONE_AFTER_INDEX = [9, 19] as const;

export type QuizJourneyId = 1 | 2;

export interface QuizJourneyMilestone {
  id: QuizJourneyId;
  badge: string;
  title: string;
  subtitle: string;
  bullets: string[];
  cta: string;
  progressLabel: string;
}

export const quizJourneyMilestones: Record<QuizJourneyId, QuizJourneyMilestone> = {
  1: {
    id: 1,
    badge: "Hito · 10 de 30",
    title: "¡Felicidades! ¡Vas muy bien hasta ahora!",
    subtitle:
      "Has respondido con reflexión y sinceridad. Ese tipo de reflexión es justo lo que ayuda a los creyentes a crecer en la Escritura, la oración y la obediencia diaria.",
    bullets: [
      "Tus respuestas están formando un perfil de fe personalizado",
      "La mayoría se detiene aquí, pero tú seguiste adelante",
      "Solo quedan 20 preguntas para desbloquear tu análisis completo",
    ],
    cta: "Continuar mi evaluación",
    progressLabel: "33 % completado",
  },
  2: {
    id: 2,
    badge: "Hito · 20 de 30",
    title: "¡Bien hecho! ¡Ya pasaste la mitad del camino!",
    subtitle:
      "Terminar bien importa. El último tramo aborda la vida de iglesia, el testimonio y los hábitos espirituales: las áreas que suelen revelar dónde Dios quiere profundizar tu caminar.",
    bullets: [
      "Estás entre los pocos que llegan hasta aquí",
      "Tus puntajes por pilar y tu guía en PDF están casi listos",
      "Solo 10 preguntas te separan de tus resultados",
    ],
    cta: "Terminar las últimas 10 preguntas",
    progressLabel: "67 % completado",
  },
};

export function milestoneIdForQuestionIndex(completedIndex: number): QuizJourneyId | null {
  if (completedIndex === 9) return 1;
  if (completedIndex === 19) return 2;
  return null;
}
