import type { ProtestantArticle } from "../articleTypes";

/**
 * Protestants living in the United States, Spain and other high-HDI countries
 * (Canada, Western Europe, Oceania, East Asia). Published 2026-11-29.
 */
export const protestantsAbroadArticles: ProtestantArticle[] = [
  {
    pillar: "protestantismo",
    slug: "protestantes-hispanos-en-estados-unidos",
    title: "Protestantes hispanos en EE. UU.: historia, iglesia y vida diaria",
    description:
      "Cómo viven su fe los evangélicos hispanos en EE. UU.: historia, cifras, cómo elegir iglesia, idioma de los hijos, trabajo y comunidad para inmigrantes.",
    keywords:
      "protestantes hispanos en Estados Unidos, evangélicos latinos en EE. UU., iglesia hispana en Estados Unidos, cristianos inmigrantes en Estados Unidos, iglesia en español cerca de mí",
    published: "2026-11-29",
    readMinutes: 7,
    faq: [
      {
        q: "¿Cuántos hispanos en Estados Unidos son protestantes?",
        a: "Según la encuesta de Pew Research de 2022, alrededor del 15 % de los latinos adultos se identifica como protestante evangélico, y en torno a uno de cada cinco si se suman las demás iglesias protestantes. El 43 % se declaraba católico y cerca del 30 % sin afiliación religiosa.",
      },
      {
        q: "¿Es mejor una iglesia hispana o una iglesia en inglés?",
        a: "Depende de tu etapa. Una iglesia en español suele ayudar mucho en los primeros años; una iglesia bilingüe o en inglés puede servir mejor a familias con hijos criados en EE. UU. Lo decisivo es que predique a Cristo con fidelidad y que puedas integrarte de verdad.",
      },
      {
        q: "¿La iglesia me pedirá mis papeles migratorios para asistir?",
        a: "Las congregaciones protestantes no suelen pedir documentos migratorios para asistir al culto ni para participar en la vida de la iglesia. Si necesitas asesoría legal, busca un abogado de inmigración o un representante acreditado por el Departamento de Justicia, nunca a un «notario».",
      },
      {
        q: "¿Cómo encuentro una iglesia evangélica en español cerca de mí?",
        a: "Pregunta a otros creyentes de tu zona, revisa los directorios de las denominaciones (bautistas, Asambleas de Dios, presbiterianos, metodistas y otras tienen ministerios hispanos) y visita dos o tres congregaciones antes de decidir.",
      },
    ],
    sources: [
      {
        label: "Pew Research Center — Among U.S. Latinos, Catholicism continues to decline but is still the largest faith (2023)",
        url: "https://www.pewresearch.org/religion/2023/04/13/among-u-s-latinos-catholicism-continues-to-decline-but-is-still-the-largest-faith/",
      },
      { label: "Pew Research Center — Religious Landscape Study", url: "https://www.pewresearch.org/religious-landscape-study/" },
      {
        label: "Departamento de Justicia de EE. UU. — Representantes acreditados (EOIR)",
        url: "https://www.justice.gov/eoir/recognition-and-accreditation-program",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Millones de hispanos en Estados Unidos abren la Biblia en español los domingos, cantan coros que aprendieron en Guatemala, México o Puerto Rico y después cruzan la ciudad para trabajar en inglés el lunes. Ser protestante hispano en EE. UU. significa vivir entre dos idiomas, dos culturas y, a veces, dos generaciones dentro de la misma casa. Esta guía explica de dónde viene esa fe, cómo está hoy y qué decisiones prácticas enfrentan las familias: qué iglesia elegir, cómo criar a los hijos en la fe y cómo no perder a Cristo en medio de la prisa. Si es tu primer contacto con el tema, empieza por [¿Qué es el protestantismo?](/protestantismo/que-es-el-protestantismo).",
      },
      { type: "h2", text: "Una historia más larga de lo que parece" },
      {
        type: "p",
        text: "El protestantismo hispano no llegó con la última ola migratoria. Después de 1848, cuando gran parte del actual suroeste pasó a Estados Unidos, misioneros metodistas, presbiterianos y bautistas abrieron congregaciones de habla hispana en Texas, Nuevo México y California. A comienzos del siglo XX el avivamiento pentecostal sumó una fuerza enorme: predicadores mexicanos y mexicoamericanos, como el evangelista Francisco Olazábal, fundaron en la década de 1920 redes de iglesias dirigidas por los propios latinos. Puerto Rico, Cuba y, más tarde, Centroamérica aportaron pastores, himnos y estilos de culto que todavía se escuchan hoy.",
      },
      {
        type: "p",
        text: "Esa historia importa porque desmonta una idea común: que el evangélico hispano es una copia de la iglesia anglosajona. En realidad, muchas congregaciones latinas nacieron de la iniciativa de laicos, mujeres de oración y obreros que leían la Biblia en casa. La [Reforma protestante](/protestantismo/historia-de-la-reforma-protestante) puso la Escritura en manos del pueblo; los hispanos en EE. UU. tomaron esa herencia y la hicieron propia.",
      },
      { type: "h2", text: "Los protestantes hispanos de Estados Unidos en cifras" },
      {
        type: "p",
        text: "Según la encuesta de Pew Research publicada en 2023 con datos de 2022, el 43 % de los latinos adultos se identificaba como católico, frente al 67 % de 2010. Alrededor del 15 % se declaraba protestante evangélico, una proporción bastante estable en la última década, y cerca del 30 % decía no tener afiliación religiosa. El Estudio del Panorama Religioso de Pew de 2023-2024 confirma la tendencia: el porcentaje de hispanos católicos bajó a un 42 %.",
      },
      {
        type: "p",
        text: "Dos lecturas se desprenden de estos datos. La primera: el crecimiento más rápido no es el de las iglesias evangélicas, sino el de los «sin religión», sobre todo entre los jóvenes nacidos en EE. UU. La segunda: la iglesia hispana tiene una misión doble, cuidar a los recién llegados y alcanzar a una segunda y tercera generación que ya no asume la fe de sus padres como algo automático.",
      },
      { type: "h2", text: "Elegir iglesia: hispana, bilingüe o en inglés" },
      {
        type: "p",
        text: "Es probablemente la primera decisión que enfrenta una familia que llega. No hay una respuesta única, pero sí criterios que ayudan a decidir con paz.",
      },
      { type: "h3", text: "Iglesia en español" },
      {
        type: "p",
        text: "Para quien acaba de llegar, la congregación hispana suele ser un refugio: entiendes la predicación sin esfuerzo, oras en tu idioma del corazón y encuentras personas que conocen tu historia. Muchas funcionan además como red de apoyo práctico para conseguir vivienda, trabajo o una escuela. El riesgo es convertir la iglesia en un club nacional y no en una casa de Dios abierta a todos.",
      },
      { type: "h3", text: "Iglesia bilingüe o con ministerio en inglés" },
      {
        type: "p",
        text: "Cada vez más congregaciones ofrecen culto en español para los padres y escuela dominical o jóvenes en inglés. Es una solución sabia para familias mixtas, pero exige que la iglesia no se parta en dos: que padres e hijos sigan compartiendo la mesa del Señor y algunos cultos juntos.",
      },
      { type: "h3", text: "Iglesia en inglés" },
      {
        type: "p",
        text: "Para quien domina el idioma o lleva años en el país, una congregación en inglés puede abrir puertas de servicio y amistad con vecinos de otras culturas. Pide que te presenten a otros hispanos de la iglesia: la integración es más fácil con un puente.",
      },
      {
        type: "ul",
        items: [
          "¿Se predica la Escritura y se anuncia [el evangelio](/protestantismo/que-es-el-evangelio) con claridad, o se promete prosperidad a cambio de ofrendas?",
          "¿Hay pastores con rendición de cuentas (ancianos, denominación, junta) o todo depende de una sola persona?",
          "¿Existen grupos pequeños donde puedas conocer y ser conocido?",
          "¿Qué ofrece la iglesia a tus hijos y adolescentes, y en qué idioma?",
          "¿Cómo se manejan el dinero y las finanzas de la congregación? ¿Son transparentes?",
        ],
      },
      {
        type: "p",
        text: "Si no sabes qué significan los distintos nombres de iglesia, la guía de [principales denominaciones protestantes](/protestantismo/principales-denominaciones-protestantes) explica en qué se parecen y en qué se diferencian bautistas, pentecostales, presbiterianos y otras familias.",
      },
      { type: "h2", text: "Los hijos y el idioma de la fe" },
      {
        type: "p",
        text: "Una escena se repite en muchos hogares: los padres oran en español y los hijos responden en inglés. No es una tragedia, pero sí un desafío. Moisés mandó a Israel que la Palabra se repitiera en casa: «Y las repetirás a tus hijos, y hablarás de ellas estando en tu casa, y andando por el camino, y al acostarte, y cuando te levantes» (Deuteronomio 6:7, RV1909). La fe se transmite sobre todo en lo cotidiano, no solo en el templo.",
      },
      {
        type: "ul",
        items: [
          "Lean juntos la Biblia en el idioma que el niño entiende mejor, aunque el resto de la conversación sea en español.",
          "Cuenten la historia de fe de la familia: cómo conocieron a Cristo los abuelos, qué hizo Dios en el viaje, qué iglesia los recibió.",
          "Busquen para los adolescentes un grupo de jóvenes donde puedan hacer preguntas difíciles sin miedo.",
          "No traten el español como una prueba de lealtad espiritual. Dios habla todas las lenguas (Hechos 2:11).",
        ],
      },
      {
        type: "p",
        text: "Para ideas concretas, revisa [cómo enseñar la Biblia a los niños en casa](/vida-cristiana/ensenar-la-biblia-a-los-ninos-en-casa) y [vida familiar cristiana](/vida-cristiana/vida-familiar-cristiana).",
      },
      { type: "h2", text: "Trabajo, dinero y la tentación de vivir para producir" },
      {
        type: "p",
        text: "Muchos inmigrantes trabajan dos turnos, envían remesas y sostienen a familia en dos países. El cansancio puede robar el domingo, la lectura bíblica y la oración. Jesús no ignora la necesidad material, pero advierte: «no podéis servir a Dios y a Mammón» (Mateo 6:24, RV1909). El descanso semanal, la congregación y la generosidad no son lujos para cuando haya tiempo: son la forma en que Dios guarda el corazón del creyente para que no se convierta en una máquina de producir.",
      },
      {
        type: "p",
        text: "Si las cuentas no alcanzan, no estás solo. Habla con tu pastor o con un hermano de confianza antes de endeudarte, y lee la [oración por las finanzas](/oraciones/oracion-por-las-finanzas) para presentar esa carga a Dios con honestidad.",
      },
      { type: "h2", text: "Extranjeros y peregrinos: la mirada bíblica" },
      {
        type: "p",
        text: "La Biblia está llena de migrantes: Abraham salió de su tierra, José fue llevado a Egipto, Rut dejó Moab, el pueblo de Judá vivió en Babilonia. Dios mandó a Israel: «Como a un natural de vosotros tendréis al extranjero que peregrinare entre vosotros; y ámalo como a ti mismo» (Levítico 19:34, RV1909). Y a los desterrados les dio una vocación sorprendente: «Y procurad la paz de la ciudad a la cual os hice traspasar, y rogad por ella a Jehová; porque en su paz tendréis vosotros paz» (Jeremías 29:7, RV1909).",
      },
      {
        type: "p",
        text: "Pedro llama a todos los cristianos «extranjeros y peregrinos» (1 Pedro 2:11). El inmigrante creyente vive esa verdad de forma muy concreta: su ciudadanía final está en los cielos (Filipenses 3:20), y por eso puede amar y servir a la ciudad donde vive sin idolatrarla ni despreciarla.",
      },
      { type: "h2", text: "Cuidado con los abusos" },
      {
        type: "p",
        text: "La vulnerabilidad de algunos inmigrantes atrae a personas sin escrúpulos, también dentro de ámbitos religiosos. Dos advertencias prácticas:",
      },
      {
        type: "ul",
        items: [
          "En EE. UU. un «notario público» no es abogado y no puede darte asesoría migratoria. Para trámites, acude a un abogado de inmigración o a un representante acreditado por el Departamento de Justicia; muchas iglesias y ministerios cristianos tienen uno.",
          "Desconfía de cualquier líder que prometa papeles, milagros económicos o «bendiciones» a cambio de dinero. El evangelio es gratuito (Isaías 55:1) y los pastores fieles no venden la gracia de Dios.",
        ],
      },
      { type: "h2", text: "Una fe que bendice al país" },
      {
        type: "p",
        text: "Las iglesias hispanas no son solo receptoras. Envían misioneros, plantan congregaciones, sostienen bancos de alimentos, acompañan a enfermos y presos, y renuevan a iglesias anglosajonas que envejecían. Muchos pastores estadounidenses reconocen que el fervor en la oración y el amor por la Biblia de los hermanos latinos les ha recordado lo esencial. «Vosotros sois la luz del mundo» (Mateo 5:14) no es una frase para otros: es la vocación de cada creyente hispano en su barrio, su trabajo y su escuela.",
      },
      {
        type: "p",
        text: "Si quieres afianzar las bases, lee las [doctrinas protestantes fundamentales](/protestantismo/doctrinas-protestantes-fundamentales) y empieza un plan sencillo con [cómo leer la Biblia para principiantes](/biblia/como-leer-la-biblia-para-principiantes). La fe que cruzó fronteras con tus padres puede echar raíces profundas en la tierra donde Dios te ha puesto.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "protestantes-en-espana",
    title: "Protestantes en España: historia, derechos y vida de iglesia hoy",
    description:
      "De Casiodoro de Reina a las iglesias de hoy: historia del protestantismo en España, la FEREDE, tus derechos y cómo encontrar una iglesia evangélica.",
    keywords:
      "protestantes en España, iglesias evangélicas en España, historia del protestantismo en España, FEREDE, evangélicos latinoamericanos en España",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en España?",
        a: "No hay un censo religioso oficial. La Federación de Entidades Religiosas Evangélicas de España (FEREDE) estima en torno a un millón y medio de personas vinculadas a iglesias evangélicas, y el Observatorio del Pluralismo Religioso registra más de 4.600 lugares de culto evangélicos, la mayor cifra entre las confesiones minoritarias.",
      },
      {
        q: "¿Qué es la FEREDE?",
        a: "Es la Federación de Entidades Religiosas Evangélicas de España, el órgano que representa a la mayoría de iglesias protestantes ante el Estado y firmó con él el Acuerdo de Cooperación aprobado por la Ley 24/1992.",
      },
      {
        q: "¿Tiene validez civil una boda evangélica en España?",
        a: "Sí. El Acuerdo de Cooperación de 1992 reconoce efectos civiles al matrimonio celebrado ante un ministro de culto de una iglesia de la FEREDE, siempre que se cumplan los trámites previos y la inscripción en el Registro Civil.",
      },
      {
        q: "¿Mis hijos pueden recibir clase de religión evangélica en la escuela?",
        a: "Sí. La enseñanza religiosa evangélica está prevista en el Acuerdo de Cooperación. Los padres deben solicitarla en el centro educativo, normalmente al formalizar la matrícula.",
      },
    ],
    sources: [
      { label: "FEREDE — Federación de Entidades Religiosas Evangélicas de España", url: "https://www.ferede.es/" },
      { label: "Observatorio del Pluralismo Religioso en España", url: "https://www.observatorioreligion.es/" },
      {
        label: "BOE — Ley 24/1992, Acuerdo de Cooperación del Estado con la FEREDE",
        url: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-24853",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Cada vez que un lector abre una Biblia Reina-Valera, sostiene en sus manos un fruto de la Reforma española. Casiodoro de Reina, un monje jerónimo de Sevilla, tuvo que huir de su país para traducir las Escrituras al castellano. Cuatro siglos y medio después, España cuenta con miles de iglesias evangélicas, muchas de ellas llenas de latinoamericanos que llegaron con su Biblia bajo el brazo. Esta guía recorre esa historia, explica los derechos que hoy tienen los protestantes en España y ofrece consejos para quien busca congregación, sea español de nacimiento o recién llegado.",
      },
      { type: "h2", text: "La Reforma que España casi no conoció" },
      {
        type: "p",
        text: "En la década de 1550 surgieron en Sevilla y Valladolid círculos que leían la Biblia y los escritos reformados. En el monasterio de San Isidoro del Campo, junto a Sevilla, varios monjes jerónimos abrazaron la justificación por la fe. La Inquisición los descubrió: entre 1559 y 1562 se celebraron autos de fe en Valladolid y Sevilla, y decenas de personas fueron condenadas. Otros lograron escapar a tiempo.",
      },
      {
        type: "p",
        text: "Entre los que huyeron estaban Casiodoro de Reina y Cipriano de Valera. Reina publicó en Basilea, en 1569, la primera Biblia completa traducida al castellano desde las lenguas originales, conocida como «Biblia del Oso» por el grabado de su portada. Valera la revisó y la publicó en Ámsterdam en 1602. De esa obra nace la tradición Reina-Valera, incluida la revisión de 1909 que usamos en este sitio. Antes que ellos, Francisco de Enzinas había traducido el Nuevo Testamento (Amberes, 1543) y Juan de Valdés había escrito obras de piedad leídas en toda Europa. Puedes conocer a otros protagonistas en [líderes de la Reforma además de Lutero](/protestantismo/lideres-de-la-reforma-ademas-de-lutero).",
      },
      { type: "h2", text: "Del siglo XIX a la libertad religiosa" },
      {
        type: "p",
        text: "Durante casi tres siglos la fe protestante fue clandestina o extranjera en España. En la década de 1830 el británico George Borrow recorrió el país vendiendo Biblias, una aventura que contó en «La Biblia en España». La Revolución de 1868 y la Constitución de 1869 abrieron una breve ventana de libertad de cultos: nacieron entonces la Iglesia Evangélica Española y, poco después, la Iglesia Española Reformada Episcopal. Familias como la de Federico Fliedner fundaron escuelas, hospitales y editoriales en Madrid.",
      },
      {
        type: "p",
        text: "Bajo el franquismo los protestantes sufrieron cierres de capillas, dificultades para casarse civilmente y para enterrar a sus muertos. La Ley de Libertad Religiosa de 1967 trajo una tolerancia limitada. El cambio de fondo llegó con la Constitución de 1978, cuyo artículo 16 garantiza la libertad religiosa y declara que ninguna confesión tendrá carácter estatal, y con la Ley Orgánica 7/1980 de Libertad Religiosa.",
      },
      { type: "h2", text: "El Acuerdo de 1992 y tus derechos" },
      {
        type: "p",
        text: "En 1992 el Estado firmó un Acuerdo de Cooperación con la FEREDE, aprobado por la Ley 24/1992. Para un creyente evangélico en España eso se traduce en derechos concretos:",
      },
      {
        type: "ul",
        items: [
          "Matrimonio evangélico con efectos civiles, celebrado ante un ministro de culto de una iglesia federada.",
          "Clase de religión evangélica en los colegios públicos y concertados, si los padres la solicitan.",
          "Asistencia religiosa evangélica en hospitales, centros penitenciarios y Fuerzas Armadas.",
          "Protección legal de los lugares de culto y reconocimiento de los ministros de culto.",
          "Posibilidad de inscribir la iglesia en el Registro de Entidades Religiosas del Estado.",
        ],
      },
      { type: "h2", text: "Cómo es hoy el protestantismo español" },
      {
        type: "p",
        text: "El Observatorio del Pluralismo Religioso registra más de 4.600 lugares de culto evangélicos, más de la mitad de todos los de confesiones minoritarias, con especial concentración en Madrid, Cataluña, Andalucía y la Comunidad Valenciana. La FEREDE calcula en torno a un millón y medio de personas vinculadas a iglesias evangélicas. Tres corrientes explican buena parte de ese crecimiento.",
      },
      { type: "h3", text: "Las iglesias históricas" },
      {
        type: "p",
        text: "Bautistas, Hermanos, Iglesia Evangélica Española, reformados y otras comunidades que sobrevivieron a la persecución. Suelen ser pequeñas, con una enorme memoria de fidelidad y un fuerte compromiso con la enseñanza bíblica.",
      },
      { type: "h3", text: "El pueblo gitano y la Iglesia Filadelfia" },
      {
        type: "p",
        text: "Desde los años sesenta, un movimiento evangélico de raíz pentecostal se ha extendido entre los gitanos españoles. La Iglesia Evangélica Filadelfia reúne a miles de familias y ha transformado barrios enteros mediante la conversión, la lucha contra la droga y la dignificación de una comunidad históricamente marginada.",
      },
      { type: "h3", text: "Los inmigrantes latinoamericanos" },
      {
        type: "p",
        text: "La llegada de venezolanos, colombianos, hondureños, ecuatorianos, peruanos, dominicanos y otros hispanoamericanos ha llenado templos y fundado cientos de congregaciones nuevas. Para muchos españoles, el primer contacto con una iglesia evangélica ha sido un compañero de trabajo latinoamericano que los invitó a un culto.",
      },
      { type: "h2", text: "Si acabas de llegar de Latinoamérica" },
      {
        type: "p",
        text: "Compartir el idioma no significa compartir la cultura. España es uno de los países más secularizados de Europa y, al mismo tiempo, un país con siglos de catolicismo cultural. Algunas claves para vivir allí la fe con sabiduría:",
      },
      {
        type: "ul",
        items: [
          "Aprende a hablar del evangelio sin las expresiones que en tu país todos entendían. Muchos españoles nunca han abierto una Biblia y asocian «evangélico» con una secta.",
          "No vivas solo dentro de la burbuja latina. Busca amistades con españoles y participa en la vida del barrio: «procurad la paz de la ciudad» (Jeremías 29:7).",
          "Respeta el catolicismo de tus vecinos sin renunciar a la claridad sobre la gracia. La guía [protestantes y católicos: diferencias clave](/protestantismo/diferencias-entre-protestantes-y-catolicos) te ayudará a conversar con caridad.",
          "Si tu iglesia no está inscrita en el Registro de Entidades Religiosas ni vinculada a la FEREDE, pregunta por qué. La inscripción protege a la congregación y a sus miembros.",
        ],
      },
      { type: "h2", text: "Cómo encontrar una iglesia evangélica en España" },
      {
        type: "p",
        text: "El directorio de lugares de culto del Observatorio del Pluralismo Religioso permite buscar iglesias por municipio, y la propia FEREDE y los consejos evangélicos autonómicos orientan sobre congregaciones de cada zona. Visita varias antes de decidir y fíjate en lo esencial: que se predique la Escritura, que [el evangelio](/protestantismo/que-es-el-evangelio) se anuncie con claridad, que haya liderazgo con rendición de cuentas y una comunidad donde puedas servir. La guía de [principales denominaciones protestantes](/protestantismo/principales-denominaciones-protestantes) te ayudará a entender los nombres que encontrarás.",
      },
      { type: "h2", text: "Una herencia que vuelve a casa" },
      {
        type: "p",
        text: "Hay algo conmovedor en la historia del protestantismo español. Los reformadores de Sevilla tuvieron que huir para darle a su pueblo la Biblia en castellano; esa Biblia viajó a América, formó a generaciones de creyentes y hoy regresa a España en las maletas de sus nietos espirituales. Pablo escribió: «no me avergüenzo del evangelio: porque es potencia de Dios para salud a todo aquel que cree» (Romanos 1:16, RV1909). Ese mismo evangelio sigue abriéndose camino en las calles de Madrid, Barcelona, Sevilla o Valencia.",
      },
      {
        type: "p",
        text: "Para profundizar, lee la [historia de la Reforma protestante](/protestantismo/historia-de-la-reforma-protestante) y [qué es Sola Scriptura](/estudio-biblico/que-es-sola-scriptura), el principio por el que Reina y Valera arriesgaron la vida.",
      },
    ],
  },
  {
    pillar: "vida-cristiana",
    slug: "ser-protestante-en-paises-desarrollados",
    title: "Ser protestante en países desarrollados: guía práctica",
    description:
      "Canadá, Alemania, Suiza, Escandinavia, Reino Unido o Australia: cómo vivir la fe evangélica, buscar iglesia y criar hijos en países ricos y secularizados.",
    keywords:
      "ser cristiano en países desarrollados, iglesia evangélica en Europa, cristianos hispanos en Canadá, fe en países secularizados, iglesia en español en Alemania y Suiza",
    published: "2026-11-29",
    readMinutes: 7,
    faq: [
      {
        q: "¿Qué es el impuesto eclesiástico de Alemania?",
        a: "Las personas registradas como miembros de la Iglesia católica o de una iglesia regional protestante pagan un recargo del 8 % o 9 % sobre su impuesto sobre la renta, según el estado federado. Las iglesias libres evangélicas, como bautistas o pentecostales, no lo cobran: se sostienen con ofrendas voluntarias.",
      },
      {
        q: "¿Hay iglesias evangélicas en español en Europa y Canadá?",
        a: "Sí. En casi todas las grandes ciudades de Europa occidental, Canadá y Australia existen congregaciones hispanas, muchas veces alojadas en templos de iglesias locales. Pregunta en iglesias evangélicas de la ciudad y en redes de creyentes latinoamericanos.",
      },
      {
        q: "¿Cómo hablo de Cristo en una sociedad donde casi nadie cree?",
        a: "Con paciencia, amistad y preguntas. En sociedades secularizadas el evangelio suele avanzar a través de relaciones largas, hospitalidad y respuestas honestas a preguntas profundas, más que mediante campañas masivas.",
      },
    ],
    sources: [
      { label: "Pew Research Center — Religión en Europa occidental", url: "https://www.pewresearch.org/religion/2018/05/29/being-christian-in-western-europe/" },
      { label: "PNUD — Índice de Desarrollo Humano", url: "https://hdr.undp.org/data-center/human-development-index" },
    ],
    blocks: [
      {
        type: "p",
        text: "Los países con el índice de desarrollo humano más alto del mundo (Noruega, Suiza, Alemania, Países Bajos, Suecia, Dinamarca, Canadá, Australia, Reino Unido, Japón y otros) ofrecen salarios dignos, seguridad y buenos servicios públicos. Por eso atraen a miles de latinoamericanos y españoles. Muchos de ellos llegan con una fe evangélica viva y se encuentran con algo inesperado: templos centenarios casi vacíos, compañeros de trabajo que jamás han leído la Biblia y un ritmo de vida que deja poco espacio para Dios. Esta guía ofrece orientación bíblica y práctica para no perder la fe, y para compartirla, en sociedades ricas y secularizadas. Si vives en EE. UU. o en España, tenemos guías específicas sobre [protestantes hispanos en Estados Unidos](/protestantismo/protestantes-hispanos-en-estados-unidos) y [protestantes en España](/protestantismo/protestantes-en-espana).",
      },
      { type: "h2", text: "La paradoja: tierra de la Reforma, iglesias vacías" },
      {
        type: "p",
        text: "Muchos de estos países fueron cuna del protestantismo. Lutero predicó en Alemania; Zuinglio y Calvino reformaron Zúrich y Ginebra; Escandinavia adoptó la fe luterana; Escocia, la presbiteriana; los Países Bajos, la reformada. Hoy, sin embargo, la asistencia semanal al culto en buena parte de Europa occidental es muy baja, y una parte creciente de la población se declara sin religión. Las encuestas de Pew muestran que, aunque muchos europeos todavía se identifican como cristianos, pocos practican la fe con regularidad.",
      },
      {
        type: "p",
        text: "No es una ley inevitable. Corea del Sur, uno de los países más desarrollados de Asia, tiene cerca de una quinta parte de su población protestante. Y en las mismas ciudades europeas donde cierran parroquias, abren iglesias de africanos, latinoamericanos, iraníes o chinos. El desarrollo económico no expulsa a Dios; lo que hace es poner a prueba si nuestra fe depende de la necesidad o de Cristo.",
      },
      { type: "h2", text: "Conocer el paisaje eclesiástico de cada país" },
      {
        type: "p",
        text: "Antes de buscar congregación conviene entender cómo se organiza la vida religiosa del país, porque las reglas cambian mucho de un lugar a otro.",
      },
      { type: "h3", text: "Alemania y Suiza" },
      {
        type: "p",
        text: "En Alemania, quien se registra como miembro de la Iglesia católica o de una iglesia regional protestante (Landeskirche) paga el impuesto eclesiástico, un recargo del 8 % o 9 % sobre el impuesto sobre la renta. Al rellenar los formularios de empadronamiento te preguntarán tu religión: lo que respondas tiene consecuencias fiscales. Las iglesias libres (Freikirchen), como bautistas, menonitas, pentecostales o comunidades evangélicas independientes, no cobran ese impuesto y viven de ofrendas. Suiza tiene un sistema parecido, organizado por cantones.",
      },
      { type: "h3", text: "Escandinavia" },
      {
        type: "p",
        text: "Dinamarca mantiene una iglesia luterana nacional; Suecia la separó del Estado en el año 2000 y Noruega dio pasos parecidos entre 2012 y 2017. Muchos nórdicos siguen siendo miembros formales de la iglesia luterana, pero la asistencia es baja. Junto a ella existen iglesias libres, pentecostales y congregaciones de inmigrantes con mucha vida.",
      },
      { type: "h3", text: "Reino Unido, Canadá y Australia" },
      {
        type: "p",
        text: "En Inglaterra la Iglesia anglicana sigue siendo la iglesia establecida, y en Escocia la Iglesia de Escocia es presbiteriana. Canadá y Australia, más multiculturales, tienen una oferta amplia de iglesias evangélicas, muchas de ellas con ministerios en español, portugués o chino. En estos tres países es relativamente fácil encontrar congregaciones de habla hispana en las grandes ciudades.",
      },
      { type: "h3", text: "Japón" },
      {
        type: "p",
        text: "Los cristianos son alrededor del 1 % de la población. Muchos latinoamericanos de origen japonés que viven allí sostienen iglesias en español y portugués que funcionan como verdaderas misiones en medio de una cultura que apenas conoce el evangelio.",
      },
      { type: "h2", text: "Los peligros de la abundancia" },
      {
        type: "p",
        text: "La Biblia no condena la prosperidad, pero sí advierte contra su engaño. Jesús dijo: «Mirad, y guardaos de toda avaricia; porque la vida del hombre no consiste en la abundancia de los bienes que posee» (Lucas 12:15, RV1909). Y Pablo mandó a Timoteo: «A los ricos de este siglo manda que no sean altivos, ni pongan la esperanza en la incertidumbre de las riquezas, sino en el Dios vivo» (1 Timoteo 6:17, RV1909).",
      },
      {
        type: "ul",
        items: [
          "La comodidad: cuando todo funciona (sanidad, pensiones, seguridad), es fácil dejar de orar porque parece que no hace falta.",
          "El individualismo: la cultura valora la autonomía por encima de la comunidad, y la iglesia empieza a parecer opcional.",
          "La agenda llena: deportes de los hijos, viajes de fin de semana y cursos compiten con el domingo.",
          "El silencio social: en muchas sociedades hablar de fe se considera de mal gusto, y el creyente aprende a callar.",
        ],
      },
      {
        type: "p",
        text: "La respuesta no es huir del mundo, sino ordenar la vida alrededor de Cristo: congregarse con constancia («No dejando nuestra congregación, como algunos tienen por costumbre», Hebreos 10:25, RV1909), practicar la generosidad y cultivar hábitos sencillos como los que propone [discipulado en la vida diaria](/vida-cristiana/discipulado-en-la-vida-diaria).",
      },
      { type: "h2", text: "Buscar iglesia en otro idioma" },
      {
        type: "p",
        text: "Muchos hispanos en Europa o Canadá dudan entre una iglesia en español y una en el idioma local. Una sugerencia equilibrada: si acabas de llegar, una congregación en tu lengua te dará raíces y apoyo; al mismo tiempo, aprende el idioma del país y busca alguna forma de comunión con creyentes locales, como un grupo de estudio, una iglesia local que acoja tu congregación o un culto mensual en el idioma del país. Apocalipsis describe una iglesia «de todas gentes y linajes y pueblos y lenguas» (Apocalipsis 7:9, RV1909); vivir entre culturas es un anticipo de esa visión.",
      },
      {
        type: "ul",
        items: [
          "Comprueba que la iglesia confiese la autoridad de la Escritura y [el evangelio de la gracia](/protestantismo/que-es-el-evangelio).",
          "Infórmate de si está registrada legalmente en el país y de cómo rinde cuentas su liderazgo.",
          "Pregunta por grupos pequeños y por el trabajo con niños y jóvenes.",
          "Desconfía de grupos aislados que te pidan cortar el contacto con otras iglesias o que exijan dinero para recibir bendiciones.",
        ],
      },
      { type: "h2", text: "Criar hijos creyentes en una sociedad poscristiana" },
      {
        type: "p",
        text: "En la escuela tus hijos quizá sean los únicos que oran antes de comer o que van a la iglesia. Eso puede ser una carga o una oportunidad. La fe que sobrevive a la adolescencia suele ser la que se ha vivido en casa con coherencia, no solo la que se ha escuchado en el culto.",
      },
      {
        type: "ul",
        items: [
          "Hablen en casa de las preguntas que los niños oyen en la escuela: ciencia y fe, sexualidad, otras religiones. Mejor que las escuchen primero de sus padres.",
          "Conecten a los adolescentes con otros jóvenes cristianos, aunque haya que viajar o usar encuentros regionales.",
          "Muestren que la fe produce alegría, hospitalidad y servicio, no solo prohibiciones.",
          "Oren juntos por los compañeros de clase y por los vecinos.",
        ],
      },
      {
        type: "p",
        text: "Encontrarás ideas en [enseñar la Biblia a los niños en casa](/vida-cristiana/ensenar-la-biblia-a-los-ninos-en-casa) y en la [oración por la unidad familiar](/oraciones/oracion-por-la-unidad-familiar).",
      },
      { type: "h2", text: "Testificar en una cultura que ya no pregunta por Dios" },
      {
        type: "p",
        text: "En sociedades secularizadas la mayoría no rechaza el cristianismo tras estudiarlo: simplemente no lo conoce. Eso cambia la forma de evangelizar. Pedro pidió estar «siempre aparejados para responder con mansedumbre y reverencia a cada uno que os demande razón de la esperanza que hay en vosotros» (1 Pedro 3:15, RV1909). La palabra clave es «demande»: en estos países el testimonio empieza muchas veces cuando alguien se sorprende de cómo vives.",
      },
      {
        type: "ul",
        items: [
          "Abre tu casa. La hospitalidad latina es un regalo enorme en culturas donde la gente rara vez invita a su hogar.",
          "Sé un trabajador honrado y un vecino fiable. La integridad abre puertas que los argumentos no abren.",
          "Invita a leer juntos un evangelio. El [estudio del Evangelio de Juan](/estudio-biblico/estudio-del-evangelio-de-juan) es un buen punto de partida.",
          "Ten paciencia. En contextos secularizados el camino hacia la fe suele durar años, y Dios usa muchas conversaciones.",
        ],
      },
      { type: "h2", text: "Peregrinos con raíces" },
      {
        type: "p",
        text: "«Porque no tenemos aquí ciudad permanente, mas buscamos la por venir» (Hebreos 13:14, RV1909). El creyente que vive en un país rico y lejano sabe dos cosas a la vez: que su hogar definitivo está con Cristo y que, mientras tanto, Dios lo ha plantado en esa ciudad para bendecirla. Ni la nostalgia ni la asimilación total son el camino. El camino es la fidelidad: congregarse, servir, orar y dar razón de la esperanza en el idioma que haga falta.",
      },
      {
        type: "p",
        text: "Si sientes que tu fe se ha enfriado lejos de casa, vuelve a lo básico con [cómo leer la Biblia para principiantes](/biblia/como-leer-la-biblia-para-principiantes) y [oraciones para fortalecer la fe](/oraciones/oraciones-para-fortalecer-la-fe). Dios no se quedó en tu país de origen: fue contigo.",
      },
    ],
  },
];
