export type AreaScores = {
  worship: number;
  prayer: number;
  doctrine: number;
  habits: number;
  witness: number;
};

export type AreaKey = keyof AreaScores;

export function getAreaScores(answers: number[]): AreaScores {
  const pct = (slice: number[], max: number) =>
    Math.round((slice.reduce((s, p) => s + (p || 0), 0) / max) * 100);

  return {
    worship: pct(answers.slice(0, 7), 7 * 3),
    prayer: pct(answers.slice(7, 14), 7 * 3),
    doctrine: pct(answers.slice(14, 20), 6 * 3),
    habits: pct(answers.slice(20, 26), 6 * 3),
    witness: pct(answers.slice(26, 30), 4 * 3),
  };
}

export function getDiagnostico(area: AreaKey, percent: number, userName: string): string {
  const firstName = userName.split(" ")[0];
  const tier = percent >= 70 ? "high" : percent >= 40 ? "medium" : "low";

  const copy: Record<AreaKey, Record<string, string>> = {
    worship: {
      high: `${firstName}, la adoración y la vida de iglesia son centrales para ti. Sigue dando prioridad a la reunión de los creyentes y a la participación activa.`,
      medium: `${firstName}, asistes a la iglesia pero podrías profundizar más: llega con disposición de adorar, únete a un grupo y sirve donde puedas.`,
      low: `${firstName}, Hebreos 10:25 nos exhorta a no dejar de congregarnos. Elige una iglesia y comprométete con los domingos este mes.`,
    },
    prayer: {
      high: `${firstName}, mantienes una vida de oración sólida. Sé constante y enseña a otros a orar con la Escritura.`,
      medium: `${firstName}, fija un tiempo devocional diario, aunque sean 10 minutos con la Biblia y el Padre Nuestro.`,
      low: `${firstName}, comienza poco a poco: un salmo por la mañana y acción de gracias por la noche. "Orad sin cesar" (1 Tesalonicenses 5:17).`,
    },
    doctrine: {
      high: `${firstName}, conoces el evangelio y edificas sobre la Escritura. Sigue estudiando libro por libro.`,
      medium: `${firstName}, lee Romanos o uno de los Evangelios con una guía de estudio. Memoriza un versículo sobre la gracia cada semana.`,
      low: `${firstName}, la fe crece al oír la Palabra de Dios (Romanos 10:17). Empieza con nuestro artículo sobre Sola Scriptura y lee el Evangelio de Juan.`,
    },
    habits: {
      high: `${firstName}, tus hábitos diarios reflejan a Cristo. Cuida el descanso del día del Señor, la generosidad y la santidad.`,
      medium: `${firstName}, elige un hábito (ofrendar, perdonar o descansar el domingo) y practícalo con intención durante 30 días.`,
      low: `${firstName}, pídele al Espíritu ayuda para huir del pecado. Confiesa pronto y busca a alguien que te acompañe y te pida cuentas.`,
    },
    witness: {
      high: `${firstName}, vives como sal y luz. Sigue evangelizando con gracia y verdad.`,
      medium: `${firstName}, invita a una persona a la iglesia o cuenta en una conversación natural cómo Jesús te cambió.`,
      low: `${firstName}, el testimonio comienza en casa. Vive el evangelio abiertamente y ora por un amigo que no conoce a Cristo, por su nombre.`,
    },
  };

  return copy[area][tier];
}

export function getRecomendacoes(areaScores: AreaScores): string[] {
  const list: string[] = [];
  if (areaScores.worship < 60) {
    list.push("Comprométete con el culto dominical cada semana y con una reunión entre semana.");
    list.push("Lee nuestra guía «Cómo leer la Biblia para principiantes»: https://feybiblia.com/biblia/como-leer-la-biblia-para-principiantes/");
  }
  if (areaScores.prayer < 60) {
    list.push("Aparta 10 minutos diarios para la lectura bíblica y la oración.");
    list.push("Ora el Padre Nuestro despacio cada mañana.");
  }
  if (areaScores.doctrine < 60) {
    list.push("Estudia las Cinco Solas y el evangelio en Romanos 3–5.");
    list.push("Usa una Biblia de estudio protestante o un comentario confiable.");
  }
  if (areaScores.habits < 60) {
    list.push("Ofrenda con generosidad y guarda el día del Señor para el descanso y la adoración.");
    list.push("Confiesa tu pecado a Dios sin demora y busca la santidad en un área concreta.");
  }
  if (areaScores.witness < 60) {
    list.push("Ora por tres personas que necesitan a Cristo y busca la ocasión de invitar a una a la iglesia.");
    list.push("Comparte un versículo bíblico en redes sociales con un breve testimonio.");
  }
  if (list.length === 0) {
    list.push("Acompaña a un creyente nuevo en la lectura de la Escritura.");
    list.push("Haz un reto de lectura de un libro bíblico (por ejemplo, el Evangelio de Juan en dos semanas).");
    list.push("Dirige un devocional familiar una vez por semana.");
  }
  return list.slice(0, 5);
}

export function getSuggestedPractices(score: number): string[] {
  if (score >= 75) {
    return [
      "Meditación bíblica diaria al estilo lectio",
      "Lista de oración intercesora",
      "Memorizar Romanos 8 o el Salmo 23",
      "Ayuno mensual con oración",
      "Enseñar en un grupo pequeño",
    ];
  }
  if (score >= 50) {
    return [
      "El Padre Nuestro por la mañana",
      "Leer un capítulo de la Biblia al día",
      "Diario de gratitud",
      "Lista de alabanza + Escritura",
      "Servir una hora al mes en la iglesia",
    ];
  }
  return [
    "El Padre Nuestro mañana y noche",
    "Orar antes de las comidas",
    "Leer un salmo al día",
    "Asistir al culto dominical",
    "Escuchar un pódcast de sermones cada semana",
  ];
}

export function getReformerQuote(score: number) {
  if (score >= 75) {
    return {
      citacao: "La Biblia es el pesebre en el que yace Cristo.",
      santo: "Martín Lutero",
      reflexao: "Mantén a Cristo en el centro de cada página que leas.",
    };
  }
  if (score >= 60) {
    return {
      citacao: "La fe es una confianza viva y audaz en la gracia de Dios.",
      santo: "Martín Lutero",
      reflexao: "El crecimiento es gradual: Dios termina lo que comienza en ti.",
    };
  }
  if (score >= 40) {
    return {
      citacao: "Somos salvos solo por la fe, pero la fe que salva nunca está sola.",
      santo: "Martín Lutero",
      reflexao: "Los pequeños pasos de obediencia honran a Dios.",
    };
  }
  return {
    citacao: "Porque por gracia sois salvos por la fe.",
    santo: "Efesios 2:8",
    reflexao: "Ven a Cristo tal como eres; Él transforma a su pueblo.",
  };
}

export function getPersonalizedVerse(areaScores: AreaScores) {
  const weakest = Object.entries(areaScores).reduce((a, b) => (a[1] < b[1] ? a : b))[0] as AreaKey;
  const verses: Record<AreaKey, { texto: string; referencia: string }> = {
    worship: {
      texto: "Y considerémonos los unos a los otros para provocarnos al amor y a las buenas obras.",
      referencia: "Hebreos 10:24 (RV1909)",
    },
    prayer: {
      texto: "Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá.",
      referencia: "Mateo 7:7 (RV1909)",
    },
    doctrine: {
      texto: "Toda Escritura es inspirada divinamente y útil para enseñar.",
      referencia: "2 Timoteo 3:16 (RV1909)",
    },
    habits: {
      texto: "Y vestir el nuevo hombre que es criado conforme a Dios en justicia y en santidad de verdad.",
      referencia: "Efesios 4:24 (RV1909)",
    },
    witness: {
      texto: "Vosotros sois la luz del mundo: una ciudad asentada sobre un monte no se puede esconder.",
      referencia: "Mateo 5:14 (RV1909)",
    },
  };
  return verses[weakest];
}

export function getSevenDayPlan(areaScores: AreaScores) {
  const weakest = Object.entries(areaScores).reduce((a, b) => (a[1] < b[1] ? a : b))[0] as AreaKey;
  const plans: Record<AreaKey, Array<{ dia: string; acao: string; tempo: string }>> = {
    worship: [
      { dia: "Domingo", acao: "Asiste al culto con disposición para cantar y escuchar", tempo: "1h" },
      { dia: "Lunes", acao: "Lee un capítulo de la Biblia", tempo: "15min" },
      { dia: "Martes", acao: "Escríbele a alguien de la iglesia para animarlo", tempo: "5min" },
      { dia: "Miércoles", acao: "Únete a un grupo pequeño o planea visitarlo", tempo: "30min" },
      { dia: "Jueves", acao: "Vuelve a escuchar el sermón del domingo pasado", tempo: "25min" },
      { dia: "Viernes", acao: "Ora por tus pastores y voluntarios", tempo: "10min" },
      { dia: "Sábado", acao: "Descansa y lee de antemano la Escritura de mañana", tempo: "15min" },
    ],
    prayer: [
      { dia: "Domingo", acao: "Ora antes y después del culto", tempo: "10min" },
      { dia: "Lunes", acao: "Tiempo devocional matutino: un salmo + el Padre Nuestro", tempo: "15min" },
      { dia: "Martes", acao: "Ora por tres familiares por su nombre", tempo: "10min" },
      { dia: "Miércoles", acao: "Escribe una lista de gratitud en oración", tempo: "10min" },
      { dia: "Jueves", acao: "Confiesa tus pecados y aférrate a 1 Juan 1:9", tempo: "10min" },
      { dia: "Viernes", acao: "Intercede por la iglesia perseguida", tempo: "10min" },
      { dia: "Sábado", acao: "Sal a caminar y ora sin tu teléfono", tempo: "20min" },
    ],
    doctrine: [
      { dia: "Domingo", acao: "Lee el texto del sermón en su contexto", tempo: "20min" },
      { dia: "Lunes", acao: "Estudia en Fe y Biblia: las Cinco Solas", tempo: "15min" },
      { dia: "Martes", acao: "Memoriza Romanos 3:23–24", tempo: "10min" },
      { dia: "Miércoles", acao: "Lee el capítulo 1 del Evangelio de Juan", tempo: "20min" },
      { dia: "Jueves", acao: "Escribe tu resumen del evangelio en 5 oraciones", tempo: "15min" },
      { dia: "Viernes", acao: "Lee en voz alta el Credo de los Apóstoles", tempo: "5min" },
      { dia: "Sábado", acao: "Conversa sobre una doctrina con un creyente maduro", tempo: "30min" },
    ],
    habits: [
      { dia: "Domingo", acao: "Guarda el día para la adoración y el descanso", tempo: "todo el día" },
      { dia: "Lunes", acao: "Practica la honestidad en una conversación difícil", tempo: "variable" },
      { dia: "Martes", acao: "Ofrenda con generosidad (iglesia u obra benéfica)", tempo: "10min" },
      { dia: "Miércoles", acao: "Perdona a alguien en oración", tempo: "10min" },
      { dia: "Jueves", acao: "Ayuna una comida y ora", tempo: "variable" },
      { dia: "Viernes", acao: "Elige contenidos que honren a Dios", tempo: "continuo" },
      { dia: "Sábado", acao: "Sirve a un vecino de forma práctica", tempo: "30min" },
    ],
    witness: [
      { dia: "Domingo", acao: "Invita a un amigo a la iglesia la próxima semana", tempo: "5min" },
      { dia: "Lunes", acao: "Comparte un versículo bíblico en internet", tempo: "5min" },
      { dia: "Martes", acao: "Ora por un amigo que no cree", tempo: "10min" },
      { dia: "Miércoles", acao: "Busca dar testimonio con un acto de bondad en el trabajo", tempo: "variable" },
      { dia: "Jueves", acao: "Lee consejos de evangelismo en la sección de Vida cristiana", tempo: "15min" },
      { dia: "Viernes", acao: "Regala un libro o folleto cristiano (con amor)", tempo: "variable" },
      { dia: "Sábado", acao: "Repasa tu testimonio en 2 minutos", tempo: "10min" },
    ],
  };
  return plans[weakest];
}

export function getReformerMentor(areaScores: AreaScores) {
  const weakest = Object.entries(areaScores).reduce((a, b) => (a[1] < b[1] ? a : b))[0] as AreaKey;
  const mentors: Record<AreaKey, { nome: string; titulo: string; oracao: string }> = {
    worship: {
      nome: "Charles Spurgeon",
      titulo: "Príncipe de los predicadores",
      oracao:
        "Señor, así como Spurgeon amó tu Palabra predicada, hazme fiel en la iglesia y dame hambre de Cristo cada día del Señor. Amén.",
    },
    prayer: {
      nome: "Martín Lutero",
      titulo: "Maestro de la oración",
      oracao:
        "Padre celestial, enséñame a orar como Lutero: con sinceridad, con valentía y arraigado en la Escritura. Amén.",
    },
    doctrine: {
      nome: "Juan Calvino",
      titulo: "Maestro de la Escritura",
      oracao:
        "Espíritu Santo, abre mi mente para entender la Biblia y guárdame en la sana doctrina para tu gloria. Amén.",
    },
    habits: {
      nome: "Jonathan Edwards",
      titulo: "Pastor de la santidad",
      oracao:
        "Señor, forma en mí hábitos semejantes a Cristo: verdadero arrepentimiento, amor y dominio propio por tu Espíritu. Amén.",
    },
    witness: {
      nome: "Billy Graham",
      titulo: "Evangelista",
      oracao:
        "Padre, dame valor y amor para señalar a otros solo a Jesucristo. Amén.",
    },
  };
  return mentors[weakest];
}

export function getVirtues(score: number, areaScores: AreaScores) {
  const virtues: { nome: string; descricao: string }[] = [];
  if (areaScores.worship < 60) virtues.push({ nome: "Fidelidad", descricao: "Sé fiel a tu compromiso con la iglesia" });
  if (areaScores.prayer < 60) virtues.push({ nome: "Perseverancia", descricao: "Permanece en conversación con Dios" });
  if (areaScores.doctrine < 60) virtues.push({ nome: "Discernimiento", descricao: "Examina todo a la luz de la Escritura" });
  if (areaScores.habits < 60) virtues.push({ nome: "Dominio propio", descricao: "Da el fruto del Espíritu" });
  if (areaScores.witness < 60) virtues.push({ nome: "Amor valiente", descricao: "Habla la verdad con gracia" });
  if (virtues.length === 0) {
    virtues.push(
      { nome: "Humildad", descricao: "Toda gracia viene de Dios" },
      { nome: "Esperanza", descricao: "Ánclate en las promesas de Cristo" },
      { nome: "Gozo", descricao: "Gózate en el Señor siempre" }
    );
  }
  return virtues.slice(0, 3);
}
