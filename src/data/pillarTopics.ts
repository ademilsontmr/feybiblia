import type { PillarId } from "@/lib/pillars";

export type PillarTopic = {
  id: string;
  title: string;
  description: string;
  /** Article slugs within this pillar */
  articleSlugs: string[];
};

export const PILLAR_TOPICS: Record<PillarId, PillarTopic[]> = {
  biblia: [
    {
      id: "canon-reading",
      title: "El canon y cómo leer la Biblia",
      description: "La Biblia protestante de 66 libros, las traducciones y hábitos para quienes comienzan a leerla.",
      articleSlugs: [
        "66-libros-de-la-biblia",
        "como-leer-la-biblia-para-principiantes",
        "versiculos-biblicos-sobre-la-fortaleza",
        "salmo-91-significado",
        "salmo-121-significado",
        "versiculos-biblicos-sobre-las-promesas-de-dios",
        "versiculos-biblicos-sobre-el-amor",
        "versiculos-biblicos-sobre-la-esperanza",
        "versiculos-biblicos-para-la-ansiedad",
        "versiculos-biblicos-de-sanidad",
      ],
    },
    {
      id: "famous-verses",
      title: "Los versículos más buscados, explicados",
      description: "Los versículos más conocidos leídos en su contexto: Juan 3:16, Jeremías 29:11, Isaías 41:10 y muchos más.",
      articleSlugs: [
        "juan-3-16-significado",
        "jeremias-29-11-significado",
        "isaias-41-10-significado",
        "filipenses-4-6-7-significado",
        "juan-10-10-significado",
        "salmo-91-significado",
        "proverbios-3-5-6-significado",
        "josue-1-9-significado",
        "romanos-8-28-significado",
        "isaias-40-31-significado",
        "mateo-6-33-significado",
        "salmo-46-10-significado",
        "juan-14-6-significado",
        "2-timoteo-1-7-significado",
        "mateo-11-28-30-significado",
        "hebreos-11-1-significado",
        "romanos-12-2-significado",
        "filipenses-4-19-significado",
      ],
    },
    {
      id: "great-chapters",
      title: "Grandes capítulos de la Biblia",
      description: "El capítulo del amor, la mujer de Proverbios 31, todo tiene su tiempo, los Salmos 139, 27, 51 y 35, e Isaías 53.",
      articleSlugs: [
        "1-corintios-13-significado",
        "la-mujer-de-proverbios-31",
        "eclesiastes-3-significado",
        "salmo-139-significado",
        "salmo-27-significado",
        "salmo-51-significado",
        "salmo-35-significado",
        "isaias-53-significado",
      ],
    },
    {
      id: "verses-by-topic",
      title: "Versículos de la Biblia por tema",
      description: "Ánimo, paz, fe, amistad, consuelo ante la muerte y versículos fáciles para niños.",
      articleSlugs: [
        "versiculos-biblicos-de-animo",
        "versiculos-biblicos-sobre-la-paz",
        "versiculos-biblicos-sobre-la-fe",
        "versiculos-biblicos-sobre-la-amistad",
        "versiculos-biblicos-sobre-la-muerte-y-el-cielo",
        "versiculos-biblicos-para-ninos",
        "versiculos-biblicos-cortos",
        "versiculos-biblicos-de-gratitud",
        "versiculos-biblicos-sobre-el-miedo",
        "versiculos-biblicos-para-mujeres",
      ],
    },
    {
      id: "occasions",
      title: "Versículos para ocasiones especiales",
      description: "La Escritura para cumpleaños, bodas, graduaciones y cada mañana: gratis para imprimir y compartir.",
      articleSlugs: ["versiculos-biblicos-de-cumpleanos", "versiculos-biblicos-para-bodas", "versiculos-biblicos-de-buenos-dias", "versiculos-biblicos-de-graduacion"],
    },
    {
      id: "trusting-scripture",
      title: "Qué es la Biblia y por qué confiar en ella",
      description: "Respuestas claras para quienes llegan por primera vez y para escépticos: qué es la Escritura y cómo sabemos que es confiable.",
      articleSlugs: ["que-es-la-biblia", "es-confiable-la-biblia", "66-libros-de-la-biblia"],
    },
    {
      id: "christmas",
      title: "Navidad, Adviento y año nuevo",
      description: "Las profecías y los relatos del nacimiento de Cristo, y las promesas bíblicas para despedir el año y empezar 2027.",
      articleSlugs: ["versiculos-biblicos-de-navidad", "versiculos-de-ano-nuevo", "juan-3-16-significado", "isaias-41-10-significado"],
    },
  ],
  oraciones: [
    {
      id: "learn-to-pray",
      title: "Aprender a orar",
      description: "Cómo orar, la Oración de la Serenidad y oraciones breves para las comidas y antes de dormir.",
      articleSlugs: ["como-orar", "oracion-de-la-serenidad", "oracion-para-bendecir-los-alimentos", "oracion-antes-de-dormir", "padre-nuestro-significado"],
    },
    {
      id: "healing",
      title: "Oraciones por sanidad",
      description: "Oraciones basadas en la Escritura cuando el cuerpo, la mente o la comunidad necesitan la mano restauradora de Dios.",
      articleSlugs: [
        "oracion-por-sanidad-y-fortaleza",
        "padre-nuestro-significado",
        "oraciones-para-fortalecer-la-fe",
        "oracion-para-dormir-en-paz",
      ],
    },
    {
      id: "protection",
      title: "Oraciones de protección",
      description: "Pide a Dios refugio, sabiduría y armadura espiritual para ti y tu familia.",
      articleSlugs: [
        "oracion-de-proteccion",
        "padre-nuestro-significado",
        "oracion-para-dormir-en-paz",
      ],
    },
    {
      id: "family",
      title: "Oraciones por la familia",
      description: "Intercede por tu cónyuge, tus hijos, tus padres y la unidad de un hogar centrado en Cristo.",
      articleSlugs: [
        "oracion-por-la-unidad-familiar",
        "oracion-de-la-manana-para-empezar-el-dia",
        "oracion-de-proteccion",
        "padre-nuestro-significado",
      ],
    },
    {
      id: "anxiety",
      title: "Oraciones para la ansiedad y la paz",
      description: "Modelos bíblicos para la preocupación, el pánico y las noches sin dormir: la verdad por encima del miedo.",
      articleSlugs: [
        "oracion-para-la-ansiedad-y-la-paz",
        "oracion-para-dormir-en-paz",
        "oracion-de-la-manana-para-empezar-el-dia",
        "oraciones-para-fortalecer-la-fe",
      ],
    },
    {
      id: "stewardship",
      title: "Mayordomía y necesidades diarias",
      description: "Dinero, trabajo y contentamiento: oraciones inspiradas en Mateo 6 y Proverbios.",
      articleSlugs: [
        "oracion-por-las-finanzas",
        "oracion-de-gratitud-y-accion-de-gracias",
        "oracion-de-la-manana-para-empezar-el-dia",
      ],
    },
    {
      id: "gratitude",
      title: "Oraciones de gratitud",
      description: "Oraciones de acción de gracias que combaten el sentido de derecho y profundizan el gozo en Cristo.",
      articleSlugs: [
        "oracion-de-gratitud-y-accion-de-gracias",
        "oracion-de-ano-nuevo",
        "padre-nuestro-significado",
        "oracion-de-la-manana-para-empezar-el-dia",
        "oracion-por-la-unidad-familiar",
      ],
    },
    {
      id: "faith",
      title: "Fortalecer la fe",
      description: "Cuando la fe se siente débil: peticiones arraigadas en las promesas de Dios, no en el desempeño.",
      articleSlugs: [
        "oraciones-para-fortalecer-la-fe",
        "padre-nuestro-significado",
        "oracion-por-sanidad-y-fortaleza",
        "oracion-para-la-ansiedad-y-la-paz",
      ],
    },
  ],
  devocionales: [
    {
      id: "daily",
      title: "Reflexiones diarias",
      description: "Ritmos breves y fáciles de repetir: un pasaje, una oración, un paso de obediencia.",
      articleSlugs: [
        "guia-del-versiculo-diario",
        "versiculo-biblico-del-dia",
        "versiculo-aleatorio-vs-versiculo-diario",
        "habito-de-versiculo-diario",
        "devocional-de-la-noche",
        "reflexiones-diarias-de-la-biblia",
        "mensajes-biblicos-semanales-para-la-vida",
      ],
    },
    {
      id: "plans",
      title: "Planes de lectura",
      description: "Calendarios de lectura de la Escritura para todo el año y por temporadas, para conocer la Biblia completa.",
      articleSlugs: [
        "plan-de-lectura-de-adviento",
        "plan-de-lectura-biblica-2027",
        "devocional-diario-2027",
        "plan-de-lectura-biblica-en-un-ano",
        "devocional-nuevo-testamento-90-dias",
        "habito-de-versiculo-diario",
        "devocional-de-la-noche",
      ],
    },
    {
      id: "messages",
      title: "Mensajes bíblicos",
      description: "Temas centrados en el evangelio para cada día de la semana: esperanza, santidad y el fruto del Espíritu.",
      articleSlugs: ["mensajes-biblicos-semanales-para-la-vida"],
    },
  ],
  "estudio-biblico": [
    {
      id: "book",
      title: "Estudio por libros",
      description: "Bosquejos, contexto y temas de libros bíblicos completos.",
      articleSlugs: [
        "estudio-del-evangelio-de-juan",
        "como-estudiar-la-biblia-por-libros",
        "metodo-de-estudio-biblico-capitulo-por-capitulo",
        "guia-de-personajes-biblicos",
      ],
    },
    {
      id: "chapter",
      title: "Estudio por capítulos",
      description: "Observación, interpretación y aplicación, un capítulo a la vez.",
      articleSlugs: [
        "metodo-de-estudio-biblico-capitulo-por-capitulo",
        "como-estudiar-un-pasaje-biblico",
        "como-estudiar-la-biblia-por-libros",
      ],
    },
    {
      id: "character",
      title: "Personajes bíblicos",
      description: "Fe y fracaso en las vidas que Dios usó a lo largo de la historia de la redención.",
      articleSlugs: [
        "guia-de-personajes-biblicos",
        "estudio-del-evangelio-de-juan",
        "estudio-biblico-por-temas",
      ],
    },
    {
      id: "passage",
      title: "Estudios de pasajes",
      description: "Profundiza en un solo párrafo con su contexto, referencias cruzadas y un enfoque centrado en Cristo.",
      articleSlugs: [
        "como-estudiar-un-pasaje-biblico",
        "que-es-sola-scriptura",
        "filipenses-4-13-significado",
        "salmo-23-significado",
        "armadura-de-dios-efesios-6",
      ],
    },
    {
      id: "theme",
      title: "Estudios por temas",
      description: "Sigue una doctrina o una virtud a lo largo del canon protestante.",
      articleSlugs: [
        "estudio-del-fruto-del-espiritu",
        "estudio-biblico-por-temas",
        "que-es-sola-scriptura",
        "filipenses-4-13-significado",
      ],
    },
    {
      id: "big-questions",
      title: "Grandes preguntas sobre Dios",
      description: "Las preguntas de fe más buscadas (la existencia de Dios y la divinidad de Cristo), respondidas desde la Escritura.",
      articleSlugs: ["existe-dios", "es-jesus-dios"],
    },
    {
      id: "great-passages",
      title: "Grandes pasajes",
      description: "Los Diez Mandamientos y las Bienaventuranzas explicados línea por línea.",
      articleSlugs: ["los-diez-mandamientos", "las-bienaventuranzas", "la-gran-comision"],
    },
  ],
  protestantismo: [
    {
      id: "basic-doctrines",
      title: "Doctrinas cristianas básicas",
      description: "La Trinidad, el Espíritu Santo, el bautismo, el cielo y los últimos tiempos desde una perspectiva protestante.",
      articleSlugs: ["el-camino-de-romanos-a-la-salvacion", "que-es-la-trinidad", "quien-es-el-espiritu-santo", "que-es-el-bautismo", "que-es-el-cielo", "el-rapto-y-los-ultimos-tiempos"],
    },
    {
      id: "reformation",
      title: "Historia de la Reforma",
      description: "De Wittenberg a la iglesia actual: por qué los protestantes siguen diciendo Sola Scriptura.",
      articleSlugs: [
        "quien-fundo-el-protestantismo",
        "martin-lutero-cronologia-de-la-reforma",
        "historia-de-la-reforma-protestante",
      ],
    },
    {
      id: "denominations",
      title: "Denominaciones",
      description: "Luteranos, reformados, bautistas, anglicanos, pentecostales: rasgos en común y diferencias.",
      articleSlugs: [
        "principales-denominaciones-protestantes",
        "iglesia-luterana-explicada",
        "iglesia-bautista-explicada",
        "iglesia-pentecostal-explicada",
        "diferencias-entre-bautistas-metodistas-y-luteranos",
      ],
    },
    {
      id: "doctrine",
      title: "Doctrinas fundamentales",
      description: "La Escritura, la gracia, la fe, Cristo, la iglesia y las últimas cosas en la confesión protestante.",
      articleSlugs: [
        "las-cinco-solas",
        "doctrinas-protestantes-fundamentales",
        "que-es-el-protestantismo",
        "que-es-el-evangelio",
        "calvinismo-vs-arminianismo",
        "diferencias-entre-protestantes-y-catolicos",
      ],
    },
    {
      id: "reformers",
      title: "Reformadores y líderes",
      description: "Lutero, Calvino, Zuinglio, Knox y las mujeres y los laicos que extendieron el fuego de la Reforma.",
      articleSlugs: ["quien-fundo-el-protestantismo", "lideres-de-la-reforma-ademas-de-lutero", "martin-lutero-cronologia-de-la-reforma"],
    },
  ],
  "vida-cristiana": [
    {
      id: "what-bible-says",
      title: "Qué dice la Biblia sobre…",
      description: "Tatuajes, divorcio, alcohol y diezmo: lo que enseña la Escritura y en qué difieren los protestantes.",
      articleSlugs: [
        "que-dice-la-biblia-sobre-los-tatuajes",
        "que-dice-la-biblia-sobre-el-divorcio",
        "que-dice-la-biblia-sobre-el-alcohol",
        "que-dice-la-biblia-sobre-el-diezmo",
      ],
    },
    {
      id: "family",
      title: "Vida familiar",
      description: "Adoración en el hogar, límites sanos y fidelidad de generación en generación.",
      articleSlugs: [
        "vida-familiar-cristiana",
        "ensenar-la-biblia-a-los-ninos-en-casa",
        "matrimonio-cristiano-principios-biblicos",
        "discipulado-en-la-vida-diaria",
      ],
    },
    {
      id: "marriage",
      title: "Matrimonio",
      description: "Amor de pacto, perdón y roles bajo Cristo, no según el ánimo de la cultura.",
      articleSlugs: ["matrimonio-cristiano-principios-biblicos", "versiculos-biblicos-sobre-el-matrimonio"],
    },
    {
      id: "faith",
      title: "Crecer en la fe",
      description: "Dudas, temporadas de sequía espiritual y hábitos que te mantienen cerca de los medios de gracia.",
      articleSlugs: ["crecer-en-la-fe-en-tiempos-dificiles", "ayuno-de-daniel", "fe-y-salud-mental", "por-que-dios-permite-el-sufrimiento"],
    },
    {
      id: "relationships",
      title: "Relaciones",
      description: "Amistad, perdón, límites y hablar la verdad en amor.",
      articleSlugs: [
        "sabiduria-biblica-para-las-relaciones",
        "versiculos-biblicos-sobre-el-perdon",
        "versiculos-biblicos-para-el-duelo",
      ],
    },
    {
      id: "teaching",
      title: "Enseñanza y discipulado",
      description: "Acompañar a otros y dejarse acompañar en la vida de la iglesia local.",
      articleSlugs: ["discipulado-en-la-vida-diaria"],
    },
    {
      id: "life",
      title: "Vida cristiana cotidiana",
      description: "Trabajo, dinero, descanso y santidad cotidiana en una época de distracciones.",
      articleSlugs: ["discipulado-en-la-vida-diaria", "fe-y-salud-mental"],
    },
  ],
};

export function topicForArticle(pillar: PillarId, slug: string): PillarTopic | undefined {
  return PILLAR_TOPICS[pillar]?.find((t) => t.articleSlugs.includes(slug));
}
