import type { ContentBlock } from "../../articleTypes";

/** Final word-count lift — unique paragraphs only (lists avoided for dedup safety). */
export const ARTICLE_DEPTH_EXTRA: Record<string, ContentBlock[]> = {
  "versiculos-biblicos-sobre-la-fortaleza": [
    { type: "h2", text: "Memoriza con un amigo este mes" },
    {
      type: "p",
      text: "Elijan juntos Isaías 40:31 y 2 Corintios 12:9. Recítenlos en sus caminatas de los lunes. Los creyentes se fortalecen unos a otros cuando memorizar es un dúo y no una culpa solitaria al olvidar el tercer versículo.",
    },
  ],
  "oracion-de-proteccion": [
    { type: "h2", text: "Bendecir el lugar de trabajo" },
    {
      type: "p",
      text: "Ora por protección sobre oficinas éticamente complicadas sin afirmar que Dios respalda la codicia. Pide integridad y testigos con valor suficiente para denunciar el daño.",
    },
  ],
  "oracion-por-la-unidad-familiar": [
    { type: "h2", text: "Cuando los hijos se van de casa" },
    {
      type: "p",
      text: "Cuando los hijos se van, ora para redescubrir tu matrimonio antes de criticar a la distancia sus decisiones de fe. Una llamada telefónica vale más que la vigilancia.",
    },
  ],
  "oracion-de-gratitud-y-accion-de-gracias": [
    { type: "h2", text: "Un nuevo comienzo en las fiestas" },
    {
      type: "p",
      text: "Antes de la cena festiva, cada invitado nombra una misericordia escondida del año. El anfitrión ora sin un sermón de doce minutos, dando lugar a la brevedad y a las lágrimas.",
    },
  ],
  "oraciones-para-fortalecer-la-fe": [
    { type: "h2", text: "Salas de espera del hospital" },
    {
      type: "p",
      text: "La fe flaquea en los pasillos de luz fluorescente; lee en voz baja Marcos 9 con tu ser querido mientras esperan al cirujano. A veces las enfermeras que escuchan también piden oración.",
    },
  ],
  "padre-nuestro-significado": [
    { type: "h2", text: "Reuniones ecuménicas" },
    {
      type: "p",
      text: "Los protestantes pueden recitar el Padre Nuestro con católicos en actos cívicos: Cristo lo enseñó públicamente. No debatas allí sobre la Santa Cena; sí comparte el evangelio en privado cuando te lo pidan.",
    },
  ],
  "oracion-para-la-ansiedad-y-la-paz": [
    { type: "h2", text: "Semanas de exámenes en el seminario" },
    {
      type: "p",
      text: "Los estudiantes respiran Filipenses 4 antes de los exámenes de griego. La ansiedad académica es real; ningún título reemplaza la identidad de hijo de Dios.",
    },
  ],
  "oracion-de-la-manana-para-empezar-el-dia": [
    { type: "h2", text: "Trabajadores de turno" },
    {
      type: "p",
      text: "Las enfermeras del turno de noche hacen su oración de la mañana a las 7 p. m. Dios recibe la alabanza en cualquier horario; las iglesias deberían ofrecer vigilias, no solo cultos a las nueve de la mañana.",
    },
  ],
  "reflexiones-diarias-de-la-biblia": [
    { type: "h2", text: "Diarios en notas de voz" },
    {
      type: "p",
      text: "Quienes manejan graban reflexiones de sesenta segundos después del trayecto. Transcríbelas cada mes para descubrir patrones. La voz capta la emoción que la pluma esconde.",
    },
  ],
  "mensajes-biblicos-semanales-para-la-vida": [
    { type: "h2", text: "Discipulado por chat" },
    {
      type: "p",
      text: "Cinco amigos se envían cada viernes un versículo y un paso de obediencia. Esta rendición de cuentas sencilla sostiene a los padres ocupados mejor que las aplicaciones que nadie usa.",
    },
  ],
  "devocional-nuevo-testamento-90-dias": [
    { type: "h2", text: "Iglesias de inmigrantes" },
    {
      type: "p",
      text: "Los planes de noventa días pueden abrir nuevas clases de idioma en congregaciones de la diáspora: los Evangelios dan a la vez confianza en la lengua y claridad sobre la salvación.",
    },
  ],
  "habito-de-versiculo-diario": [
    { type: "h2", text: "Disciplina en la pantalla de bloqueo" },
    {
      type: "p",
      text: "Cambia la imagen deprimente por un versículo que renueves cada semana. Tu pulgar aprende a hacer una pausa antes de desbloquear y caer en el scroll infinito.",
    },
  ],
  "plan-de-lectura-biblica-en-un-ano": [
    { type: "h2", text: "Copias para el ministerio en cárceles" },
    {
      type: "p",
      text: "Imprime planes resumidos para los capellanes: los años completados forman mentores dentro de los muros. La esperanza necesita un horario en medio del tedio.",
    },
  ],
  "devocional-de-la-noche": [
    { type: "h2", text: "Hogares de personas solas" },
    {
      type: "p",
      text: "Estar solo no significa pasar inadvertido. La oración de la noche reconoce a la iglesia como familia; envía cada mes un mensaje a un anciano con una confesión para combatir el aislamiento.",
    },
  ],
  "como-estudiar-la-biblia-por-libros": [
    { type: "h2", text: "Disciplina con los comentarios" },
    {
      type: "p",
      text: "Lee a los comentaristas solo después de terminar tu propio bosquejo. Deja que Calvino o Spurgeon confirmen o corrijan tu lectura, no que reemplacen tus ojos.",
    },
  ],
  "metodo-de-estudio-biblico-capitulo-por-capitulo": [
    { type: "h2", text: "Bosquejos para colorear con niños" },
    {
      type: "p",
      text: "Los niños dibujan la historia del capítulo mientras los padres hacen el bosquejo: el culto familiar incluye teología con crayones. Pega los dibujos en el refrigerador junto a los versículos para memorizar.",
    },
  ],
  "guia-de-personajes-biblicos": [
    { type: "h2", text: "Advertencia para la semana de los villanos" },
    {
      type: "p",
      text: "Estudiar a Judas o a Abimelec requiere orientación según la edad. Los pastores preparan a los padres para distinguir entre las pesadillas y la claridad moral.",
    },
  ],
  "como-estudiar-un-pasaje-biblico": [
    { type: "h2", text: "Comparar la RV1909 con otra versión" },
    {
      type: "p",
      text: "Pon dos traducciones lado a lado cuando los verbos confundan. La riqueza protestante son las múltiples versiones, no un latín sectario que deja fuera al pueblo.",
    },
  ],
  "estudio-biblico-por-temas": [
    { type: "h2", text: "Salvaguardas en el tema del dinero" },
    {
      type: "p",
      text: "Combina en la misma semana los pasajes de prosperidad con las advertencias contra la codicia. El equilibrio evita el abuso recaudatorio disfrazado de serie temática.",
    },
  ],
  "estudio-del-evangelio-de-juan": [
    { type: "h2", text: "La misericordia en el estanque de Betesda" },
    {
      type: "p",
      text: "El capítulo cinco muestra la controversia sobre el día de reposo: aplícalo al legalismo de la iglesia moderna sin anular el descanso legítimo.",
    },
  ],
  "que-es-sola-scriptura": [
    { type: "h2", text: "Índice bíblico de los cantos de adoración" },
    {
      type: "p",
      text: "Revisa las letras de los cantos del domingo a la luz de la Biblia. Si un coro contradice Romanos, elige un himno mejor antes de que los jóvenes interioricen el error.",
    },
  ],
  "estudio-del-fruto-del-espiritu": [
    { type: "h2", text: "Longanimidad en las filas" },
    {
      type: "p",
      text: "Practica la paciencia en la fila del trámite como disciplina espiritual. Los lugares comunes revelan si el fruto es actuación o crecimiento por el Espíritu.",
    },
  ],
  "doctrinas-protestantes-fundamentales": [
    { type: "h2", text: "Exámenes para nuevos ancianos" },
    {
      type: "p",
      text: "Los ancianos deben explicar la justificación sin notas. La seguridad del rebaño depende de oficiales que confiesan las doctrinas cuando se les pregunta.",
    },
  ],
  "lideres-de-la-reforma-ademas-de-lutero": [
    { type: "h2", text: "El riesgo de las impresoras" },
    {
      type: "p",
      text: "Honra a las esposas que contrabandeaban planchas tipográficas: la economía de la Reforma incluyó una valentía femenina que los historiadores hoy recuperan.",
    },
  ],
  "salmo-121-significado": [
    { type: "h2", text: "El día de mudanza a la universidad" },
    {
      type: "p",
      text: "Los padres susurran el Salmo 121 sobre los autos cargados. Los estudiantes necesitan en su dormitorio la teología del Dios que guarda más que pósteres de atletas inspiradores.",
    },
  ],
  "versiculos-biblicos-sobre-las-promesas-de-dios": [
    { type: "h2", text: "Testimonio en la planificación del patrimonio" },
    {
      type: "p",
      text: "Un testamento puede financiar misiones que cumplen la promesa a Abraham de bendecir a las naciones. Abogados y ancianos pueden revisarlo juntos.",
    },
  ],
  "versiculos-biblicos-sobre-la-esperanza": [
    { type: "h2", text: "El duelo de la infertilidad" },
    {
      type: "p",
      text: "Los versículos de esperanza nunca deben usarse para presionar a parejas sin hijos. Oren con honestidad junto al gemir de la creación en Romanos 8, hasta la adopción o un embarazo milagroso.",
    },
  ],
  "oracion-por-las-finanzas": [
    { type: "h2", text: "Una herencia repentina" },
    {
      type: "p",
      text: "El dinero inesperado tienta a la idolatría; ora por un plan de mayordomía antes de lanzarte a gastar. Los ancianos aconsejan fijar desde temprano un porcentaje para ofrendar.",
    },
  ],
  "armadura-de-dios-efesios-6": [
    { type: "h2", text: "Batalla simulada en el grupo de jóvenes" },
    {
      type: "p",
      text: "Los adolescentes escriben tentaciones reales en escudos de cartón: pornografía, plagio, chisme. Los accesorios sencillos enseñan una preparación seria.",
    },
  ],
};
