import type { ContentBlock } from "../../articleTypes";

/**
 * Extra sections appended to denomination family guides—unique per slug (no shared footer).
 */
export const DENOMINATION_FAMILY_DEPTH: Record<string, ContentBlock[]> = {
  "iglesia-luterana-explicada": [
    { type: "h2", text: "El Libro de Concordia en la banca" },
    {
      type: "p",
      text: "Los confirmandos todavía memorizan las preguntas del Catecismo Menor sobre el credo, el Padre Nuestro y los sacramentos. La Fórmula de Concordia resolvió las disputas del siglo XVI sobre la presencia de Cristo y la elección humana después de la justificación. Un pastor visitante puede predicar sobre Romanos citando el comentario de Lutero a Gálatas; los luteranos confesionales esperan que los sermones concuerden con los documentos que suscriben, y no solo que se les parezcan.",
    },
    { type: "h2", text: "El ritmo de ley y evangelio" },
    {
      type: "p",
      text: "La predicación luterana alterna la acusación (la ley) y la promesa (el evangelio), para que la congregación escuche a Cristo para los pecadores y no un moralismo genérico. Las parroquias de la ELCA pueden enfatizar el testimonio social; los maestros de la LCMS subrayan la inerrancia bíblica en la formación pastoral. Ambas conservan la Eucaristía semanal en muchas congregaciones, un patrón protestante que en su momento sorprendió a Roma.",
    },
    {
      type: "p",
      text: "Compara el lenguaje de la justificación en las [doctrinas protestantes fundamentales](/protestantismo/doctrinas-protestantes-fundamentales) y la himnodia con las enseñanzas sobre la gracia de la [tradición metodista wesleyana](/protestantismo/tradicion-metodista-wesleyana).",
    },
  ],
  "tradicion-reformada-calvinista": [
    { type: "h2", text: "TULIP sin caricaturas" },
    {
      type: "p",
      text: "Los Cánones de Dort formularon la elección divina para consolar a iglesias perseguidas, no para fomentar la arrogancia. Los pastores de la tradición reformada holandesa todavía predican la primera pregunta del Catecismo de Heidelberg: la miseria, la liberación y la gratitud dan forma a la vida cristiana. Los calvinistas debaten el orden supralapsario en conferencias y luego sirven la Santa Cena lado a lado.",
    },
    { type: "h2", text: "La gracia común y el trabajo cultural" },
    {
      type: "p",
      text: "El lema de Abraham Kuyper sobre «cada centímetro cuadrado» llevó a los cristianos reformados a universidades, sindicatos y talleres de arte. En algunas parroquias que siguen el principio regulador solo se cantan Salmos; las nuevas iglesias reformadas urbanas adoptan himnos y proyectores, pero conservan la predicación expositiva. Los presbiterios coreanos se multiplican mientras las iglesias estatales europeas se reducen: las mismas confesiones, demografías distintas.",
    },
  ],
  "iglesia-presbiteriana-explicada": [
    { type: "h2", text: "Cómo avanza una apelación" },
    {
      type: "p",
      text: "Un miembro apela una decisión del consistorio ante el presbiterio; el presbiterio puede investigar asuntos de doctrina o disciplina. Los comités de la Asamblea General estudian la sexualidad, la guerra y las disputas de propiedad; el conexionalismo significa que el dinero y el clero fluyen entre pueblos pequeños y seminarios. En Estados Unidos, las iglesias de la PCA se plantan rápidamente en los suburbios del sur, mientras que congregaciones de la PC(USA) debaten sobre propiedades tras los realineamientos; en Latinoamérica, las iglesias presbiterianas nacionales de México, Brasil o Colombia tienen sus propios sínodos y asambleas.",
    },
    { type: "h2", text: "Formación y misión" },
    {
      type: "p",
      text: "El Catecismo Menor de Westminster alguna vez enseñó a leer junto con la doctrina. Hoy la Asistencia Presbiteriana en Desastres y las iglesias hermanas de todo el mundo llevan ayuda a Haití, Malaui y campamentos de migrantes. Quienes visitan deberían preguntar cómo los ancianos protegen la claridad del evangelio cuando llegan peticiones políticas al consistorio.",
    },
  ],
  "iglesia-bautista-explicada": [
    { type: "h2", text: "La competencia del alma y la democracia" },
    {
      type: "p",
      text: "El experimento de Roger Williams en Rhode Island vinculó la libertad religiosa con el bautismo de creyentes. La Convención Bautista del Sur vota por medio de mensajeros; las iglesias financian seminarios y juntas misioneras mediante programas cooperativos. Las iglesias bautistas independientes pueden rechazar por completo esas juntas y aun así predicar el mismo texto de Romanos 3.",
    },
    { type: "h2", text: "El bautismo y la mesa" },
    {
      type: "p",
      text: "La mayoría de los bautistas practica la inmersión de creyentes como ordenanza, no como regeneración sacramental. La comunión cerrada protege una membresía regenerada; la comunión abierta recibe a todos los que confiesan a Cristo; pregunta antes de acercarte a los elementos. Los bautistas reformados (Confesión de 1689) añaden la doctrina calvinista sin el bautismo de infantes.",
    },
    {
      type: "p",
      text: "Contrasta con la ética de paz [anabaptista](/protestantismo/tradicion-anabaptista-menonita) y con los debates sobre el patrón neotestamentario del [movimiento de restauración](/protestantismo/movimiento-de-restauracion-iglesias-de-cristo).",
    },
  ],
  "tradicion-anabaptista-menonita": [
    { type: "h2", text: "Leer el Sermón del Monte de manera pública" },
    {
      type: "p",
      text: "La ética anabaptista trata el amor al enemigo como norma de la iglesia; la objeción de conciencia no es un mero sentimiento privado. Suiza ahogó a Félix Manz por rebautizar; hoy el Comité Central Menonita documenta proyectos de agua en tierras áridas con la misma memoria del evangelio. Los menonitas urbanos asimilados publican teología de la paz mientras sus vecinos del Viejo Orden cultivan sin electricidad; en Paraguay, Bolivia y México también hay colonias menonitas de larga tradición.",
    },
    { type: "h2", text: "El bautismo como voto ante la iglesia" },
    {
      type: "p",
      text: "El bautismo de creyentes sigue a la instrucción y al discernimiento mutuo; la congregación se compromete a discipular a los recién bautizados. Quienes visitan deben respetar que la membresía implica rendir cuentas: las cofias y los tirantes son opcionales; parecerse a Cristo, no.",
    },
  ],
  "iglesia-anglicana-episcopal": [
    { type: "h2", text: "Lex orandi, lex credendi" },
    {
      type: "p",
      text: "Lo que los anglicanos oran cada semana moldea lo que creen. El Rito I conserva el lenguaje antiguo; el Rito II lo moderniza sin perder la cadencia de Cranmer. Las provincias anglicanas de Nigeria superan numéricamente a Inglaterra; los evangélicos de Sídney predican con vestiduras litúrgicas mientras afirman la inerrancia protestante.",
    },
    { type: "h2", text: "La gama sacramental" },
    {
      type: "p",
      text: "Los anglicanos de iglesia baja y los evangélicos católicos afirman una presencia espiritual real; los anglocatólicos inciensan el altar. Ambos leen los mismos salmos del leccionario. Cuando visites parroquias de TEC, ACNA o una provincia anglicana latinoamericana, lee la declaración local sobre el matrimonio y la Escritura antes de suponer uniformidad en toda la comunión.",
    },
  ],
  "tradicion-metodista-wesleyana": [
    { type: "h2", text: "El cuadrilátero de Wesley en la práctica" },
    {
      type: "p",
      text: "La Escritura es la norma de la ética metodista, pero la tradición, la razón y la experiencia la interpretan pastoralmente. El Libro de Disciplina de la Iglesia Metodista Unida se rige por los votos de las conferencias; los metodistas globales se organizaron cuando las disputas sobre sexualidad rompieron el conexionalismo histórico. En pocas décadas, los miembros bajo obispos africanos podrían superar a los estadounidenses.",
    },
    { type: "h2", text: "Los medios de gracia en la tradición wesleyana" },
    {
      type: "ul",
      items: [
        "Obras de piedad: oración, ayuno, Santa Cena y Escritura.",
        "Obras de misericordia: visitar a los presos, alimentar a los pobres, el legado abolicionista.",
        "Sociedades y reuniones de clase: rendición de cuentas en grupos pequeños.",
        "Gracia santificadora: el amor a Dios y al prójimo que se profundiza después de la justificación.",
      ],
    },
  ],
  "iglesia-congregacional-explicada": [
    { type: "h2", text: "Del Mayflower a las bancas que votan" },
    {
      type: "p",
      text: "Los congregacionalistas de Nueva Inglaterra organizaron pueblos enteros por pacto en torno a sus casas de reunión; cada iglesia llamaba a su pastor sin obispo. Peregrinos y puritanos discrepaban sobre la pureza de la iglesia, pero compartían el voto congregacional. El Seminario de Andover formó misioneros que exportaron sociedades voluntarias junto con el evangelio.",
    },
    { type: "h2", text: "La Iglesia Unida de Cristo hoy" },
    {
      type: "p",
      text: "La UCC une legados congregacionales, evangélicos y reformados: autonomía local con incidencia nacional. Los órganos nacionales aprueban resoluciones, pero las congregaciones siguen eligiendo a su predicador. Compara con el [conexionalismo presbiteriano](/protestantismo/iglesia-presbiteriana-explicada) para ver el contraste.",
    },
  ],
  "iglesia-morava-unitas-fratrum": [
    { type: "h2", text: "Las Consignas diarias y la piedad del corazón" },
    {
      type: "p",
      text: "Los moravos todavía imprimen las consignas diarias que unen un versículo del Antiguo Testamento con uno del Nuevo: el ADN pietista en formato de bolsillo. En Winston-Salem, las bandas de metales de la Pascua despiertan a los vecindarios antes del culto del amanecer. El lenguaje sobre las heridas de Cristo puede sonar sentimental hasta que lees las historias de los mártires de Herrnhut.",
    },
    { type: "h2", text: "Unidad sin imperio" },
    {
      type: "p",
      text: "Los moravos negociaron con los dueños de plantaciones para evangelizar a los esclavizados del Caribe, una historia comprometida que hoy estudian con honestidad; en Nicaragua y Honduras, la Iglesia Morava sigue siendo fuerte en la costa caribeña. En la fiesta del amor se pasan las tazas sin afirmar ninguna transustanciación; la Santa Cena se mantiene aparte y con reverencia.",
    },
  ],
  "cuaqueros-sociedad-de-los-amigos": [
    { type: "h2", text: "Los testimonios como teología pública" },
    {
      type: "p",
      text: "SPICES (Sencillez, Paz, Integridad, Comunidad, Igualdad y Mayordomía, por sus siglas en inglés) enmarca las decisiones en muchas reuniones anuales. El abogado de los derechos civiles Bayard Rustin llevó la no violencia cuáquera a la política nacional estadounidense. Los Amigos evangélicos publican la Escritura, mientras que las reuniones liberales no programadas pueden rechazar por completo los credos; en Guatemala, Bolivia y Perú hay iglesias evangélicas de los Amigos con culto pastoral.",
    },
    { type: "h2", text: "Comités de claridad" },
    {
      type: "p",
      text: "Los Amigos acompañan a los miembros que disciernen sobre el matrimonio, la vocación o la membresía con oración atenta en lugar de interrogatorios. Las reuniones de asuntos buscan la unidad; los ministros reconocidos hablan cuando la asamblea percibe la guía de Cristo.",
    },
  ],
  "movimiento-de-restauracion-iglesias-de-cristo": [
    { type: "h2", text: "La hermenéutica del silencio" },
    {
      type: "p",
      text: "Los restauracionistas preguntan si el Nuevo Testamento autoriza el órgano, las comidas de confraternidad en el templo o las sociedades misioneras. Cristianos razonables discrepan sobre el silencio: algunos lo consideran prohibición; otros, libertad. La Escuela de Posgrado de la Universidad Harding todavía forma a predicadores en la biografía de Alexander Campbell.",
    },
    { type: "h2", text: "Invitación y bautismo en la misma hora" },
    {
      type: "p",
      text: "En muchas congregaciones, el llamado al frente termina con un paso inmediato al bautisterio para la inmersión «para perdón de los pecados», un lenguaje poco familiar para los de afuera, pero que ellos escuchan como la predicación de Hechos 2:38. La Santa Cena semanal, repartida en bandejas, subraya la proclamación semanal del evangelio.",
    },
  ],
  "iglesia-adventista-del-septimo-dia": [
    { type: "h2", text: "La doctrina del santuario después de 1844" },
    {
      type: "p",
      text: "Los adventistas enseñan que Miller interpretó mal el horizonte de Daniel 8:14: Cristo entró en una fase de purificación del santuario celestial, y no regresó a la tierra el 22 de octubre de 1844. El lenguaje del juicio investigador describe una revisión celestial previa al Advenimiento que confirma quiénes permanecen en Cristo. Los críticos lo consideran peculiar; los adventistas oyen a Daniel, Hebreos y Apocalipsis entretejidos. Lee despacio con [cómo estudiar un pasaje bíblico](/estudio-biblico/como-estudiar-un-pasaje-biblico) antes de debatir titulares.",
    },
    { type: "h2", text: "Elena G. de White y el Espíritu de profecía" },
    {
      type: "p",
      text: "Las visiones de White dieron forma a las escuelas sabáticas, los menús de los hospitales y la política educativa. La enseñanza oficial llama a sus escritos una luz menor que conduce a la Escritura, no un nuevo canon. Continúan los debates sobre cómo citarla en cuanto a vestimenta, dieta y los eventos de los últimos días; las iglesias locales varían en la frecuencia con que la citan desde el púlpito.",
    },
    { type: "h2", text: "Los mensajes de los tres ángeles" },
    {
      type: "ul",
      items: [
        "Primer ángel: temer a Dios y honrar al Creador (Apocalipsis 14:6–7), vinculado al día de reposo como memorial.",
        "Segundo ángel: la caída de Babilonia, una advertencia contra los sistemas religiosos opresivos.",
        "Tercer ángel: la advertencia contra la adoración de la bestia; la perseverancia de los santos en la crisis final.",
      ],
    },
  ],
  "pietismo-y-protestantismo-evangelico": [
    { type: "h2", text: "Los collegia pietatis siguen en todas partes" },
    {
      type: "p",
      text: "Spener quería que los laicos leyeran la Escritura en voz alta en sus hogares, y no solo que escucharan sermones. Las bandas de Wesley, los círculos de la Iglesia Confesante bajo Hitler y los estudios bíblicos de mujeres en los barrios llevan el mismo impulso. El pietismo desconfiaba de la ortodoxia seca, pero rara vez abandonó por completo las confesiones protestantes.",
    },
    { type: "h2", text: "Un puente estrecho hacia el fundamentalismo" },
    {
      type: "p",
      text: "Los misioneros de Halle se opusieron a la laxitud moral; más tarde, las luchas entre fundamentalistas y modernistas tomaron prestado el biblicismo pietista sin su calidez. Los evangélicos de hoy deben discernir qué raíces pietistas nutren la misión y cuáles se derrumban en antiintelectualismo.",
    },
  ],
  "iglesia-pentecostal-explicada": [
    { type: "h2", text: "El bautismo en el Espíritu y la misión" },
    {
      type: "p",
      text: "Los pentecostales clásicos enseñan que las lenguas son la evidencia inicial del bautismo en el Espíritu que capacita para testificar; las Asambleas de Dios conservan la expresión en su doctrina, con cierta flexibilidad pastoral. En las congregaciones más sanas, las filas de oración por sanidad y los llamados al altar van acompañados de una enseñanza detallada sobre la expiación sustitutiva.",
    },
    { type: "h2", text: "El predominio del Sur Global" },
    {
      type: "p",
      text: "Las Asambleas de Dios de Brasil, la Iglesia Redimida de Nigeria y las congregaciones filipinas de Jesus Is Lord superan con creces la membresía de las sedes históricas estadounidenses. La inmigración transforma la adoración pentecostal en Estados Unidos: los cultos en español, coreano y criollo haitiano se multiplican en un mismo edificio.",
    },
  ],
  "movimiento-de-santidad-nazareno": [
    { type: "h2", text: "El vocabulario de la segunda bendición" },
    {
      type: "p",
      text: "Phoebe Palmer invitaba a los que buscaban a poner su consagración sobre el altar y reclamar la santidad por la fe, una fórmula que Wesley quizá no habría reconocido, pero que generó avivamiento. Los Artículos de Fe nazarenos conservan los artículos sobre la santificación completa a la vez que afirman la justificación por gracia mediante la fe.",
    },
    { type: "h2", text: "Educación y misión mundial" },
    {
      type: "p",
      text: "Las universidades nazarenas en seis continentes forman juntos a enfermeros y pastores: la santidad wesleyana aplicada al servicio. Las iglesias wesleyanas plantadas en Filipinas y en los Apalaches comparten campamentos de santidad con la memoria abolicionista.",
    },
  ],
  "movimiento-carismatico-protestante": [
    { type: "h2", text: "Quedarse en tu denominación" },
    {
      type: "p",
      text: "En los años setenta, luteranos, episcopales y bautistas recibieron el don de lenguas sin cambiar los estatutos de su denominación; La Viña y las conferencias de renovación carismática suplieron la teología que les faltaba localmente. Hoy algunos anglicanos carismáticos levantan las manos durante el Evensong, y los luteranos carismáticos mantienen la predicación según el leccionario.",
    },
    { type: "h2", text: "Discernimiento en medio de la experiencia" },
    {
      type: "p",
      text: "El orden de Pablo en 1 Corintios 14 se convierte en manual de operaciones: la profecía se juzga, las lenguas se interpretan y el amor supera a los dones. Los carismáticos que se saltan la exégesis cultivan la novedad; los que huyen de la experiencia cultivan la sequedad.",
    },
  ],
  "neopentecostalismo-explicado": [
    { type: "h2", text: "Iglesias celulares y redes apostólicas" },
    {
      type: "p",
      text: "El neopentecostalismo se multiplica mediante células en las casas, supervisión de estilo apostólico y plantación rápida de iglesias; la Iglesia Universal de Brasil y las megaiglesias africanas transmiten sanidades por televisión mientras negocian con la política, y en toda Latinoamérica han surgido redes similares. Títulos como apóstol y profeta funcionan como roles de liderazgo, no como añadidos al credo.",
    },
    { type: "h2", text: "La presión de la prosperidad" },
    {
      type: "p",
      text: "La teología de la «semilla de fe» y el espectáculo arquitectónico atraen a quienes buscan; los maestros sobrios recuerdan que Pentecostés comenzó en la misión, no en una garantía material. Compara con las confesiones [pentecostales](/protestantismo/iglesia-pentecostal-explicada) clásicas para encontrar barandas doctrinales.",
    },
  ],
  "iglesias-protestantes-afroamericanas": [
    { type: "h2", text: "Instituciones de iglesias libres" },
    {
      type: "p",
      text: "La iglesia madre Bethel AME de Richard Allen y la COGIC de Charles Mason surgieron porque las puertas protestantes blancas se cerraron. Las convenciones bautistas afroamericanas financian por sí mismas seminarios, juntas de pensiones y educación cívica para votantes. Su adoración da espacio a oraciones largas, alabanza a gran voz y lamento en el mismo culto.",
    },
    { type: "h2", text: "El evangelio social y la Escritura" },
    {
      type: "p",
      text: "El lenguaje de liberación del Éxodo formó la predicación por los derechos civiles; las quejas de Jeremías sobre la justicia aparecen junto a sermones paulinos sobre la gracia. La etiqueta «protestante históricamente negro» del Centro Pew agrupa la solidaridad cultural con la diversidad doctrinal; consulta la declaración de fe de la iglesia local.",
    },
  ],
  "iglesias-independientes-no-denominacionales": [
    { type: "h2", text: "El gobierno detrás del letrero" },
    {
      type: "p",
      text: "Muchas megaiglesias no denominacionales funcionan con juntas de ancianos copiadas del gobierno bautista, mientras que sus marcas ocultan su afiliación. La predicación por video en múltiples sedes centraliza la teología; las sedes satélite heredan lo que el pastor principal enseñe sobre el bautismo o los dones del Espíritu.",
    },
    { type: "h2", text: "Credos ocultos" },
    {
      type: "p",
      text: "La ausencia de un nombre denominacional no significa ausencia de doctrina: las declaraciones de fe están en los sitios web y suelen ser calvinistas, carismáticas u orientadas a los buscadores. Usa la [guía de las principales denominaciones protestantes](/protestantismo/principales-denominaciones-protestantes) para identificar lo que una iglesia realmente enseña.",
    },
  ],
};

// Seventh-day Adventist expansion (part 2 — kept separate to avoid one giant paragraph block)
DENOMINATION_FAMILY_DEPTH["iglesia-adventista-del-septimo-dia"].push(
  { type: "h2", text: "El día de reposo, de la creación al reposo eterno" },
  {
    type: "p",
    text: "Los adventistas remontan el reposo del séptimo día al sábado de la creación en Génesis, y no solo a la ley ceremonial judía. La adoración desde la puesta del sol del viernes hasta la del sábado enmarca la vida familiar, los paseos por la naturaleza y las comidas comunitarias. Rechazan los argumentos a favor del domingo como único Día del Señor por considerarlos una costumbre posapostólica, no un cambio divino del mandamiento.",
  },
  { type: "h2", text: "La inmortalidad condicional y la esperanza de la resurrección" },
  {
    type: "p",
    text: "La enseñanza del sueño del alma niega el tormento consciente de los perdidos entre la muerte y la resurrección; los debates sobre el infierno con el resto del mundo evangélico continúan. Los sermones fúnebres enfatizan el despertar ante Cristo con la final trompeta, vinculando la esperanza del Advenimiento con 1 Tesalonicenses 4.",
  },
  { type: "h2", text: "El mensaje de salud y Loma Linda" },
  {
    type: "ul",
    items: [
      "Mayordomía integral: el cuerpo como templo orienta la dieta, el ejercicio y el descanso.",
      "Los primeros experimentos del sanatorio de Battle Creek influyeron en los hermanos Kellogg.",
      "El Centro Médico de la Universidad de Loma Linda es eje de la investigación sobre longevidad de las Zonas Azules.",
      "Muchos miembros son vegetarianos; pocas congregaciones lo exigen para la membresía.",
    ],
  },
  { type: "h2", text: "La Escuela Sabática y la obra editorial mundial" },
  {
    type: "p",
    text: "El estudio trimestral de la lección une aulas en Acra, Manila, Lima y Texas antes del culto principal. La Adventist Review, el canal Nuevo Tiempo (Hope Channel) y los colegios misioneros crecen más rápido que algunas juntas protestantes más antiguas; los clubes juveniles de Conquistadores combinan campamentos con el cuidado de la creación.",
  },
  {
    type: "p",
    text: "Ubica a esta familia en el mapa con las [principales denominaciones protestantes](/protestantismo/principales-denominaciones-protestantes); contrasta el bautismo y el día de reposo con sus vecinos [bautistas](/protestantismo/iglesia-bautista-explicada) y [luteranos](/protestantismo/iglesia-luterana-explicada).",
  }
);
