import type { ContentBlock } from "../articleTypes";

type Section = { h2: string; p: string };

function sections(pairs: Section[]): ContentBlock[] {
  return pairs.flatMap(({ h2, p }) => [
    { type: "h2" as const, text: h2 },
    { type: "p" as const, text: p },
  ]);
}

/** Slug-specific longform only — every heading and paragraph is unique to this URL. */
export const CHRISTIAN_LIVING_LONGFORM: Record<string, ContentBlock[]> = {
  "vida-familiar-cristiana": sections([
    {
      h2: "La prisa de la ciudad frente a Deuteronomio 6",
      p: "Los cristianos de hoy heredan el individualismo. El culto familiar contrarresta la autonomía que vende Hollywood con la pertenencia al pacto. Empieza donde estás, no donde las mamás de Instagram fingen estar.",
    },
    {
      h2: "Culto el viernes por la noche aunque se derrame el jugo",
      p: "Imagina el viernes a las 7 p. m.: celulares en una canasta, luces bajas, el adolescente suspira, el pequeño derrama el jugo. Aun así lees ocho versículos de Lucas. Eso cuenta. Los reformadores nunca prometieron un silencio refinado, solo una repetición fiel.",
    },
    {
      h2: "Cartas de embargo y oración honesta",
      p: "El estrés financiero divide a las parejas; el culto familiar no debe convertirse en una actuación que niega las cartas de embargo. Ora con honestidad por las cuentas. Los diáconos existen para eso. Los hijos aprenden la fe cuando los padres lloran sin maldecir a Dios.",
    },
    {
      h2: "Liturgia bilingüe en hogares coreanos e hispanos",
      p: "Las familias inmigrantes entretejen liturgia en español e inglés; los hogares coreanos memorizan Westminster en dos idiomas. Imponer un solo idioma hiere a los santos. La hospitalidad incluye paciencia con el idioma.",
    },
    {
      h2: "Cuando los ancianos deben entrar al hogar",
      p: "La disciplina de la iglesia llega a los hogares cuando la pornografía o los golpes se esconden tras las puertas. Los ancianos visitan. Los hijos aprenden que su seguridad importa. El evangelio protege los cuerpos.",
    },
    {
      h2: "Las cocinas del nido vacío siguen recibiendo el evangelio",
      p: "La etapa del nido vacío deja cocinas silenciosas; programa una cena mensual con los hijos adultos. La fe de los abuelos sobrevive a la carrera profesional. Cuenta las historias de la provisión pasada de Dios antes de que la demencia robe los detalles.",
    },
    {
      h2: "Listas de oración en el refrigerador",
      p: "Escribe los motivos de oración en el refrigerador. Tacha las respuestas con marcadores de colores. Los niños ven que Dios escucha.",
    },
    {
      h2: "Bendiciones de diez segundos para padres solos",
      p: "El agotamiento de una madre o un padre solo no es fracaso. Una bendición de diez segundos en la puerta vale más que la culpa por saltarse el himno.",
    },
    {
      h2: "Mediación navideña entre hermanos",
      p: "Los hermanos adultos convierten la Navidad en un arma: busquen mediación antes de diciembre. Turnen con justicia quién recibe a la familia.",
    },
    {
      h2: "Fe de maratón en hogares comunes",
      p: "La vida familiar es una obediencia de maratón, no una perfección de Pinterest.",
    },
  ]),
  "crecer-en-la-fe-en-tiempos-dificiles": sections([
    {
      h2: "Edwards y Lewis conocieron pozos secos",
      p: "Los pozos secos marcan épocas enteras en las biografías cristianas. Edwards sintió frialdad; Lewis cuidó a su esposa moribunda. No estás defectuoso: eres humano.",
    },
    {
      h2: "Registra la gracia sin negar el dolor",
      p: "Haz un inventario de bendiciones sin negar el dolor: anota diez evidencias de gracia aunque tus sentimientos pongan los ojos en blanco.",
    },
    {
      h2: "Canta cuando los afectos se congelan",
      p: "La música pasa por encima de los afectos congelados. Canta mal si hace falta.",
    },
    {
      h2: "El mismo parque, esperanza de temporada",
      p: "La naturaleza predica: camina por el mismo parque cada semana; nota cómo el cambio de las estaciones refleja la resurrección.",
    },
    {
      h2: "El ayuno como dependencia",
      p: "El ayuno declara tu dependencia cuando la despensa se burla de ti.",
    },
    {
      h2: "Toma prestadas las quejas de los salmos",
      p: "Memoriza salmos de lamento hasta que tus quejas se conviertan en oración.",
    },
    {
      h2: "Grupos pequeños que permiten decir «odio esto»",
      p: "La positividad tóxica en los grupos pequeños silencia a quienes sufren; busca un amigo que te permita decir «odio esto» y luego guarde silencio contigo.",
    },
    {
      h2: "La insulina no es incredulidad",
      p: "La medicación no es ateísmo; la insulina no es incredulidad.",
    },
    {
      h2: "La Santa Cena cuando no sabe a nada",
      p: "Vuelve cada semana a la Santa Cena aunque no sientas nada: Cristo te encuentra allí de manera objetiva.",
    },
    {
      h2: "Espinas que permanecen",
      p: "A veces las temporadas difíciles terminan; a veces las espinas permanecen. Ambas cosas enseñan que Cristo basta.",
    },
  ]),
  "sabiduria-biblica-para-las-relaciones": sections([
    {
      h2: "Solo entre mil amigos de Facebook",
      p: "La epidemia de soledad alcanza a miembros de iglesia con mil amigos en Facebook. Comprométete a cultivar cada año dos amistades cara a cara.",
    },
    {
      h2: "Acuerdos por escrito entre compañeros de cuarto",
      p: "Los compañeros de cuarto necesitan un acuerdo de convivencia sobre cuentas, visitas y horas de silencio, firmado antes de mudarse.",
    },
    {
      h2: "Escuchar cada trimestre en el trabajo",
      p: "La evangelización en el trabajo escucha durante meses antes de proclamar.",
    },
    {
      h2: "Rendición de cuentas en las apps de citas",
      p: "Las aplicaciones de citas requieren compañeros de rendición de cuentas que revisen capturas de los perfiles.",
    },
    {
      h2: "Confidencialidad con amigos comprometidos",
      p: "Los padrinos de boda se comprometen a la confidencialidad cuando aconsejan a amigos comprometidos.",
    },
    {
      h2: "Pleitos por cercas y mediadores",
      p: "Los pleitos entre vecinos por las cercas arruinan el testimonio; un mediador sale barato comparado con una demanda.",
    },
    {
      h2: "Llevar a inmigrantes a sus trámites",
      p: "Los vecinos inmigrantes necesitan que alguien los lleve a hacer trámites; las relaciones van antes que los folletos.",
    },
    {
      h2: "Perdona a compañeros de trabajo sin esperar ascensos",
      p: "Perdona a tus compañeros de trabajo sin esperar que la amistad te traiga un ascenso.",
    },
    {
      h2: "Bloquea a los troles sin cobardía",
      p: "Bloquea a los troles; el silencio no es cobardía.",
    },
    {
      h2: "Presupuesta horas para las relaciones",
      p: "Las relaciones cuestan tiempo: presupuesta horas como presupuestas dinero.",
    },
  ]),
  "discipulado-en-la-vida-diaria": sections([
    {
      h2: "Oración con la alarma del lunes",
      p: "La adoración del lunes empieza con una oración al sonar la alarma.",
    },
    {
      h2: "Caminata de almuerzo sin pódcasts",
      p: "De vez en cuando, camina en tu hora de almuerzo sin pódcasts: observa el mundo que Dios ama.",
    },
    {
      h2: "Reportes de gastos honestos",
      p: "La honestidad en los reportes de gastos agrada más al Señor que un diezmo impresionante financiado con bolígrafos robados.",
    },
    {
      h2: "Ética sindical sin bandos automáticos",
      p: "Las huelgas sindicales plantean preguntas éticas; ora por sabiduría en lugar de tomar partido automáticamente.",
    },
    {
      h2: "Profundidad trimestral en una obra de caridad",
      p: "Sirve como voluntario cada trimestre en la misma obra de caridad para ganar profundidad.",
    },
    {
      h2: "Ventas de garaje para las misiones",
      p: "Haz cada año una revisión de tus pertenencias; las ventas de garaje pueden financiar misiones.",
    },
    {
      h2: "Una sola pasada de noticias al día",
      p: "Lee las noticias una vez al día; la indignación no es fruto del Espíritu.",
    },
    {
      h2: "La siesta del día de reposo como regalo",
      p: "Las siestas de la tarde del día de reposo son un regalo, no pereza.",
    },
    {
      h2: "Examen de la noche",
      p: "Examen de la noche: ¿dónde vi a Cristo hoy?",
    },
    {
      h2: "Dormir como discipulado",
      p: "Duerme ocho horas: el agotamiento no predica ningún evangelio.",
    },
  ]),
  "matrimonio-cristiano-principios-biblicos": sections([
    {
      h2: "Pospón la boda cuando ondean banderas rojas",
      p: "El compromiso se alarga cuando aparecen señales de alerta; la valentía pospone bodas.",
    },
    {
      h2: "El ensayo es pastoral",
      p: "El ensayo de la ceremonia es un momento pastoral, no una producción de espectáculo.",
    },
    {
      h2: "Reuniones de presupuesto con café",
      p: "Reuniones mensuales de presupuesto con café, no acusaciones a medianoche.",
    },
    {
      h2: "Límites con los suegros por escrito",
      p: "Pongan por escrito, y firmen si hace falta, los límites con los suegros.",
    },
    {
      h2: "Fertilidad sin clichés de milagros",
      p: "Las luchas de fertilidad necesitan la oración de la iglesia sin promesas de milagro cada domingo.",
    },
    {
      h2: "Ponerles nombre a los hijos perdidos",
      p: "El duelo por un aborto espontáneo requiere ponerles nombre a los hijos perdidos.",
    },
    {
      h2: "Software de rendición de cuentas",
      p: "El software de rendición de cuentas contra la pornografía es innegociable en muchos procesos de recuperación.",
    },
    {
      h2: "Tomados de la mano en el hospital",
      p: "Las parejas mayores se toman de la mano en el hospital; el pacto se hace visible.",
    },
    {
      h2: "Consejos de ancianos sobre causas de divorcio",
      p: "Las causas de divorcio requieren un consejo de ancianos, no opiniones de internet.",
    },
    {
      h2: "Segundas nupcias y la memoria de los hijos",
      p: "Un nuevo matrimonio honra el pasado sin borrar a los hijos.",
    },
  ]),
  "fe-y-salud-mental": sections([
    {
      h2: "Líneas de crisis pegadas en los baños de la iglesia",
      p: "Las líneas de prevención del suicidio salvan vidas (988 en EE. UU., o la línea de tu país): pega el número en los baños de la iglesia.",
    },
    {
      h2: "Lista de terapeutas en el vestíbulo",
      p: "Un directorio de terapeutas en el vestíbulo de la iglesia reduce el estigma.",
    },
    {
      h2: "Antidepresivos y oración juntos",
      p: "La oración y los antidepresivos cooperan.",
    },
    {
      h2: "Años sabáticos pastorales contra el agotamiento",
      p: "Los pastores agotados necesitan descansos sabáticos, no aplausos.",
    },
    {
      h2: "Noches para padres sobre la ansiedad adolescente",
      p: "La epidemia de ansiedad adolescente requiere noches de capacitación para padres.",
    },
    {
      h2: "Ansiedad generalizada frente a la convicción del Espíritu Santo",
      p: "Distinguir el trastorno de ansiedad generalizada de la convicción de pecado requiere un discernimiento capacitado.",
    },
    {
      h2: "Psiquiatría ante las alucinaciones",
      p: "Las alucinaciones necesitan atención psiquiátrica urgente.",
    },
    {
      h2: "Grupos mensuales para sobrevivientes del suicidio",
      p: "Los grupos de apoyo para quienes perdieron a alguien por suicidio se reúnen cada mes.",
    },
    {
      h2: "Tareas de terapia más versículos",
      p: "Memoriza la Escritura junto con las tareas de la terapia.",
    },
    {
      h2: "Cristo conoce el cerebro y el alma",
      p: "Esperanza: Cristo entiende el cerebro y el alma.",
    },
  ]),
  "ensenar-la-biblia-a-los-ninos-en-casa": sections([
    {
      h2: "Deja que los pequeños se muevan",
      p: "Los pequeños se mueven: déjalos.",
    },
    {
      h2: "Dramatiza parábolas con toallas",
      p: "Los niños de primaria dramatizan parábolas con toallas y linternas.",
    },
    {
      h2: "Celebra las preguntas de los adolescentes",
      p: "Los adolescentes lo cuestionan todo: celebra sus preguntas.",
    },
    {
      h2: "Helado por el esfuerzo de memorizar",
      p: "Las tablas premian la memorización de la Escritura con helado, no solo con dinero.",
    },
    {
      h2: "Catecismo con los abuelos por videollamada",
      p: "Los abuelos enseñan el catecismo por videollamada.",
    },
    {
      h2: "La escuela bíblica de vacaciones refuerza a los padres",
      p: "La escuela bíblica de vacaciones de la iglesia refuerza el verano; no reemplaza a los padres.",
    },
    {
      h2: "Música clásica durante las tareas",
      p: "La música clásica durante las tareas cultiva la atención.",
    },
    {
      h2: "Videojuegos de disparos y conversaciones sobre el mal",
      p: "Limita los videojuegos de disparos; habla del mal desde la Biblia cuando llegan las noticias.",
    },
    {
      h2: "Paquetes universitarios con Salmos",
      p: "Los paquetes para los hijos en la universidad incluyen Salmos.",
    },
    {
      h2: "Pide perdón por una religión dura",
      p: "Los hijos adultos agradecen que les pidas perdón por una religión dura.",
    },
  ]),
  "versiculos-biblicos-sobre-el-perdon": sections([
    {
      h2: "Salmo 51 antes de confrontar",
      p: "Ora el Salmo 51 antes de confrontar a otros.",
    },
    {
      h2: "Cartas sin enviar a quien te hizo daño",
      p: "Escribe una carta que no enviarás a tu agresor y entrega la amargura a Dios.",
    },
    {
      h2: "Santa Cena cuando termina el pleito",
      p: "Celebren la Santa Cena cuando termine un pleito familiar.",
    },
    {
      h2: "Los años de José hasta el reencuentro",
      p: "El reencuentro de José tomó años: no hay arreglo rápido de calendario.",
    },
    {
      h2: "La hipérbole de setenta veces siete",
      p: "El «setenta veces siete» de Jesús es una hipérbole contra las calculadoras.",
    },
    {
      h2: "Los ancianos median en las divisiones",
      p: "Mediación de los ancianos ante divisiones en la iglesia.",
    },
    {
      h2: "Políticos sin confianza ingenua",
      p: "Perdona a los políticos de tu país sin confiar ingenuamente.",
    },
    {
      h2: "Conversaciones sobre préstamos con aval",
      p: "Conversaciones de perdón cuando avalaste un préstamo estudiantil que no se pagó.",
    },
    {
      h2: "Reencuentros de adoptados con cuidado",
      p: "Los adoptados adultos se reencuentran con su familia biológica con cuidado.",
    },
    {
      h2: "La escala del perdón divino",
      p: "Dios te perdonó a un costo infinito: recuerda la escala.",
    },
  ]),
  "versiculos-biblicos-para-el-duelo": sections([
    {
      h2: "Los funerales señalan a Jesús",
      p: "Los sermones fúnebres señalan a Jesús; no glorifican al difunto como salvador.",
    },
    {
      h2: "Viento junto a la tumba",
      p: "El viento junto a la tumba recuerda que el aliento es un regalo.",
    },
    {
      h2: "Cenas de aniversario para viudas",
      p: "Cenas en las fechas de aniversario para las viudas.",
    },
    {
      h2: "Dibujos de los niños para el memorial",
      p: "Los niños dibujan al ser querido fallecido para un muro conmemorativo.",
    },
    {
      h2: "Nunca compares el tamaño del duelo",
      p: "Evita comparar pérdidas.",
    },
    {
      h2: "Alianza entre cuidados paliativos y pastores",
      p: "Los capellanes de cuidados paliativos trabajan junto a los pastores.",
    },
    {
      h2: "Grupos de ocho semanas por pérdidas repentinas",
      p: "Grupos de apoyo de ocho semanas para pérdidas repentinas.",
    },
    {
      h2: "Tarjetas de bolsillo con la Escritura",
      p: "Textos de la Escritura en tarjetas que los dolientes llevan en el bolsillo.",
    },
    {
      h2: "Cultos de lamento en Semana Santa",
      p: "Los cultos de lamento en Semana Santa siguen el modelo del Viernes Santo.",
    },
    {
      h2: "Lágrimas antes de apresurar la Pascua",
      p: "Esperanza de la resurrección sin borrar las lágrimas.",
    },
  ]),
  "versiculos-biblicos-sobre-el-matrimonio": sections([
    {
      h2: "Sermón sobre el pacto antes del beso",
      p: "Los sermones de boda explican el pacto antes del beso.",
    },
    {
      h2: "Votos después de estudiar la Escritura",
      p: "Votos escritos personalmente después de estudiar la Escritura.",
    },
    {
      h2: "Mentores mensuales durante el compromiso",
      p: "Los mentores de compromiso se reúnen con la pareja cada mes.",
    },
    {
      h2: "Cantares en la clase prematrimonial",
      p: "Cantares leído con madurez en la clase prematrimonial.",
    },
    {
      h2: "Finanzas antes de los anillos",
      p: "Transparencia financiera antes de los anillos.",
    },
    {
      h2: "Pureza con rendición de cuentas",
      p: "Compromisos de pureza con rendición de cuentas.",
    },
    {
      h2: "Hablar pronto de los hijos en parejas de distinta fe",
      p: "Las parejas de distinta fe hablan de los hijos antes de pagar el salón.",
    },
    {
      h2: "Releer Efesios 5 cada año",
      p: "Relean Efesios 5 en cada aniversario.",
    },
    {
      h2: "Colosenses 3 antes de dormir",
      p: "Lean los versículos sobre conflictos de Colosenses 3 antes de acostarse.",
    },
    {
      h2: "Los vecinos observan tu matrimonio",
      p: "El amor muestra a Cristo a los vecinos que observan tu matrimonio.",
    },
  ]),
};
