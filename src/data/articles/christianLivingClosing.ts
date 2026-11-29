import type { ContentBlock } from "../articleTypes";

/** Unique closing sections per Christian Living slug (no duplicate boilerplate). */
export const CHRISTIAN_LIVING_CLOSING: Record<string, ContentBlock[]> = {
  "vida-familiar-cristiana": [
    { type: "h2", text: "Pon la adoración familiar en el calendario" },
    {
      type: "p",
      text: "Reserva una noche a la semana antes de que las negociaciones deportivas fracasen. Comparte el plan con tu grupo pequeño de la iglesia para que oren cuando falles una noche. Imprime Deuteronomio 6:4–7 en una tarjeta para el refrigerador. Cuando los adolescentes se nieguen, acorta el tiempo en lugar de cancelarlo durante tres meses seguidos.",
    },
    { type: "h2", text: "Cuando los abuelos no comparten tu teología" },
    {
      type: "p",
      text: "Honra a tus padres sin delegarles la enseñanza de la fe de tus hijos. Agradece a los abuelos sus historias; los padres siguen siendo los maestros principales. Para las conversaciones difíciles en las reuniones familiares de fin de año, acuerden de antemano una señal para hacer una pausa antes de que los nietos escuchen palabras crueles.",
    },
    { type: "h2", text: "Oración final por tu hogar" },
    {
      type: "p",
      text: "Padre, bendice este hogar como una pequeña iglesia. Enséñanos a arrepentirnos pronto y a perdonar con generosidad. Guarda a los niños de los lobos; guarda a los padres del orgullo. Envíanos amigos que hagan eco de Tu Palabra. Amén.",
    },
    {
      type: "p",
      text: "Siguiente: [Enseñar la Biblia a los niños en casa](/vida-cristiana/ensenar-la-biblia-a-los-ninos-en-casa) · [Oración por la unidad familiar](/oraciones/oracion-por-la-unidad-familiar).",
    },
  ],
  "crecer-en-la-fe-en-tiempos-dificiles": [
    { type: "h2", text: "Un comienzo de siete días cuando la fe se siente débil" },
    {
      type: "ul",
      items: [
        "Día 1 — Lee en voz alta el Salmo 13; escribe una línea sincera.",
        "Día 2 — Cuéntale a un anciano de la iglesia que estás luchando.",
        "Día 3 — Sirve a alguien durante veinte minutos.",
        "Día 4 — No abras las redes sociales hasta después de orar.",
        "Día 5 — Canta un himno, aunque desafines.",
        "Día 6 — Escribe en un diario dónde se manifestó Dios en el pasado.",
        "Día 7 — Participa de la Cena del Señor en la iglesia.",
      ],
    },
    { type: "h2", text: "Libros que nombran el valle sin clichés" },
    {
      type: "p",
      text: "Muchos protestantes releen los Salmos junto con biografías de santos que sufrieron. Pídele a tu pastor una autobiografía y un libro de teología del sufrimiento. Leer cinco páginas es mejor que deslizar cincuenta publicaciones.",
    },
    { type: "h2", text: "Lo que no debes decirte a ti mismo" },
    {
      type: "p",
      text: "Reemplaza «Si fuera lo bastante espiritual, sentiría gozo» por «Cristo sostuvo a Tomás, que dudó». La culpa por los sentimientos no es arrepentimiento: es orgullo vestido con ropa religiosa.",
    },
    {
      type: "p",
      text: "Combínalo con [Fe y salud mental](/vida-cristiana/fe-y-salud-mental) y [Versículos bíblicos para el duelo](/vida-cristiana/versiculos-biblicos-para-el-duelo) cuando una pérdida alimenta la niebla.",
    },
  ],
  "sabiduria-biblica-para-las-relaciones": [
    { type: "h2", text: "Antes de escribirle a tu amigo esta noche" },
    {
      type: "p",
      text: "Mateo 5:23–24 también se aplica a los chats de grupo. Si redactaste una respuesta enojada, bórrala y llama. Las relaciones se recuperan con palabras humildes, casi nunca con capturas de pantalla virales.",
    },
    { type: "h2", text: "Amistades en el trabajo y discreción santa" },
    {
      type: "p",
      text: "No repitas asuntos confidenciales de recursos humanos como peticiones de oración en la escuela dominical. Ama a tus compañeros con competencia y puntualidad antes de repartir folletos.",
    },
    { type: "h2", text: "Plan de salida para conflictos entre compañeros de vivienda" },
    {
      type: "p",
      text: "Tablas escritas de tareas, aviso de mudanza por escrito con treinta días de anticipación y un diácono de la iglesia como mediador cuando surjan disputas por el depósito.",
    },
    {
      type: "p",
      text: "Explora [Versículos bíblicos sobre el perdón](/vida-cristiana/versiculos-biblicos-sobre-el-perdon) y [Principios bíblicos del matrimonio cristiano](/vida-cristiana/matrimonio-cristiano-principios-biblicos).",
    },
  ],
  "discipulado-en-la-vida-diaria": [
    { type: "h2", text: "Lista para el lunes por la mañana" },
    {
      type: "ul",
      items: [
        "Una oración de una frase antes de abrir la computadora.",
        "Un acto de generosidad antes del mediodía.",
        "Un versículo de tu [devocional diario](/devocionales/habito-de-versiculo-diario).",
        "Un vecino saludado por su nombre.",
        "Una tentación identificada y resistida antes de dormir.",
      ],
    },
    { type: "h2", text: "Revisión trimestral de ídolos" },
    {
      type: "p",
      text: "Revisa tus estados de cuenta, los reportes de tiempo de pantalla y tu calendario. Lo que consumió la mayor parte de tus horas libres el mes pasado probablemente fue lo que más fuerte te predicó. El arrepentimiento comienza con cuentas honestas.",
    },
    { type: "h2", text: "La jubilación y el llamado" },
    {
      type: "p",
      text: "Los santos mayores son mentores, dan tutorías y sostienen a misioneros. La vocación cambia; el señorío de Cristo no. Planea tres compromisos concretos de servicio antes de recibir tu último sueldo.",
    },
    {
      type: "p",
      text: "La mayordomía del tiempo y del dinero se conecta con la [oración por las finanzas](/oraciones/oracion-por-las-finanzas) cuando la ansiedad se dispara.",
    },
  ],
  "matrimonio-cristiano-principios-biblicos": [
    { type: "h2", text: "Preguntas para conversar sobre el pacto" },
    {
      type: "ul",
      items: [
        "¿Dónde protegió Cristo nuestro matrimonio este mes?",
        "¿Qué patrón de pecado necesita consejo pastoral?",
        "¿Cómo podemos servir a otra pareja este trimestre?",
        "¿Qué versículo memorizaremos juntos?",
      ],
    },
    { type: "h2", text: "La tarea prematrimonial sigue importando después de la boda" },
    {
      type: "p",
      text: "Revisen cada año la lista de deudas, los deseos sobre tener hijos y su participación en la iglesia. Las parejas que dejan de salir juntas se distancian. Presupuesten sus citas antes de que los horarios deportivos se traguen el matrimonio.",
    },
    { type: "h2", text: "Cuando solo uno de los esposos asiste a la iglesia" },
    {
      type: "p",
      text: "1 Pedro 3 llama a un testimonio apacible, no a sermones insistentes en el desayuno. Los ancianos apoyan al cónyuge creyente sin presionar al no creyente para que haga una profesión de fe falsa.",
    },
    {
      type: "p",
      text: "Escrituras para el aniversario: [Versículos bíblicos sobre el matrimonio y el amor](/vida-cristiana/versiculos-biblicos-sobre-el-matrimonio).",
    },
  ],
  "fe-y-salud-mental": [
    { type: "h2", text: "Cuándo pedir ayuda esta semana" },
    {
      type: "p",
      text: "Si piensas en hacerte daño o no puedes cuidar a quienes dependen de ti, llama a la línea de crisis o de emergencias de tu país (en Estados Unidos, el 988) o acude a urgencias. Escríbele a tu pastor una vez que estés a salvo. Si el temor es crónico, agenda consejería antes de que llegue la crisis.",
    },
    { type: "h2", text: "Lo que los ancianos nunca deberían decir" },
    {
      type: "p",
      text: "Evita decir «lo único que necesitas es más fe» a alguien que describe ataques de pánico en el trabajo. Refiere a profesionales, ora con la persona y acompáñala a sus citas cuando sea apropiado.",
    },
    { type: "h2", text: "Medicamentos y oración" },
    {
      type: "p",
      text: "Agradece a Dios por los farmacéuticos como siervos anónimos. No dejes tus medicamentos sin supervisión médica porque una conferencia prometió sanidad instantánea.",
    },
    {
      type: "p",
      text: "Usa la [oración para la ansiedad y la paz](/oraciones/oracion-para-la-ansiedad-y-la-paz) junto con la atención de profesionales calificados.",
    },
  ],
  "ensenar-la-biblia-a-los-ninos-en-casa": [
    { type: "h2", text: "La tarea de los padres este mes" },
    {
      type: "p",
      text: "Elige una pregunta del catecismo que coincida con el sermón del domingo. Repásala tres veces durante la cena. Pide a los niños que expliquen la respuesta con sus propias palabras. Premia el esfuerzo con un paseo o un helado, no solo la exactitud.",
    },
    { type: "h2", text: "Modelo de acuerdo sobre pantallas" },
    {
      type: "p",
      text: "Ningún dispositivo durante la adoración familiar; cargadores en la habitación de los padres después de las 9 p. m.; una lista de aplicaciones supervisadas que se revisa cada mes. Los niños firman; los padres firman primero.",
    },
    { type: "h2", text: "Cuando los niños dudan en voz alta" },
    {
      type: "p",
      text: "Agradéceles su sinceridad. Estudien juntos un pasaje sobre las evidencias en lugar de amenazarlos con el infierno. La duda recibida con amor los mantiene hablando.",
    },
    {
      type: "p",
      text: "Para padres que empiezan tarde: [Cómo leer la Biblia para principiantes](/biblia/como-leer-la-biblia-para-principiantes).",
    },
  ],
  "versiculos-biblicos-sobre-el-perdon": [
    { type: "h2", text: "Memoriza y vive" },
    {
      type: "p",
      text: "Comienza esta semana con Efesios 4:32. Recítalo antes de dormir. Cuando la amargura destelle, cítalo una vez antes de responder. El perdón es adoración que se ensaya hasta que el corazón se pone al día.",
    },
    { type: "h2", text: "¿Reunión familiar u orden de protección?" },
    {
      type: "p",
      text: "Deja que los ancianos te ayuden a discernir. Perdona en tu interior delante de Dios mientras obedeces las órdenes judiciales que protegen a los niños.",
    },
    { type: "h2", text: "Escribe la carta que quizá nunca envíes" },
    {
      type: "p",
      text: "Vuelca tu agravio en papel, llévalo a la oración y luego destrúyelo o guárdalo con tu terapeuta. Soltar no siempre significa reconciliarse.",
    },
    {
      type: "p",
      text: "Límites sanos: [Sabiduría bíblica para las relaciones](/vida-cristiana/sabiduria-biblica-para-las-relaciones).",
    },
  ],
  "versiculos-biblicos-para-el-duelo": [
    { type: "h2", text: "Lleva un versículo en tu billetera" },
    {
      type: "p",
      text: "Muchos que están de luto escriben el Salmo 34:18 en una tarjeta. Reemplázala cuando se desgaste. Léelo en voz alta cuando lleguen las olas: las lágrimas también son liturgia.",
    },
    { type: "h2", text: "Plan para el primer aniversario" },
    {
      type: "p",
      text: "Comunica la fecha a los líderes de la iglesia. Acepta la invitación a almorzar; rechaza la presión de aparentar fortaleza. Enciende una vela en casa si te ayuda, pero evita la superstición.",
    },
    { type: "h2", text: "Cómo acompañar a los niños en duelo" },
    {
      type: "p",
      text: "Menciona a la persona fallecida por su nombre. Responde sus preguntas con las Escrituras y con honestidad. Espera retrocesos en las tareas escolares.",
    },
    {
      type: "p",
      text: "Hábitos de lamento: [Crecer en la fe en tiempos difíciles](/vida-cristiana/crecer-en-la-fe-en-tiempos-dificiles).",
    },
  ],
  "versiculos-biblicos-sobre-el-matrimonio": [
    { type: "h2", text: "Cuando el programa de la boda ya está archivado" },
    {
      type: "p",
      text: "Agenden una cena anual para releer sus votos y 1 Corintios 13. Inviten a los mentores que oraron en su boda. El amor del pacto se cultiva; no se hereda.",
    },
    { type: "h2", text: "Votos para los años difíciles, no solo para los soleados" },
    {
      type: "p",
      text: "Incluyan palabras sobre servicio y fidelidad, más allá del romance. Los testigos les piden cuentas cuando los sentimientos se enfrían.",
    },
    { type: "h2", text: "Parejas comprometidas: lean esto antes de reservar el salón" },
    {
      type: "p",
      text: "Terminen la consejería prematrimonial antes de pagar depósitos. Hablen con el pastor sobre deudas, hijos, iglesia y abusos del pasado.",
    },
    {
      type: "p",
      text: "Hábitos del pacto: [Matrimonio cristiano: principios bíblicos](/vida-cristiana/matrimonio-cristiano-principios-biblicos) · [Oración por la unidad familiar](/oraciones/oracion-por-la-unidad-familiar).",
    },
  ],
};
