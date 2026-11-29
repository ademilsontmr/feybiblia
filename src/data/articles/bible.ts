import type { ProtestantArticle } from "../articleTypes";
import { bibleVersesAboutLoveArticle } from "./bibleVersesAboutLove";
import { famousVerseArticles } from "./famousVerseGuides";

export const bibleArticles: ProtestantArticle[] = [
  {
    pillar: "biblia",
    slug: "66-libros-de-la-biblia",
    title: "Los 66 libros de la Biblia: el canon protestante explicado",
    description:
      "Por qué los protestantes confiesan 66 libros inspirados, cómo encajan el Antiguo y el Nuevo Testamento, y un mapa práctico de lectura de Génesis a Apocalipsis.",
    keywords:
      "66 libros de la Biblia, canon bíblico protestante, lista de libros del Antiguo y Nuevo Testamento, libros deuterocanónicos, Biblia hebrea",
    published: "2026-02-01",
    updated: "2026-11-09",
    readMinutes: 18,
    faq: [
      {
        q: "¿Por qué la Biblia protestante tiene 66 libros?",
        a: "Las iglesias de la Reforma recibieron el Antiguo Testamento hebreo que Jesús citaba y el Nuevo Testamento que la iglesia primitiva reconoció como apostólico, sin las adiciones posteriores conocidas como apócrifos o escritos deuterocanónicos.",
      },
      {
        q: "¿Las Biblias protestantes están incompletas?",
        a: "Los protestantes creen que los 66 libros son completos para enseñar, redargüir e instruir en justicia (2 Timoteo 3:16–17). Otros escritos pueden ser útiles históricamente, pero no son regla inspirada por Dios para la fe.",
      },
      {
        q: "¿En qué orden debo leer los libros?",
        a: "El orden canónico está bien, pero muchos principiantes alternan cada semana los evangelios, las epístolas y los Salmos, para que Cristo siga en el centro mientras aprenden la historia del Antiguo Testamento.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "La Biblia protestante no es una antología al azar: es una biblioteca del pacto que cuenta una sola historia. Dios crea un mundo bueno, la humanidad se rebela, Dios promete un redentor, Israel lleva esa promesa a lo largo de la historia y Jesucristo la cumple en su vida, muerte, resurrección y ascensión. Luego el Espíritu edifica a la iglesia para proclamar este evangelio hasta que Cristo regrese. Sesenta y seis libros, dos Testamentos, un solo Mesías.",
      },
      {
        type: "p",
        text: "En la Reforma, Lutero, Calvino y otros no inventaron una Biblia nueva. Sostuvieron que la autoridad de la iglesia debe estar regida solo por la Escritura (Sola Scriptura). Eso implicaba aclarar qué escritos son inspirados de manera única. El canon hebreo usado en las sinagogas —lo que llamamos el Antiguo Testamento de 39 libros— junto con los 27 libros del Nuevo Testamento reconocidos por la iglesia antigua se convirtió en el estándar protestante.",
      },
      {
        type: "h2",
        text: "Antiguo Testamento: promesa y preparación (39 libros)",
      },
      {
        type: "p",
        text: "El Antiguo Testamento es la Biblia de Jesús. Él apelaba a la Ley, los Profetas y los Escritos cuando enseñaba en las sinagogas (Lucas 24:44). Los protestantes lo leen como revelación progresiva: cada género añade detalles a la promesa de Dios de una simiente que aplastará a la serpiente, un rey que reinará para siempre y un siervo que llevará el pecado de muchos.",
      },
      {
        type: "h3",
        text: "La Ley y la narrativa histórica",
      },
      {
        type: "p",
        text: "De Génesis a Deuteronomio se establecen la creación, el pecado, la elección, la redención del éxodo y la ley del pacto. De Josué a Ester se narran la tierra, el reino, el exilio y la restauración parcial de Israel, mostrando que las soluciones políticas no pueden sanar el corazón. Estos libros nos enseñan a esperar un profeta mayor que Moisés y un rey mayor que David.",
      },
      {
        type: "h3",
        text: "Sabiduría y adoración",
      },
      {
        type: "ul",
        items: [
          "Job lucha con el sufrimiento del inocente y nos prepara para un justo que sufre.",
          "Los Salmos le dan a la iglesia su libro de oración; Jesús y los apóstoles los citan constantemente.",
          "Proverbios y Eclesiastés enseñan el temor del Señor en la vida diaria debajo del sol.",
          "Cantares celebra el amor del pacto; muchos cristianos lo leen como alegoría de Cristo y su pueblo.",
        ],
      },
      {
        type: "h3",
        text: "Los Profetas",
      },
      {
        type: "p",
        text: "Los profetas mayores y menores llaman a Israel a volver a la fe del pacto, advierten a las naciones y esbozan un nuevo éxodo, un corazón nuevo y una nueva creación. Los protestantes los leen de manera cristocéntrica: no todo versículo es una predicción directa, pero el patrón de sufrimiento y gloria converge en Jesús (Lucas 24:25–27).",
      },
      {
        type: "h2",
        text: "Nuevo Testamento: cumplimiento y misión (27 libros)",
      },
      {
        type: "p",
        text: "Mateo, Marcos, Lucas y Juan son retratos complementarios de un solo Señor. Hechos muestra al Espíritu extendiendo el evangelio a través de toda barrera. De Romanos a Judas se aplica el evangelio a las iglesias, la ética y la enseñanza falsa. Apocalipsis descorre el velo del conflicto espiritual y garantiza la victoria final de Cristo.",
      },
      {
        type: "h2",
        text: "¿Y los libros adicionales de algunas Biblias?",
      },
      {
        type: "p",
        text: "Las Biblias católicas y ortodoxas incluyen Tobías, Judit, 1 y 2 Macabeos, Sabiduría, Eclesiástico (Sirácida), Baruc y secciones más largas de Ester y Daniel. Los reformadores conocían estos escritos judíos; Jerónimo colocó muchos de ellos en un apéndice. Algunas tradiciones protestantes los aprecian como documentos históricos y devocionales, pero niegan que tengan la misma autoridad que la Ley, los Profetas, los evangelios y las cartas de Pablo. La Confesión de Westminster y la Confesión Belga anclan explícitamente el canon en las Escrituras hebreas y griegas recibidas por la iglesia.",
      },
      {
        type: "h2",
        text: "Estrategia de lectura para protestantes",
      },
      {
        type: "ul",
        items: [
          "Comienza con Marcos o Juan y luego Romanos: el evangelio antes que el sistema.",
          "Lee los Salmos cada semana como lenguaje de oración, junto con cualquier plan.",
          "Alterna la historia del Antiguo Testamento con las epístolas para ver la promesa y su cumplimiento.",
          "Usa el lector en línea de Fe y Biblia para navegar por capítulos y enlazar con guías de estudio.",
          "Conversa sobre los pasajes difíciles en una iglesia que enseñe la Biblia: la lectura personal sirve a la adoración congregacional.",
        ],
      },
    ],
  },
  {
    pillar: "biblia",
    slug: "como-leer-la-biblia-para-principiantes",
    title: "Cómo leer la Biblia para principiantes",
    description:
      "Traducciones, contexto, oración, apuntes y rendición de cuentas en la iglesia: cómo leer las Escrituras como cristiano protestante sin ahogarte en culpa ni en malos métodos.",
    keywords:
      "cómo leer la Biblia para principiantes, consejos para leer la Biblia, estudio bíblico protestante, lectura inductiva de la Biblia",
    published: "2026-02-03",
    updated: "2026-11-09",
    readMinutes: 17,
    faq: [
      {
        q: "¿Cuál es la traducción más exacta?",
        a: "Las traducciones formales (Reina-Valera, LBLA, NBLA) tienden a lo literal; las dinámicas (NVI, NTV) priorizan la claridad. Muchos protestantes comparan dos versiones en los pasajes importantes.",
      },
      {
        q: "¿Cuánto debo leer cada día?",
        a: "La constancia vale más que la cantidad. Diez minutos enfocados cada día superan los maratones ocasionales de varias horas que no puedes sostener.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Si creciste en un ambiente católico, en una iglesia tradicional o sin fe, leer la Biblia como protestante puede parecerte nuevo: ningún magisterio te dice el significado de cada versículo, pero no estás solo. El Espíritu Santo, maestros fieles y dos mil años de comentarios te ayudan. Empieza con [Los 66 libros de la Biblia](/biblia/66-libros-de-la-biblia) y luego combina la lectura diaria con nuestro [plan de lectura bíblica en un año](/devocionales/plan-de-lectura-biblica-en-un-ano). Los protestantes afirman que los creyentes comunes pueden leer la Palabra de Dios porque es clara en lo necesario para la salvación (perspicuidad), no porque cada texto sea fácil.",
      },
      {
        type: "h2",
        text: "Elige una traducción confiable",
      },
      {
        type: "p",
        text: "La Biblia se escribió en hebreo, arameo y griego. Las versiones en español son ayudas, no reemplazos. La Reina-Valera, la LBLA y la NBLA priorizan una traducción palabra por palabra; la NVI y la NTV equilibran la exactitud con un lenguaje actual; la Reina-Valera 1909, de dominio público, es útil para la lectura gratuita y la memorización. Evita depender solo de paráfrasis como tu única dieta: comunican bien, pero no traducen con la precisión necesaria para el estudio.",
      },
      {
        type: "h2",
        text: "El ciclo protestante de lectura",
      },
      {
        type: "ul",
        items: [
          "Ora brevemente: pídele a Dios que te humille y te revele a Cristo (Salmo 119:18).",
          "Lee el pasaje una vez para captar la historia y otra vez para los detalles.",
          "Pregunta: autor, destinatarios, género y lugar en la historia de la redención.",
          "Cristo: ¿cómo señala este texto la necesidad, la promesa o el carácter de Jesús?",
          "Obedece: una respuesta concreta, como pedir perdón, animar a alguien o rechazar un pecado.",
          "Comparte: cuéntale a un amigo cristiano lo que Dios te enseñó esta semana.",
        ],
      },
      {
        type: "h2",
        text: "Herramientas que ayudan sin reemplazar las Escrituras",
      },
      {
        type: "p",
        text: "Una Biblia de estudio con introducciones a cada libro evita que los principiantes adivinen a ciegas. Las referencias cruzadas muestran cómo la Escritura interpreta la Escritura, un método protestante central desde la Reforma. Los comentarios (Matthew Henry, la serie Tyndale o los padres de la iglesia disponibles gratis en línea) vienen después de tu propia observación, no antes.",
      },
      {
        type: "h2",
        text: "Errores contra los que advierten los protestantes",
      },
      {
        type: "ul",
        items: [
          "Usar textos de prueba: arrancar un versículo de su contexto para ganar discusiones.",
          "Moralismo: tratar a los héroes bíblicos solo como ejemplos, no como pecadores salvados por gracia.",
          "Espiritualizar en exceso: ignorar el sentido histórico claro de la narrativa o de la ley.",
          "Iglesia en solitario: usar la lectura bíblica para evitar la comunión y a los maestros capacitados (Hebreos 10:25).",
        ],
      },
      {
        type: "h2",
        text: "Cuando te sientas estancado",
      },
      {
        type: "p",
        text: "Haz una lista de lo que sí entiendes, agradécele a Dios por ello y guarda las preguntas difíciles para tu pastor o tu grupo de estudio. Vuelve a los evangelios: el cuádruple testimonio sobre Jesús reorienta toda confusión. Leer la Biblia es un discipulado de maratón, no una desintoxicación de treinta días.",
      },
      {
        type: "h2",
        text: "Tu primer mes, paso a paso",
      },
      {
        type: "ul",
        items: [
          "Semana 1 — Marcos (la historia del evangelio a buen ritmo).",
          "Semana 2 — Génesis 1–3; Juan 1 (la creación y Cristo).",
          "Semana 3 — Efesios o Filipenses (cartas sobre la gracia).",
          "Semana 4 — Salmos 1, 23 y 91; comienza el plan de lectura bíblica en un año.",
        ],
      },
      {
        type: "h2",
        text: "Lee en línea capítulo por capítulo",
      },
      {
        type: "p",
        text: "Usa el lector de Fe y Biblia para leer el texto de la Reina-Valera 1909 sin la sobrecarga de una aplicación. Quienes buscan «cómo leer la Biblia para principiantes» suelen querer un siguiente paso claro: abre hoy Mateo 1 y mañana Mateo 2.",
      },
    ],
  },
  {
    pillar: "biblia",
    slug: "versiculos-biblicos-sobre-la-fortaleza",
    title: "Versículos bíblicos sobre la fortaleza y el valor",
    description:
      "Un estudio expositivo sobre la fortaleza en la debilidad, el poder de Dios en la aflicción y oraciones protestantes basadas en Isaías, los Salmos, Pablo y Josué.",
    keywords:
      "versículos de la Biblia sobre la fortaleza, versículos para tener valor, fortaleza en la debilidad, Filipenses 4:13 significado",
    published: "2026-02-05",
    updated: "2026-11-09",
    readMinutes: 18,
    faq: [
      {
        q: "¿Filipenses 4:13 promete éxito en cualquier meta?",
        a: "En su contexto, Pablo aprende a estar contento tanto en la necesidad como en la abundancia por medio de Cristo, que lo fortalece para soportar dificultades por el evangelio; no se trata de logros personales ilimitados.",
      },
      {
        q: "¿Cuáles son los mejores versículos de fortaleza para una enfermedad crónica?",
        a: "Muchos protestantes oran con Isaías 40:29–31, 2 Corintios 12:9–10 y Salmo 73:26 cuando el cuerpo se debilita.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "La cultura vende una fortaleza que nace de uno mismo. Las Escrituras definen la fortaleza como un don del pacto: Dios capacita a personas débiles para confiar, obedecer y perseverar. Esa distinción importa para los creyentes que se recuperan del agotamiento, de una enfermedad crónica o del cansancio en el ministerio.",
      },
      {
        type: "h2",
        text: "Fortaleza en la espera (Isaías 40:28–31)",
      },
      {
        type: "p",
        text: "El Creador nunca desfallece; «los que esperan a Jehová tendrán nuevas fuerzas». Esperar es esperanza activa, no un derecho pasivo. Las águilas, los corredores y los caminantes representan distintas etapas de la vida; todos reciben provisión de Dios, no del pensamiento positivo.",
      },
      {
        type: "h2",
        text: "Fortaleza en la misión (Josué 1:9; 2 Timoteo 1:7)",
      },
      {
        type: "p",
        text: "Josué guía a Israel hacia Canaán con el mandato repetido de esforzarse y ser valiente, porque la presencia de Dios va con él. Pablo le recuerda a Timoteo que Dios no nos ha dado «el espíritu de temor, sino el de fortaleza, y de amor, y de templanza» para testificar del evangelio bajo persecución.",
      },
      {
        type: "h2",
        text: "Fortaleza en la debilidad (2 Corintios 12:9–10)",
      },
      {
        type: "p",
        text: "El aguijón de Pablo enseña a los protestantes que las oraciones sin la respuesta esperada pueden ser negativas llenas de amor. «Mi potencia en la flaqueza se perfecciona», dice Cristo, para que la gloria descanse en el Redentor y no en el redimido.",
      },
      {
        type: "h2",
        text: "Versículos para orar y memorizar",
      },
      {
        type: "ul",
        items: [
          "Salmo 46:1 — «Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones».",
          "Salmo 27:1 — «Jehová es mi luz y mi salvación: ¿de quién temeré?».",
          "Efesios 6:10 — «Confortaos en el Señor, y en la potencia de su fortaleza».",
          "Isaías 41:10 — «No temas, que yo soy contigo».",
          "Nehemías 8:10 — «El gozo de Jehová es vuestra fortaleza».",
        ],
      },
      {
        type: "h2",
        text: "Del versículo a la oración",
      },
      {
        type: "p",
        text: "Devuélvele a Dios Sus propias palabras: «Prometiste fuerzas al cansado; estoy cansado; cumple Tu Palabra por amor de Tu nombre». Acompaña los versículos con descanso físico, atención médica y día de reposo: sabiduría integral, no magia con versículos.",
      },
      {
        type: "h2",
        text: "Búsquedas de fortaleza en tiempos difíciles",
      },
      {
        type: "p",
        text: "Las búsquedas de versículos sobre la fortaleza aumentan después de despidos, diagnósticos y tragedias nacionales. Isaías 41:10 y Josué 1:9 aparecen junto a Filipenses 4:13. Los pastores protestantes enseñan todo el párrafo de Filipenses 4 —consulta nuestro estudio sobre el significado de Filipenses 4:13— para que la fortaleza se entienda como perseverancia que Cristo hace posible, no como una teología de trofeos.",
      },
      {
        type: "h2",
        text: "Plan de lectura de siete días sobre la fortaleza",
      },
      {
        type: "ul",
        items: [
          "Día 1 — Deuteronomio 31:6; Josué 1:9",
          "Día 2 — Salmo 28:7–8",
          "Día 3 — Isaías 40:28–31",
          "Día 4 — 2 Corintios 12:9–10",
          "Día 5 — Efesios 6:10",
          "Día 6 — Filipenses 4:11–13",
          "Día 7 — Nehemías 8:10; adoración y descanso",
        ],
      },
      {
        type: "h2",
        text: "Cuando te sientes todo menos fuerte",
      },
      {
        type: "p",
        text: "David confesó que sus huesos se envejecieron (Salmo 32). Elías quiso morir debajo de un enebro. Tu debilidad es el telón de fondo donde Dios muestra Su fortaleza. Combina esta página con los versículos bíblicos sobre la ansiedad y la oración por sanidad y fortaleza cuando el cuerpo y la mente fallan a la vez.",
      },
    ],
  },
  bibleVersesAboutLoveArticle,
  ...famousVerseArticles,
];
