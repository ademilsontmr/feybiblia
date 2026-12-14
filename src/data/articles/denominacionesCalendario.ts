import type { ProtestantArticle } from "../articleTypes";

/**
 * Group E: Hispanic Pentecostal / holiness denominations and the Protestant calendar
 * (Reformation Day, Holy Week, New Year's Eve watch night, Bible Day). Published 2026-11-29.
 */
export const denominacionesCalendarioArticles: ProtestantArticle[] = [
  {
    pillar: "protestantismo",
    slug: "asambleas-de-dios-explicadas",
    title: "Asambleas de Dios: historia, creencias y presencia hispana",
    description:
      "Qué son las Asambleas de Dios: su origen en Hot Springs en 1914, sus 16 verdades fundamentales, su gobierno cooperativo y su fuerza en el mundo hispano.",
    keywords:
      "Asambleas de Dios, qué creen las Asambleas de Dios, historia de las Asambleas de Dios, Asambleas de Dios 16 verdades fundamentales, Asambleas de Dios hispanas",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuándo y dónde se fundaron las Asambleas de Dios?",
        a: "En abril de 1914, en Hot Springs (Arkansas, EE. UU.), unos trescientos predicadores y laicos pentecostales se reunieron en un concilio general y formaron el Concilio General de las Asambleas de Dios. La sede nacional está hoy en Springfield, Misuri.",
      },
      {
        q: "¿Las Asambleas de Dios creen que hay que hablar en lenguas para ser salvo?",
        a: "No. Enseñan que la salvación es por gracia mediante la fe en Cristo. Lo que afirman es que el bautismo en el Espíritu Santo es una experiencia posterior a la conversión y que su evidencia física inicial es hablar en otras lenguas. Son dos cosas distintas.",
      },
      {
        q: "¿Las Asambleas de Dios son neopentecostales?",
        a: "No. Son una denominación pentecostal clásica, con declaración doctrinal, credenciales ministeriales y estructura de distritos. Las redes neopentecostales suelen girar en torno a un apóstol o líder fundador y a énfasis como la prosperidad, que las Asambleas de Dios han criticado oficialmente.",
      },
      {
        q: "¿En qué países hispanos hay Asambleas de Dios?",
        a: "Están presentes en prácticamente todos los países de habla hispana, cada uno con su propia organización nacional afiliada a la Fraternidad Mundial de las Asambleas de Dios. En EE. UU. tienen más de una docena de distritos hispanos.",
      },
    ],
    sources: [
      { label: "Wikipedia — Assemblies of God USA (historia, doctrina y estructura)", url: "https://en.wikipedia.org/wiki/Assemblies_of_God_USA" },
      { label: "Assemblies of God — Statement of Fundamental Truths", url: "https://ag.org/Beliefs/Statement-of-Fundamental-Truths" },
      { label: "Assemblies of God — Media kit con datos estadísticos (2024)", url: "https://ag.org/-/media/AGORG/Downloads/Press/AG_media-kit_060524.pdf" },
    ],
    blocks: [
      {
        type: "p",
        text: "Las Asambleas de Dios son una de las denominaciones pentecostales más grandes del mundo y, en muchos barrios de América Latina y de Estados Unidos, la iglesia evangélica más cercana. Nacieron en 1914 en Hot Springs (Arkansas) como una comunión de iglesias pentecostales que quería cooperar sin perder su autonomía local. Creen en la autoridad de la Biblia, la salvación por gracia mediante la fe, el bautismo en el Espíritu Santo con la evidencia inicial de hablar en lenguas, la sanidad divina y la segunda venida de Cristo. Este artículo explica su historia, su doctrina, su forma de gobierno y su presencia hispana. Para el panorama general del movimiento, conviene leer primero [la tradición pentecostal explicada](/protestantismo/iglesia-pentecostal-explicada).",
      },
      { type: "h2", text: "Origen: el concilio de Hot Springs en 1914" },
      {
        type: "p",
        text: "El avivamiento de la calle Azusa (Los Ángeles, 1906) dejó cientos de congregaciones pentecostales dispersas, sin credenciales comunes, sin un plan misionero ordenado y con frecuentes conflictos doctrinales. En abril de 1914, unos trescientos predicadores y laicos de una veintena de estados y de algunos países extranjeros se reunieron en la Grand Opera House de Hot Springs. De allí salió el Concilio General de las Asambleas de Dios. Eudorus N. Bell fue elegido como su primer presidente, y a finales de ese mismo año ya figuraban más de quinientos ministros.",
      },
      {
        type: "p",
        text: "Los fundadores no querían crear una denominación rígida, sino una fraternidad que coordinara la formación de pastores, la publicación de literatura y, sobre todo, las misiones. Por eso, desde el primer concilio se organizó una oficina de misiones foráneas. Esa vocación misionera explica en buena parte por qué las Asambleas de Dios crecieron tanto en América Latina, África y Asia durante el siglo XX.",
      },
      { type: "h3", text: "La controversia de 1916" },
      {
        type: "p",
        text: "Dos años después surgió una disputa sobre la Trinidad: un sector del movimiento, conocido como «unicitario» o «solo Jesús», bautizaba únicamente en el nombre de Jesús y negaba la distinción de personas en Dios. En 1916 el concilio adoptó la Declaración de Verdades Fundamentales, que afirma con claridad la doctrina trinitaria. Muchos ministros unicitarios se retiraron y formaron otras organizaciones. Desde entonces, las Asambleas de Dios forman parte del pentecostalismo trinitario, en continuidad con la fe histórica de la Iglesia sobre [la Trinidad](/protestantismo/que-es-la-trinidad).",
      },
      { type: "h2", text: "Qué creen: las 16 verdades fundamentales" },
      {
        type: "p",
        text: "La declaración doctrinal tiene dieciséis artículos. Buena parte de ellos coincide con lo que creen bautistas, presbiterianos o metodistas: la inspiración de la Escritura, un solo Dios en tres personas, la deidad de Cristo, la caída del ser humano y la salvación por gracia. Lo distintivo aparece en la doctrina del Espíritu Santo y en la escatología.",
      },
      {
        type: "ul",
        items: [
          "La Biblia es inspirada por Dios y es la regla infalible de fe y conducta.",
          "La salvación se recibe por arrepentimiento hacia Dios y fe en Jesucristo; la evidencia es una vida nueva.",
          "Dos ordenanzas: el bautismo en agua por inmersión de creyentes y la Santa Cena.",
          "El bautismo en el Espíritu Santo es una experiencia distinta de la conversión y posterior a ella, que da poder para el servicio.",
          "La evidencia física inicial de ese bautismo es hablar en otras lenguas, como en Hechos 2:4.",
          "La santificación es una obra progresiva: el creyente crece en santidad a lo largo de la vida.",
          "La sanidad divina está provista en la obra redentora de Cristo.",
          "La esperanza bienaventurada: el arrebatamiento de la Iglesia y el reinado milenial de Cristo.",
        ],
      },
      {
        type: "p",
        text: "El texto clave para la doctrina de la evidencia inicial es el relato de Pentecostés: «Y fueron todos llenos del Espíritu Santo, y comenzaron a hablar en otras lenguas, como el Espíritu les daba que hablasen» (Hechos 2:4, RV1909). Otras tradiciones protestantes leen ese pasaje de otra manera; el debate se presenta con detalle en [hablar en lenguas: qué dice la Biblia](/estudio-biblico/hablar-en-lenguas-que-dice-la-biblia) y en [cesacionismo vs. continuismo](/protestantismo/cesacionismo-vs-continuismo).",
      },
      { type: "h2", text: "Gobierno: una fraternidad cooperativa" },
      {
        type: "p",
        text: "Las Asambleas de Dios combinan rasgos congregacionales y presbiterianos. Cada iglesia local plenamente organizada elige a su pastor y administra sus bienes. Las iglesias se agrupan en distritos, que dan credenciales a los ministros, supervisan la disciplina pastoral y coordinan la obra. A nivel nacional, el Concilio General reúne a ministros y delegados, y elige a un superintendente general y a un presbiterio ejecutivo. La sede de EE. UU. está en Springfield, Misuri.",
      },
      {
        type: "p",
        text: "Fuera de Estados Unidos no existe una «iglesia madre» que gobierne a las demás. Cada país tiene su propio concilio nacional, autónomo, y todos se relacionan a través de la Fraternidad Mundial de las Asambleas de Dios. Así, las Asambleas de Dios de El Salvador, de Argentina o de México se gobiernan a sí mismas, aunque comparten la misma confesión de fe.",
      },
      { type: "h2", text: "Cómo es un culto de las Asambleas de Dios" },
      {
        type: "p",
        text: "El culto suele ser participativo: alabanza congregacional prolongada, oración en voz alta, lectura bíblica, predicación expositiva o temática, llamado al altar y oración por los enfermos. En muchas iglesias hay momentos de manifestación de [los dones del Espíritu](/estudio-biblico/dones-del-espiritu-santo), como lenguas con interpretación o profecía, que la denominación pide ejercer con orden, siguiendo 1 Corintios 14. Las reuniones de oración, los cultos de jóvenes y las escuelas dominicales forman parte central de la vida semanal. Si nunca has asistido a uno, la guía [¿qué pasa en un culto evangélico?](/vida-cristiana/que-pasa-en-un-culto-evangelico) te servirá de orientación.",
      },
      { type: "h2", text: "Las Asambleas de Dios en el mundo hispano" },
      {
        type: "p",
        text: "La obra hispana empezó muy pronto. En la frontera entre Texas y México, misioneros como Henry C. Ball y predicadores mexicanos y mexicoamericanos abrieron congregaciones en español en la década de 1910, y en 1918 se organizó la primera convención de iglesias hispanas de las Asambleas de Dios en Estados Unidos. Hoy la denominación cuenta con más de una docena de distritos hispanos en ese país, y según sus propios datos alrededor del 23 % de sus adherentes estadounidenses son hispanos. Para el contexto más amplio de esa comunidad, ve [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos).",
      },
      {
        type: "p",
        text: "En América Latina, las Asambleas de Dios tienen organizaciones nacionales en prácticamente todos los países hispanohablantes, y en varios de ellos están entre las denominaciones evangélicas más numerosas. Su historia está entrelazada con la de países como [El Salvador](/protestantismo/evangelicos-en-el-salvador-historia), [Guatemala](/protestantismo/evangelicos-en-guatemala-historia) o [Argentina](/protestantismo/evangelicos-en-argentina-historia). Los institutos bíblicos fueron su gran herramienta: formaron a pastores locales que pronto dirigieron la obra sin depender de misioneros extranjeros.",
      },
      { type: "h2", text: "En qué se diferencia de sus vecinos" },
      { type: "h3", text: "Frente a la Iglesia de Dios (Cleveland)" },
      {
        type: "p",
        text: "Ambas son pentecostales clásicas, pero la [Iglesia de Dios (Cleveland, Tennessee)](/protestantismo/iglesia-de-dios-cleveland-explicada) viene del movimiento de santidad y entiende la santificación como una obra definida posterior a la conversión; las Asambleas de Dios, en cambio, la ven sobre todo como un proceso. Además, la Iglesia de Dios tiene un gobierno más centralizado.",
      },
      { type: "h3", text: "Frente a bautistas y reformados" },
      {
        type: "p",
        text: "Comparten la salvación por gracia, el bautismo de creyentes y la autoridad bíblica con las [iglesias bautistas](/protestantismo/iglesia-bautista-explicada). La diferencia está en la doctrina de una segunda experiencia con el Espíritu y en la continuidad de todos los dones. Muchos bautistas y reformados son cesacionistas o, al menos, no aceptan la idea de una evidencia inicial obligatoria.",
      },
      { type: "h3", text: "Frente al neopentecostalismo" },
      {
        type: "p",
        text: "Las Asambleas de Dios tienen credenciales, rendición de cuentas y una confesión escrita. Han rechazado oficialmente los excesos de la llamada teología de la prosperidad. Las redes descritas en [neopentecostalismo explicado](/protestantismo/neopentecostalismo-explicado) suelen organizarse alrededor de un apóstol fundador y no de una estructura conciliar. Esa diferencia importa cuando alguien [elige una iglesia](/vida-cristiana/como-elegir-una-iglesia-biblica).",
      },
      { type: "h2", text: "Para reflexionar" },
      {
        type: "p",
        text: "La historia de las Asambleas de Dios muestra que un avivamiento necesita también orden, doctrina clara y estructuras que formen pastores. Sus fundadores quisieron conservar el fuego de Pentecostés sin caer en el desorden, y unir la experiencia del Espíritu con la fidelidad a la Escritura. Esa tensión sana sigue siendo un desafío para cualquier iglesia, pentecostal o no. Vale la pena leer con calma [Hechos 2](/biblia/hechos/2) y preguntarse qué significa hoy ser testigos «hasta lo último de la tierra» (Hechos 1:8, RV1909).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "iglesia-de-dios-cleveland-explicada",
    title: "Iglesia de Dios (Cleveland, Tennessee): historia y creencias",
    description:
      "La Iglesia de Dios de Cleveland, Tennessee: su origen en 1886, su paso de la santidad al pentecostalismo, su Declaración de Fe y su gobierno episcopal.",
    keywords:
      "Iglesia de Dios Cleveland Tennessee, Iglesia de Dios pentecostal historia, qué cree la Iglesia de Dios, Declaración de Fe Iglesia de Dios, Iglesia de Dios de la Profecía diferencia",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Quién fundó la Iglesia de Dios (Cleveland, Tennessee)?",
        a: "Su origen se remonta a Richard G. Spurling, un predicador bautista que el 19 de agosto de 1886 reunió a un pequeño grupo en Barney Creek (Tennessee) y formó la Unión Cristiana. Más tarde A. J. Tomlinson fue su gran organizador y primer supervisor general.",
      },
      {
        q: "¿Es lo mismo la Iglesia de Dios de Cleveland que la Iglesia de Dios de la Profecía?",
        a: "No. Tienen la misma raíz, pero se separaron en 1923, cuando A. J. Tomlinson fue apartado del liderazgo. El grupo que lo siguió dio origen a lo que hoy se conoce como Iglesia de Dios de la Profecía. Las dos tienen sede en Cleveland, Tennessee.",
      },
      {
        q: "¿Qué enseña la Iglesia de Dios sobre la santificación?",
        a: "Su Declaración de Fe enseña que la santificación sigue al nuevo nacimiento y se recibe por la fe en la sangre de Cristo, la Palabra y el Espíritu Santo. Luego viene el bautismo en el Espíritu Santo, evidenciado inicialmente por hablar en lenguas.",
      },
      {
        q: "¿Tiene relación con la Iglesia de Dios Pentecostal de Puerto Rico?",
        a: "No directamente. La Iglesia de Dios Pentecostal, Movimiento Internacional, nació en Puerto Rico y tiene su propia historia y organización. El nombre «Iglesia de Dios» lo usan varias denominaciones distintas, por eso conviene preguntar a cuál pertenece cada congregación.",
      },
    ],
    sources: [
      { label: "Church of God — Declaration of Faith (sitio oficial)", url: "https://churchofgod.org/beliefs/declaration-of-faith/" },
      { label: "Tennessee Encyclopedia — Church of God", url: "https://tennesseeencyclopedia.net/entries/church-of-god/" },
      { label: "Wikipedia — Church of God (Cleveland, Tennessee)", url: "https://en.wikipedia.org/wiki/Church_of_God_(Cleveland,_Tennessee)" },
    ],
    blocks: [
      {
        type: "p",
        text: "La Iglesia de Dios con sede en Cleveland, Tennessee, es una de las denominaciones pentecostales más antiguas del mundo. Nació en 1886 como un pequeño movimiento de reforma entre bautistas de los montes Apalaches, pasó por el movimiento de santidad y abrazó el pentecostalismo a comienzos del siglo XX. Cree en la salvación por gracia, en la santificación como obra posterior a la conversión, en el bautismo en el Espíritu Santo con la evidencia de hablar en lenguas y en la sanidad divina. Tiene un gobierno centralizado, de tipo episcopal, y una amplia presencia en América Latina y entre los hispanos de EE. UU. Para el contexto general, ve [la tradición pentecostal explicada](/protestantismo/iglesia-pentecostal-explicada).",
      },
      { type: "h2", text: "De Barney Creek a Cleveland" },
      {
        type: "p",
        text: "El 19 de agosto de 1886, en el templo de Barney Creek, en el condado de Monroe (Tennessee), el predicador bautista Richard G. Spurling y otras ocho personas formaron una asociación que llamaron Unión Cristiana. Querían volver a la sencillez del Nuevo Testamento y dejar atrás lo que consideraban credos humanos que dividían a los cristianos. Spurling fue elegido como pastor del grupo.",
      },
      {
        type: "p",
        text: "En 1896, en la escuela Shearer, cerca de Camp Creek (Carolina del Norte), un avivamiento de santidad produjo experiencias de hablar en lenguas. La reacción de algunos vecinos fue violenta: hubo casas quemadas y un lugar de reunión destruido. En 1902 el grupo se organizó como Iglesia de Santidad, y en 1903 se unió a él Ambrose J. Tomlinson, un antiguo cuáquero que pronto se convirtió en su líder. La primera Asamblea General se celebró en 1906 y en 1907 se adoptó el nombre bíblico de Iglesia de Dios. En 1909 Tomlinson fue elegido supervisor general.",
      },
      { type: "h3", text: "La división de 1923" },
      {
        type: "p",
        text: "El liderazgo de Tomlinson concentró mucha autoridad. En 1923, tras conflictos sobre finanzas y gobierno, fue apartado del cargo. Él y quienes lo siguieron continuaron por separado; de ese grupo procede la actual Iglesia de Dios de la Profecía. Por eso hoy existen en Cleveland dos sedes de denominaciones con la misma raíz. Conviene recordarlo cuando se busca información, porque los nombres se confunden con facilidad.",
      },
      { type: "h2", text: "Qué cree la Iglesia de Dios: su Declaración de Fe" },
      {
        type: "p",
        text: "La Iglesia de Dios resume su doctrina en una Declaración de Fe breve. Comparte con todo el protestantismo evangélico la inspiración de la Escritura, la Trinidad, la deidad de Cristo y la justificación por la fe. Lo característico es su herencia de santidad, que la distingue de otras iglesias pentecostales.",
      },
      {
        type: "ul",
        items: [
          "La justificación, la regeneración y el nuevo nacimiento son por fe en la sangre de Jesucristo.",
          "La santificación sigue al nuevo nacimiento, por la fe en la sangre de Cristo, la Palabra y el Espíritu Santo.",
          "La santidad es la norma de vida que Dios espera de su pueblo.",
          "El bautismo en el Espíritu Santo sigue a un corazón limpio.",
          "Hablar en otras lenguas, según el Espíritu da que se hable, es la evidencia inicial de ese bautismo.",
          "La sanidad divina está provista para todos en la expiación.",
          "La segunda venida de Cristo es premilenial: primero resucitarán los justos y serán arrebatados los santos vivos; luego Cristo reinará mil años en la tierra.",
        ],
      },
      {
        type: "p",
        text: "El versículo que mejor resume su énfasis es este: «Seguid la paz con todos, y la santidad, sin la cual nadie verá al Señor» (Hebreos 12:14, RV1909). Para la Iglesia de Dios, la santidad no es un adorno opcional, sino el fruto visible de la gracia. Junto a la Declaración, la denominación publica compromisos prácticos de conducta sobre temas como el testimonio personal, la familia o la mayordomía.",
      },
      { type: "h3", text: "¿Dos o tres obras de gracia?" },
      {
        type: "p",
        text: "Aquí está la diferencia más técnica. Las iglesias pentecostales que vienen del movimiento de santidad, como la Iglesia de Dios, hablan de una secuencia: conversión, santificación y bautismo en el Espíritu. Otras, como las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas), entienden la santificación sobre todo como un crecimiento gradual y hablan de dos momentos: conversión y bautismo en el Espíritu. El trasfondo wesleyano de esta enseñanza se explica en [el movimiento de santidad](/protestantismo/movimiento-de-santidad-nazareno).",
      },
      { type: "h2", text: "Gobierno: una iglesia episcopal y centralizada" },
      {
        type: "p",
        text: "A diferencia de las fraternidades congregacionales, la Iglesia de Dios tiene una estructura jerárquica. La Asamblea General Internacional, que se reúne cada dos años, es la máxima autoridad y elige al supervisor general, a tres asistentes y al secretario general, que junto con un consejo ejecutivo dirigen la obra. Los obispos administrativos supervisan regiones y estados, y los pastores suelen ser nombrados por esa estructura y no elegidos solo por la congregación. Los ministros pasan por tres rangos: exhortador, ministro ordenado y obispo ordenado.",
      },
      {
        type: "p",
        text: "Este modelo da unidad doctrinal y facilita las misiones, aunque exige confianza en los líderes y mecanismos claros de rendición de cuentas. Quien viene de una iglesia bautista puede extrañar la autonomía local; quien viene de una iglesia metodista reconocerá rasgos familiares. Sobre los distintos modelos bíblicos de liderazgo, puedes leer [diáconos y ancianos en la iglesia](/protestantismo/diaconos-y-ancianos-en-la-iglesia).",
      },
      { type: "h2", text: "El culto" },
      {
        type: "p",
        text: "Un culto típico de la Iglesia de Dios es ferviente y participativo: coros y alabanza, testimonios, ofrenda, predicación con llamado al arrepentimiento y oración en el altar. La oración por los enfermos, a menudo con unción de aceite según Santiago 5:14-15, es común. Practica el bautismo de creyentes por inmersión y la Santa Cena. En muchas congregaciones se celebra también el lavamiento de pies, que la denominación considera una ordenanza basada en Juan 13.",
      },
      { type: "h2", text: "Presencia hispana" },
      {
        type: "p",
        text: "La Iglesia de Dios está presente en todos los países de habla hispana y tiene en EE. UU. un ministerio hispano propio, con regiones y concilios que trabajan en español. Sus datos globales hablan de varios millones de miembros en cerca de doscientos países, y una parte muy significativa está en América Latina. Su modelo de institutos bíblicos y de supervisores nacionales permitió que la obra quedara pronto en manos de pastores latinoamericanos.",
      },
      {
        type: "p",
        text: "En el mundo hispano conviene distinguir varios nombres parecidos: la Iglesia de Dios (Cleveland), la Iglesia de Dios de la Profecía y la Iglesia de Dios Pentecostal, Movimiento Internacional, nacida en Puerto Rico, son organizaciones diferentes. Para la historia de los evangélicos en la isla, ve [evangélicos en Puerto Rico](/protestantismo/evangelicos-en-puerto-rico-historia).",
      },
      { type: "h2", text: "Qué podemos aprender" },
      {
        type: "p",
        text: "La historia de la Iglesia de Dios comienza con un puñado de creyentes que querían volver a la Biblia y vivir en santidad, aun pagando un precio social alto. Su insistencia en que la gracia transforma la conducta es un llamado útil para toda la iglesia evangélica, que a veces separa la fe de la vida. Al mismo tiempo, su historia de divisiones recuerda que ninguna estructura reemplaza la humildad de los líderes. La meta sigue siendo la que pide Pablo: «el Dios de paz os santifique en todo» (1 Tesalonicenses 5:23, RV1909). Si quieres profundizar en la obra del Espíritu, lee [¿quién es el Espíritu Santo?](/protestantismo/quien-es-el-espiritu-santo).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "iglesia-cuadrangular-explicada",
    title: "Iglesia Cuadrangular: origen, creencias y qué significa su nombre",
    description:
      "La Iglesia del Evangelio Cuadrangular: Aimee Semple McPherson, el Templo Angelus de 1923, Cristo como Salvador, Bautizador, Sanador y Rey que viene.",
    keywords:
      "Iglesia Cuadrangular, qué es la Iglesia Cuadrangular, Iglesia del Evangelio Cuadrangular creencias, Aimee Semple McPherson historia, por qué se llama cuadrangular",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Por qué se llama «cuadrangular»?",
        a: "Porque resume el mensaje en cuatro aspectos del ministerio de Jesús: Salvador, Bautizador con el Espíritu Santo, Sanador y Rey que pronto viene. La imagen proviene de la visión de Ezequiel 1, con sus cuatro rostros, que Aimee Semple McPherson relacionó con esas cuatro facetas de Cristo.",
      },
      {
        q: "¿Quién fundó la Iglesia Cuadrangular?",
        a: "La evangelista Aimee Semple McPherson, en Los Ángeles. El Templo Angelus se inauguró el 1 de enero de 1923 y la denominación se constituyó legalmente como Iglesia Internacional del Evangelio Cuadrangular a finales de 1927.",
      },
      {
        q: "¿La Iglesia Cuadrangular permite pastoras?",
        a: "Sí. Desde su fundación, por una mujer, la Iglesia Cuadrangular ha reconocido el ministerio pastoral femenino. Es uno de los rasgos que la distinguen de muchas otras denominaciones evangélicas.",
      },
      {
        q: "¿Es igual a las Asambleas de Dios?",
        a: "Son primas cercanas dentro del pentecostalismo clásico y comparten casi toda la doctrina. Las diferencias están sobre todo en su historia, su gobierno más centralizado y la forma de presentar el mensaje en torno al «evangelio cuadrangular».",
      },
    ],
    sources: [
      { label: "The Foursquare Church — Our History (sitio oficial)", url: "https://www.foursquare.org/about/history/" },
      { label: "The Foursquare Church — What we believe", url: "https://www.foursquare.org/about/beliefs/" },
      { label: "Wikipedia — Foursquare Church", url: "https://en.wikipedia.org/wiki/Foursquare_Church" },
    ],
    blocks: [
      {
        type: "p",
        text: "La Iglesia Cuadrangular, cuyo nombre oficial es Iglesia Internacional del Evangelio Cuadrangular, es una denominación pentecostal fundada en Los Ángeles por la evangelista Aimee Semple McPherson en la década de 1920. Su nombre resume su predicación: Jesucristo es Salvador, Bautizador con el Espíritu Santo, Sanador y Rey que pronto viene. Doctrinalmente pertenece al pentecostalismo clásico y trinitario, con un fuerte énfasis en la evangelización, la oración por los enfermos y el ministerio de hombres y mujeres. Hoy tiene presencia en unos 150 países, incluidos muchos de habla hispana. Si buscas el panorama general del movimiento, lee antes [la tradición pentecostal explicada](/protestantismo/iglesia-pentecostal-explicada).",
      },
      { type: "h2", text: "Aimee Semple McPherson y el Templo Angelus" },
      {
        type: "p",
        text: "Aimee Semple McPherson, nacida en Canadá, fue una de las predicadoras más conocidas de su época. Tras años como evangelista itinerante por Estados Unidos, se estableció en Los Ángeles. El 1 de enero de 1923 inauguró el Templo Angelus, en el barrio de Echo Park, un gran auditorio que reunía a miles de personas y que muchos consideran la primera megaiglesia de Estados Unidos. Desde allí organizó escuelas bíblicas, programas de radio y una amplia obra social, especialmente durante la Gran Depresión, cuando el templo repartía comida y ropa a familias necesitadas.",
      },
      {
        type: "p",
        text: "A medida que surgían congregaciones afines en otras ciudades, se dio el paso de constituir una denominación. La Iglesia Internacional del Evangelio Cuadrangular quedó constituida legalmente en Los Ángeles a finales de diciembre de 1927. Tras la muerte de la fundadora en 1944, su hijo Rolf K. McPherson presidió la iglesia durante 44 años. Para formar pastores se fundó un instituto bíblico, hoy Life Pacific University.",
      },
      { type: "h2", text: "El evangelio cuadrangular" },
      {
        type: "p",
        text: "La expresión «evangelio cuadrangular» se inspira en la visión de Ezequiel 1, donde aparecen seres con cuatro rostros: de hombre, de león, de buey y de águila. McPherson vio allí una figura de cuatro aspectos del ministerio de Cristo. No se trata de cuatro evangelios distintos, sino de cuatro maneras de anunciar al mismo Cristo, que según la iglesia «es el mismo ayer, y hoy, y por los siglos» (Hebreos 13:8, RV1909).",
      },
      {
        type: "ul",
        items: [
          "Jesús Salvador: perdona los pecados de quien se arrepiente y cree en él.",
          "Jesús Bautizador con el Espíritu Santo: da poder para vivir y testificar.",
          "Jesús Sanador: la iglesia ora por los enfermos y cree que Dios sigue sanando.",
          "Jesús Rey que viene: la esperanza de su regreso inspira la santidad y la misión.",
        ],
      },
      {
        type: "p",
        text: "Curiosamente, una fórmula muy parecida, con Cristo como Salvador, Santificador, Sanador y Rey que viene, la había usado antes A. B. Simpson, fundador de la [Alianza Cristiana y Misionera](/protestantismo/alianza-cristiana-y-misionera-explicada). La diferencia es reveladora: donde Simpson hablaba de santificación, McPherson habló de bautismo en el Espíritu, en línea con el pentecostalismo.",
      },
      { type: "h2", text: "Qué cree la Iglesia Cuadrangular: su Declaración de Fe" },
      {
        type: "p",
        text: "McPherson redactó una Declaración de Fe que la iglesia mantiene como base doctrinal. Afirma la inspiración de la Escritura, la Trinidad, la deidad y la obra expiatoria de Cristo, la salvación por gracia mediante la fe, el bautismo de creyentes en agua, la Santa Cena, el bautismo en el Espíritu Santo como experiencia posterior a la conversión, la sanidad divina y la segunda venida de Cristo. La iglesia la presenta hoy en veintidós artículos.",
      },
      {
        type: "p",
        text: "En la práctica, la Iglesia Cuadrangular espera que los creyentes busquen el bautismo en el Espíritu y considera que hablar en lenguas acompaña esa experiencia, pero su tono suele ser pastoral y poco polémico. Los temas que separan a pentecostales de otras tradiciones se tratan en [hablar en lenguas: qué dice la Biblia](/estudio-biblico/hablar-en-lenguas-que-dice-la-biblia).",
      },
      { type: "h2", text: "Cómo es un culto cuadrangular" },
      {
        type: "p",
        text: "El culto de una iglesia cuadrangular se parece mucho al de otras iglesias pentecostales clásicas: un tiempo largo de alabanza congregacional, oración en voz alta, lectura de la Escritura, predicación y un llamado final a recibir a Cristo, a buscar la llenura del Espíritu o a recibir oración por sanidad. Desde los días del Templo Angelus, la denominación ha dado mucha importancia a la música, a la oración continua y a la ayuda práctica a los necesitados. Practica el bautismo de creyentes por inmersión y celebra la Santa Cena con regularidad. En muchas congregaciones hispanas hay además cultos de oración entre semana, reuniones en casas y ministerios de jóvenes muy activos. Si nunca has asistido a un culto así, la guía [¿qué pasa en un culto evangélico?](/vida-cristiana/que-pasa-en-un-culto-evangelico) te explicará qué esperar.",
      },
      { type: "h2", text: "Gobierno y ministerio de la mujer" },
      {
        type: "p",
        text: "La iglesia heredó de su fundadora un gobierno de carácter episcopal y relativamente centralizado. En Estados Unidos, una junta directiva nombra a los principales oficiales, otorga credenciales y ordena a los ministros, mientras la convención anual es el órgano principal de decisión. Las iglesias nacionales de otros países son autónomas y se relacionan con la comunión mundial cuadrangular, que en 2012 acordó una serie de principios comunes.",
      },
      {
        type: "p",
        text: "Desde sus inicios, la Iglesia Cuadrangular ordena mujeres al ministerio pastoral. Para muchas familias evangélicas hispanas este es un rasgo llamativo, porque otras denominaciones lo rechazan. Quienes lo defienden citan a mujeres que sirvieron en el Nuevo Testamento y la promesa de Joel 2:28 citada en Pentecostés; quienes no lo aceptan apelan a pasajes como 1 Timoteo 2. Es un debate honesto entre creyentes que aman la Biblia.",
      },
      { type: "h2", text: "La Iglesia Cuadrangular en el mundo hispano" },
      {
        type: "p",
        text: "Panamá fue uno de los primeros campos misioneros en América Latina: la familia del misionero Arthur Edwards llegó en 1928 y la obra creció entre la población de habla hispana durante las décadas siguientes. En Ecuador los misioneros cuadrangulares llegaron en 1956 y la iglesia se extendió desde Quito y Guayaquil. Hoy hay iglesias cuadrangulares en buena parte de los países hispanohablantes, entre ellos Colombia, y también congregaciones en español en Estados Unidos.",
      },
      {
        type: "p",
        text: "En muchos países hispanos el nombre local es «Iglesia Cuadrangular» o «Iglesia del Evangelio Cuadrangular». Como en toda denominación grande, cada congregación tiene su carácter. Si estás evaluando una, la guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) te dará criterios concretos.",
      },
      { type: "h2", text: "Diferencias con tradiciones cercanas" },
      {
        type: "ul",
        items: [
          "Con las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas): doctrina casi idéntica; la Cuadrangular tiene un gobierno más centralizado y una historia ligada a una sola fundadora.",
          "Con la [Iglesia de Dios (Cleveland)](/protestantismo/iglesia-de-dios-cleveland-explicada): la Cuadrangular no enseña la santificación como segunda obra definida.",
          "Con el [neopentecostalismo](/protestantismo/neopentecostalismo-explicado): la Cuadrangular es una denominación con confesión escrita y credenciales, no una red en torno a un apóstol.",
          "Con el [movimiento carismático](/protestantismo/movimiento-carismatico-protestante): los carismáticos viven experiencias similares dentro de iglesias históricas; la Cuadrangular es pentecostal desde su origen.",
        ],
      },
      { type: "h2", text: "Una reflexión final" },
      {
        type: "p",
        text: "La fórmula cuadrangular tiene una virtud pastoral: obliga a poner a Jesús en el centro de cada énfasis. La sanidad, el poder del Espíritu o la profecía no son temas sueltos, sino aspectos de la obra de Cristo. Cuando una iglesia olvida esto, los dones se convierten en espectáculo; cuando lo recuerda, todo apunta al Salvador. Ese es un buen criterio para cualquier creyente, sea o no pentecostal.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "alianza-cristiana-y-misionera-explicada",
    title: "Alianza Cristiana y Misionera: historia, creencias y misión",
    description:
      "La Alianza Cristiana y Misionera: A. B. Simpson, el evangelio cuádruple, su vocación misionera, su gobierno y su presencia en Perú, Ecuador, Chile y más.",
    keywords:
      "Alianza Cristiana y Misionera, qué cree la Alianza Cristiana y Misionera, A. B. Simpson evangelio cuádruple, Iglesia Alianza Cristiana y Misionera Perú, Alianza Cristiana y Misionera es pentecostal",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿La Alianza Cristiana y Misionera es pentecostal?",
        a: "No en sentido estricto. Comparte con los pentecostales la oración por los enfermos y la apertura a los dones del Espíritu, pero no enseña que hablar en lenguas sea la evidencia necesaria de la llenura del Espíritu. Su tradición viene del movimiento de vida más profunda, de fines del siglo XIX.",
      },
      {
        q: "¿Quién fue A. B. Simpson?",
        a: "Albert Benjamin Simpson fue un pastor presbiteriano canadiense que dejó su denominación para evangelizar a personas que no asistían a ninguna iglesia en Nueva York. Fundó un instituto de formación misionera en 1882 y en 1887 organizó las dos sociedades que en 1897 formaron la Alianza.",
      },
      {
        q: "¿Qué es el evangelio cuádruple?",
        a: "Es la síntesis de Simpson: Jesucristo es Salvador, Santificador, Sanador y Rey que viene. La Alianza sigue usando esta fórmula para presentar su mensaje.",
      },
      {
        q: "¿En qué países hispanos está la Alianza?",
        a: "Tiene iglesias nacionales en varios países, entre ellos Perú, Ecuador, Chile, Argentina y Colombia. Los primeros obreros llegaron a Ecuador en 1897, y en Lima se encuentran algunas de las congregaciones aliancistas más grandes del mundo.",
      },
    ],
    sources: [
      { label: "Wikipedia — Christian and Missionary Alliance", url: "https://en.wikipedia.org/wiki/Christian_and_Missionary_Alliance" },
      {
        label: "Christian History Institute — Ecuador's evangelicals celebrated their origins",
        url: "https://christianhistoryinstitute.org/dailystory/permalink/ecuadors-evangelicals-celebrated-their-origins",
      },
      { label: "The Christian and Missionary Alliance (sitio oficial, EE. UU.)", url: "https://www.cmalliance.org/" },
    ],
    blocks: [
      {
        type: "p",
        text: "La Alianza Cristiana y Misionera es una denominación evangélica nacida en 1887 de la visión misionera del pastor A. B. Simpson. Su mensaje se resume en el «evangelio cuádruple»: Jesucristo es Salvador, Santificador, Sanador y Rey que viene. No es una iglesia pentecostal, aunque cree en la sanidad divina y en la llenura del Espíritu; tampoco encaja del todo en el molde bautista o reformado. Es, sobre todo, una iglesia nacida para la misión, y eso explica su fuerte presencia en países como Perú, Ecuador, Chile o Argentina. Para ubicarla entre las demás familias evangélicas, ve [las principales denominaciones protestantes](/protestantismo/principales-denominaciones-protestantes).",
      },
      { type: "h2", text: "A. B. Simpson y el origen de la Alianza" },
      {
        type: "p",
        text: "Albert Benjamin Simpson era un pastor presbiteriano canadiense de gran prestigio en Nueva York. Le inquietaba que las iglesias acomodadas no alcanzaran a los inmigrantes y a los pobres de la ciudad, ni a los pueblos que nunca habían oído el evangelio. Dejó el pastorado presbiteriano para iniciar una obra independiente, el Tabernáculo del Evangelio, y en 1882 fundó un instituto de formación misionera que con el tiempo se trasladó a Nyack, en el estado de Nueva York.",
      },
      {
        type: "p",
        text: "En 1887, en una convención celebrada en Old Orchard (Maine), organizó dos sociedades: la Alianza Cristiana, para la obra en Norteamérica, y la Alianza Misionera Evangélica, para la obra en otros países. En 1897 ambas se unieron y adoptaron el nombre de Alianza Cristiana y Misionera. Al principio no pretendía ser una denominación, sino una alianza de creyentes de distintas iglesias comprometidos con la misión. Con las décadas fue asumiendo funciones de iglesia, con declaración de fe formal y estructura propia.",
      },
      { type: "h2", text: "El evangelio cuádruple" },
      {
        type: "ul",
        items: [
          "Cristo Salvador: la salvación es por gracia, mediante la fe en su muerte y resurrección.",
          "Cristo Santificador: el creyente es llamado a una vida rendida y llena del Espíritu, en la que Cristo mismo vive en él.",
          "Cristo Sanador: la oración por los enfermos, con unción de aceite, es parte normal de la vida de la iglesia, como enseña Santiago 5.",
          "Cristo Rey que viene: la esperanza del regreso de Cristo impulsa a predicar a todas las naciones.",
        ],
      },
      {
        type: "p",
        text: "Para Simpson la santificación no era tanto un estado de perfección como una persona: Cristo habitando en el creyente. La Alianza enseña una forma modificada de la teología de Keswick, que llama a una entrega decidida a Dios seguida de una vida de crecimiento. Se distingue así de la enseñanza wesleyana de la entera santificación, presentada en [el movimiento de santidad](/protestantismo/movimiento-de-santidad-nazareno), y de la visión reformada, más gradual. El texto que muchos aliancistas citan es: «el Dios de paz os santifique en todo» (1 Tesalonicenses 5:23, RV1909).",
      },
      { type: "h3", text: "La Alianza y los dones del Espíritu" },
      {
        type: "p",
        text: "Cuando estalló el avivamiento pentecostal a comienzos del siglo XX, varias congregaciones de la Alianza lo abrazaron y algunos de sus obreros pasaron a las nacientes [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas). La Alianza no prohibió las lenguas, pero rechazó la idea de que fueran la evidencia necesaria de la llenura del Espíritu. Esa postura intermedia suele resumirse con la fórmula «no buscarlas, no prohibirlas». El debate de fondo se explica en [cesacionismo vs. continuismo](/protestantismo/cesacionismo-vs-continuismo).",
      },
      { type: "h2", text: "Una iglesia nacida para la misión" },
      {
        type: "p",
        text: "La misión está en el nombre y en el ADN de la Alianza. Simpson creía que Cristo volvería cuando el evangelio fuera predicado a todos los pueblos: «Y será predicado este evangelio del reino en todo el mundo, por testimonio a todos los Gentiles; y entonces vendrá el fin» (Mateo 24:14, RV1909). Por eso la Alianza envió misioneros a regiones de difícil acceso en Asia, África y América Latina, a menudo antes que otras denominaciones, y fundó escuelas bíblicas para que las iglesias nacionales tuvieran pastores propios.",
      },
      {
        type: "p",
        text: "Hoy las iglesias aliancistas de todo el mundo se relacionan en la Fraternidad Mundial de la Alianza, organizada formalmente en 1975. Según sus datos, suman millones de miembros en decenas de países, y la mayoría de ellos vive fuera de Norteamérica.",
      },
      { type: "h2", text: "Gobierno" },
      {
        type: "p",
        text: "La Alianza tiene un gobierno mixto. Las congregaciones locales eligen a sus ancianos y participan en la elección del pastor, como en el modelo congregacional; los distritos y un concilio general supervisan credenciales y doctrina, como en el modelo presbiteriano; y un presidente y superintendentes dan dirección, con rasgos de supervisión episcopal. En América Latina, cada iglesia nacional es autónoma, con su propia junta directiva y asamblea, y mantiene lazos fraternales con la Alianza de otros países.",
      },
      { type: "h2", text: "El culto aliancista" },
      {
        type: "p",
        text: "El culto de una iglesia de la Alianza suele ser evangélico y sobrio a la vez: alabanza congregacional, oración, lectura bíblica y una predicación central, a menudo expositiva. Practica el bautismo de creyentes, en general por inmersión, y la Santa Cena. Los cultos de oración por sanidad, las conferencias misioneras anuales y la ofrenda para misiones son marcas de identidad. Si quieres conocer el desarrollo general de un culto, ve [¿qué pasa en un culto evangélico?](/vida-cristiana/que-pasa-en-un-culto-evangelico).",
      },
      { type: "h2", text: "La Alianza Cristiana y Misionera en el mundo hispano" },
      {
        type: "p",
        text: "América Latina forma parte de la historia de la Alianza casi desde el principio. En 1897 llegaron los primeros obreros aliancistas a Ecuador, donde la obra pasó a manos de líderes ecuatorianos en la década de 1940. En Chile la iglesia celebró su primera conferencia anual en 1901, y el propio Simpson visitó el país en 1910. En Perú, la primera congregación se fundó en 1925 en la región central, y con el tiempo la Alianza creció con fuerza en Lima, donde se encuentran algunas de las congregaciones aliancistas más grandes del mundo. También hay iglesias nacionales en Argentina, Colombia y otros países, además de congregaciones hispanas en Estados Unidos.",
      },
      {
        type: "p",
        text: "En Perú, el nombre «Alianza Cristiana y Misionera» es conocido en muchas ciudades por sus templos, colegios y obra social. Para la historia más amplia de los evangélicos en ese país, ve [evangélicos en Perú](/protestantismo/evangelicos-en-peru-historia), y para Chile, [evangélicos en Chile](/protestantismo/evangelicos-en-chile-historia).",
      },
      { type: "h2", text: "Cómo se diferencia de sus vecinos" },
      {
        type: "ul",
        items: [
          "Frente a los pentecostales: cree en la sanidad y en los dones, pero no exige hablar en lenguas como evidencia de la llenura del Espíritu.",
          "Frente a los bautistas: comparte el bautismo de creyentes, pero con un énfasis más marcado en la vida llena del Espíritu y la sanidad.",
          "Frente a los nazarenos y otras iglesias de santidad: no enseña la entera santificación wesleyana como erradicación de la naturaleza pecaminosa.",
          "Frente a los reformados: suele tener una teología menos sistemática y más centrada en la experiencia de Cristo como vida del creyente.",
        ],
      },
      {
        type: "p",
        text: "La Alianza ofrece una lección valiosa a la iglesia hispana: la vida profunda con Dios y la misión no compiten, sino que se alimentan mutuamente. Una iglesia que busca la santidad sin mirar a las naciones se encierra; una iglesia que se lanza a la misión sin vida interior se agota. Simpson quiso unir ambas cosas en Cristo, y esa sigue siendo una meta digna. Puedes profundizar en el llamado misionero en [la Gran Comisión](/estudio-biblico/la-gran-comision).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "iglesia-metodista-pentecostal-de-chile",
    title: "Iglesia Metodista Pentecostal de Chile: historia y creencias",
    description:
      "La Iglesia Metodista Pentecostal de Chile: Willis Hoover, el avivamiento de Valparaíso en 1909, su doctrina, su gobierno episcopal y su culto característico.",
    keywords:
      "Iglesia Metodista Pentecostal de Chile, Willis Hoover avivamiento 1909, historia del pentecostalismo chileno, Catedral Evangélica de Chile Jotabeche, Iglesia Metodista Pentecostal creencias",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuándo se fundó la Iglesia Metodista Pentecostal?",
        a: "Se considera fundada el 12 de septiembre de 1909, tras el avivamiento ocurrido ese año en la Iglesia Metodista de Valparaíso, dirigida por el misionero Willis C. Hoover. Las primeras congregaciones se organizaron formalmente en 1910 y la iglesia obtuvo personalidad jurídica en 1929.",
      },
      {
        q: "¿Por qué se llama «metodista» si es pentecostal?",
        a: "Porque nació dentro de la Iglesia Metodista Episcopal y conservó buena parte de su herencia: la organización con conferencias y obispos, el énfasis wesleyano en la santidad y, en general, el bautismo de niños. A eso sumó la experiencia pentecostal del avivamiento de 1909.",
      },
      {
        q: "¿La Iglesia Metodista Pentecostal exige hablar en lenguas?",
        a: "El pentecostalismo chileno nacido del avivamiento de 1909 dio gran valor a las manifestaciones del Espíritu, pero tradicionalmente no ha hecho de las lenguas la única evidencia obligatoria del bautismo en el Espíritu, a diferencia de denominaciones como las Asambleas de Dios.",
      },
      {
        q: "¿Qué es el Te Deum evangélico?",
        a: "Es una ceremonia de acción de gracias por la patria que las iglesias evangélicas realizan cada año en torno a las Fiestas Patrias, con participación de autoridades. Se celebra desde 1975 y está muy ligada a la Catedral Evangélica de Santiago, sede de la Iglesia Metodista Pentecostal.",
      },
    ],
    sources: [
      {
        label: "Memoria Chilena (Biblioteca Nacional de Chile) — Fundación de la Iglesia Metodista Pentecostal (1909)",
        url: "https://www.memoriachilena.gob.cl/602/w3-article-95452.html",
      },
      {
        label: "Christian History Institute — An outpouring of the Holy Spirit took Chile by storm",
        url: "https://christianhistoryinstitute.org/dailystory/permalink/an-outpouring-of-the-holy-spirit-took-chile-by-storm",
      },
      { label: "Wikipedia — Iglesia Metodista Pentecostal de Chile (desambiguación de las corporaciones)", url: "https://es.wikipedia.org/wiki/Iglesia_Metodista_Pentecostal_de_Chile" },
    ],
    blocks: [
      {
        type: "p",
        text: "La Iglesia Metodista Pentecostal (IMP) es la iglesia madre del pentecostalismo chileno y una de las expresiones evangélicas más originales de América Latina. Nació en 1909 de un avivamiento en la Iglesia Metodista de Valparaíso, pastoreada por el misionero estadounidense Willis C. Hoover, y desde el principio fue dirigida y extendida por chilenos. Une la organización y la piedad del metodismo con la experiencia pentecostal del Espíritu Santo. Su culto, con predicación en la calle, coros y orquestas de cuerdas, marcó la identidad evangélica popular de Chile. Para la historia general del país, ve [evangélicos en Chile](/protestantismo/evangelicos-en-chile-historia).",
      },
      { type: "h2", text: "Willis Hoover y el avivamiento de Valparaíso" },
      {
        type: "p",
        text: "Willis Collins Hoover, nacido en 1858 en Illinois, llegó a Chile como misionero metodista y trabajó primero en Iquique. En 1902 fue destinado a la congregación metodista de Valparaíso. Allí, él y su esposa Mary venían orando por un despertar espiritual; un folleto de la misionera Minnie Abrams sobre el avivamiento en la misión de Mukti, en India, avivó esa búsqueda. La congregación comenzó a practicar la predicación y el canto en la calle para alcanzar a quienes nunca pisarían un templo.",
      },
      {
        type: "p",
        text: "La vigilia de fin de año de 1908 se transformó en una reunión de oración espontánea, y en las semanas siguientes la iglesia se dedicó a orar con intensidad. A comienzos de 1909 llegaron las manifestaciones que los creyentes vieron como un derramamiento del Espíritu: profundo arrepentimiento, reconciliaciones, restitución de lo robado, gozo, visiones y lenguas. En los meses siguientes cientos de personas se sumaron a la iglesia. Ellos leían su experiencia a la luz de la promesa de Joel: «derramaré mi Espíritu sobre toda carne» (Joel 2:28, RV1909).",
      },
      { type: "h3", text: "La ruptura con la Iglesia Metodista" },
      {
        type: "p",
        text: "Las autoridades de la misión metodista miraron con desconfianza esas manifestaciones. En la Conferencia Anual celebrada en Valparaíso en febrero de 1909 se presentaron acusaciones contra Hoover, y las condiciones que le impusieron lo llevaron a renunciar. El 12 de septiembre de 1909 se considera la fecha de nacimiento de la Iglesia Metodista Pentecostal, con Hoover como su pastor principal. Ese día, en Santiago, a la predicadora Nellie Laidlaw se le negó la palabra en las iglesias metodistas y muchos fieles salieron tras ella; poco después, buena parte de los metodistas de la capital se sumó al movimiento. En 1910 se organizaron formalmente las primeras congregaciones metodistas pentecostales.",
      },
      { type: "h2", text: "Crecimiento, divisiones y liderazgo chileno" },
      {
        type: "p",
        text: "La IMP creció en los barrios obreros, en las salitreras del norte y en el campo, a pesar de las burlas y de la persecución. Tras la separación entre la Iglesia y el Estado en la Constitución de 1925, obtuvo personalidad jurídica en 1929. Hacia 1932 surgió una nueva división: un grupo se separó y dio origen a la Iglesia Evangélica Pentecostal, otra de las grandes familias del pentecostalismo chileno, y Hoover quedó vinculado a ese sector hasta su muerte en 1936. Las fuentes no coinciden en todos los detalles de esa ruptura.",
      },
      {
        type: "p",
        text: "Manuel Umaña Salinas dirigió la IMP como superintendente desde 1933 y en 1950 se convirtió en el primer obispo pentecostal chileno. Bajo su liderazgo creció la congregación de Jotabeche, en Santiago, cuyo gran templo, la Catedral Evangélica de Chile, se inauguró en diciembre de 1974. Con el tiempo surgieron además distintas corporaciones que usan el nombre «Iglesia Metodista Pentecostal», por lo que conviene preguntar a cuál pertenece cada congregación.",
      },
      { type: "h2", text: "Qué cree" },
      {
        type: "p",
        text: "La doctrina de la IMP es la del metodismo evangélico con la experiencia pentecostal añadida. Para entender esa raíz, conviene leer [la tradición metodista y wesleyana](/protestantismo/tradicion-metodista-wesleyana).",
      },
      {
        type: "ul",
        items: [
          "La Biblia como Palabra de Dios y regla de fe y conducta.",
          "La salvación por gracia, mediante el arrepentimiento y la fe en Cristo.",
          "La santidad de vida como fruto de la gracia, con normas de conducta exigentes.",
          "El bautismo y la plenitud del Espíritu Santo, con libertad para los dones espirituales.",
          "En general, el bautismo de niños, heredado del metodismo, junto con la Santa Cena.",
          "La esperanza en la segunda venida de Cristo.",
        ],
      },
      {
        type: "p",
        text: "Un rasgo que la distingue de otras iglesias pentecostales es que el pentecostalismo chileno nacido en 1909 no adoptó como dogma la doctrina de que hablar en lenguas es la única evidencia inicial del bautismo en el Espíritu. Daba más peso a la transformación de la vida y a la diversidad de manifestaciones. Sobre el tema, ve [hablar en lenguas: qué dice la Biblia](/estudio-biblico/hablar-en-lenguas-que-dice-la-biblia).",
      },
      { type: "h2", text: "Gobierno episcopal" },
      {
        type: "p",
        text: "La IMP conserva la estructura conexional del metodismo: las iglesias se relacionan en una conferencia, con obispos y pastores con autoridad sobre la obra, y con una larga carrera ministerial que empieza en la predicación callejera y en los servicios de la congregación. Muchos pastores se forman en la práctica, dentro de la iglesia, más que en seminarios. Este modelo permitió que obreros y campesinos llegaran a ser pastores, y fue clave para el crecimiento del movimiento entre los sectores populares. La formación ocurre en la práctica: el nuevo creyente empieza dando su testimonio en la calle, luego predica en reuniones pequeñas, después asume responsabilidades en un local o «punto» de predicación y, con los años, puede llegar a ser pastor. Para muchos chilenos de origen humilde, la iglesia fue el primer lugar donde se les confió una responsabilidad pública y donde aprendieron a leer en voz alta, gracias a la Biblia.",
      },
      { type: "h2", text: "Un culto con sello chileno" },
      {
        type: "p",
        text: "Quien visita una iglesia metodista pentecostal reconoce enseguida su estilo: predicación al aire libre en plazas y esquinas, con himnos y testimonios; coros y orquestas de guitarras, mandolinas y otros instrumentos de cuerda; oraciones fervientes en las que toda la congregación ora a la vez; y exclamaciones como «¡Gloria a Dios!». Los cultos son frecuentes durante la semana y la vestimenta suele ser formal. Las orquestas y los coros fueron también una escuela de música para miles de jóvenes de barrios populares.",
      },
      {
        type: "p",
        text: "Desde 1975, la Catedral Evangélica acoge cada año el Te Deum evangélico, una acción de gracias por Chile en torno a las Fiestas Patrias con presencia de autoridades. Es un símbolo del lugar público que han ganado los evangélicos en el país, que también se refleja en el feriado del [31 de octubre](/protestantismo/dia-de-la-reforma-31-de-octubre).",
      },
      { type: "h2", text: "Diferencias con otras tradiciones" },
      {
        type: "ul",
        items: [
          "Frente a las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas): nació en América Latina y no de misiones norteamericanas, practica en general el bautismo infantil y no exige las lenguas como evidencia inicial.",
          "Frente a la Iglesia Metodista de Chile: comparte origen y estructura, pero abraza la experiencia pentecostal y un culto más espontáneo.",
          "Frente al [neopentecostalismo](/protestantismo/neopentecostalismo-explicado): es una iglesia de tradición, con normas de santidad y estructura conexional, sin teología de la prosperidad.",
        ],
      },
      {
        type: "p",
        text: "La historia de la IMP recuerda que el avivamiento comenzó en una reunión de oración y en la calle, no en una estrategia de marketing. También muestra que la fe evangélica en América Latina no es una simple importación: chilenos sencillos leyeron la Biblia, oraron y llevaron el evangelio a sus vecinos con sus propias canciones. Para el contexto pentecostal más amplio, ve [la tradición pentecostal explicada](/protestantismo/iglesia-pentecostal-explicada).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "dia-de-la-reforma-31-de-octubre",
    title: "Día de la Reforma, 31 de octubre: historia y cómo celebrarlo",
    description:
      "Qué pasó el 31 de octubre de 1517, por qué es el Día de la Reforma, el feriado evangélico de Chile, ideas para iglesias y familias y cómo pensar Halloween.",
    keywords:
      "Día de la Reforma 31 de octubre, por qué se celebra el Día de la Reforma, Día de las Iglesias Evangélicas Chile, Día de la Reforma o Halloween, cómo celebrar el Día de la Reforma",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Qué pasó el 31 de octubre de 1517?",
        a: "Martín Lutero, monje y profesor en Wittenberg, envió al arzobispo Alberto de Maguncia sus 95 tesis contra el abuso de las indulgencias. Según la tradición, ese mismo día las clavó en la puerta de la iglesia del castillo. Esa fecha se toma como el inicio simbólico de la Reforma protestante.",
      },
      {
        q: "¿El 31 de octubre es feriado en Chile?",
        a: "Sí. La Ley 20.299, de 2008, declaró feriado el 31 de octubre como Día Nacional de las Iglesias Evangélicas y Protestantes. Si cae martes se traslada al viernes anterior y si cae miércoles, al viernes siguiente. En 2027 el 31 de octubre es domingo.",
      },
      {
        q: "¿Un cristiano puede celebrar Halloween?",
        a: "Los evangélicos no están de acuerdo. Muchos evitan Halloween por su asociación con lo oculto y el miedo; otros lo ven como una costumbre cultural sin mayor peso. Muchas iglesias ofrecen una alternativa: una fiesta de la Reforma con historia, música y testimonio.",
      },
      {
        q: "¿Otros países hispanos reconocen el Día de la Reforma?",
        a: "En Argentina, la Ley 27.741, sancionada en 2024, instituyó el 31 de octubre como Día de las Iglesias Evangélicas y Protestantes. En otros países la fecha la celebran las iglesias por su cuenta, con cultos especiales.",
      },
    ],
    sources: [
      { label: "Biblioteca del Congreso Nacional de Chile — Ley 20.299", url: "https://www.bcn.cl/leychile/navegar?idNorma=279294" },
      { label: "Wikipedia — Noventa y cinco tesis", url: "https://es.wikipedia.org/wiki/Noventa_y_cinco_tesis" },
      {
        label: "La Nación (Argentina) — Por qué se celebra por primera vez el Día de las Iglesias Evangélicas (2024)",
        url: "https://www.lanacion.com.ar/sociedad/por-que-se-celebra-por-primera-vez-el-dia-de-las-iglesias-evangelicas-y-cuantas-hay-en-el-pais-nid28102024/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "El 31 de octubre es el Día de la Reforma: los protestantes recuerdan que ese día de 1517 Martín Lutero dio a conocer sus 95 tesis contra la venta de indulgencias, un gesto que desembocó en la Reforma protestante. Luteranos, reformados, bautistas, metodistas y pentecostales lo celebran con cultos especiales, predicaciones sobre la gracia y actividades para familias. En Chile es, además, feriado nacional por ley desde 2008. Este artículo explica qué pasó, cómo se celebra hoy y cómo pensar la coincidencia con Halloween. Para la historia completa del periodo, ve [historia de la Reforma protestante](/protestantismo/historia-de-la-reforma-protestante).",
      },
      { type: "h2", text: "Qué pasó el 31 de octubre de 1517" },
      {
        type: "p",
        text: "Martín Lutero era monje agustino y profesor de Biblia en la Universidad de Wittenberg. Le preocupaba la predicación de indulgencias que se hacía en las tierras vecinas, con la promesa de reducir las penas del purgatorio a cambio de una contribución para la basílica de San Pedro. El 31 de octubre de 1517 escribió al arzobispo Alberto de Maguncia y adjuntó noventa y cinco tesis en latín para un debate académico. La tradición añade que ese mismo día las clavó en la puerta de la iglesia del castillo de Wittenberg, que funcionaba como tablón de anuncios de la universidad; algunos historiadores discuten ese detalle, pero no la fecha de la carta.",
      },
      {
        type: "p",
        text: "Lutero no pretendía fundar una iglesia. Quería una reforma dentro de la Iglesia de Occidente. Las tesis se tradujeron al alemán, se imprimieron y en pocas semanas circulaban por todo el Imperio. El debate pasó de las indulgencias a preguntas más profundas: cómo es justificado el pecador ante Dios y cuál es la autoridad final en la Iglesia. La cronología de esos años se detalla en [Martín Lutero y la cronología de la Reforma](/protestantismo/martin-lutero-cronologia-de-la-reforma).",
      },
      { type: "h3", text: "Por qué importa hoy" },
      {
        type: "p",
        text: "En su estudio de Romanos, Lutero había redescubierto que la justicia de Dios no es solo la que condena, sino la que Dios regala por la fe: «Porque en él la justicia de Dios se descubre de fe en fe; como está escrito: Mas el justo vivirá por la fe» (Romanos 1:17, RV1909). De esa convicción nacen los principios que hoy se resumen en [las cinco solas](/protestantismo/las-cinco-solas): solo la Escritura, solo la gracia, solo la fe, solo Cristo y solo a Dios la gloria. Celebrar la Reforma no es celebrar una ruptura, sino el evangelio que se volvió a predicar con claridad.",
      },
      { type: "h2", text: "Cómo marcan los protestantes el 31 de octubre" },
      {
        type: "p",
        text: "Las iglesias luteranas tienen el Día de la Reforma en su calendario litúrgico, y en varios estados de Alemania es feriado. Muchas iglesias reformadas, presbiterianas y bautistas celebran el «domingo de la Reforma», el último domingo de octubre, con predicaciones sobre la justificación por la fe y cantos de la época, como el himno de Lutero basado en el Salmo 46. En América Latina se han hecho comunes los congresos, conferencias y marchas evangélicas en torno a esa fecha.",
      },
      { type: "h3", text: "Chile: un feriado para las iglesias evangélicas" },
      {
        type: "p",
        text: "Chile fue pionero en América Latina. La Ley 20.299, de 2008, declaró feriado el 31 de octubre como Día Nacional de las Iglesias Evangélicas y Protestantes. La misma ley establece que, si el 31 cae en martes, el feriado se traslada al viernes anterior, y si cae en miércoles, al viernes de esa semana. En 2027 el 31 de octubre será domingo, de modo que no habrá traslado. La fecha reconoce el peso de una comunidad que creció con fuerza a lo largo del siglo XX, en buena parte gracias al pentecostalismo nacido en 1909 en la [Iglesia Metodista Pentecostal](/protestantismo/iglesia-metodista-pentecostal-de-chile). Para el contexto, ve [evangélicos en Chile](/protestantismo/evangelicos-en-chile-historia).",
      },
      {
        type: "p",
        text: "En Argentina, la Ley 27.741, sancionada en abril de 2024, instituyó el 31 de octubre como Día de las Iglesias Evangélicas y Protestantes, y ese año se celebró por primera vez. En otros países hispanohablantes no hay una fecha oficial, pero muchas iglesias organizan cultos especiales, ferias del libro cristiano o eventos unidos entre denominaciones.",
      },
      { type: "h2", text: "Ideas para celebrar el Día de la Reforma en la iglesia" },
      {
        type: "ul",
        items: [
          "Predicar una serie breve sobre Romanos 1 a 5 o sobre Gálatas, los libros que marcaron a los reformadores.",
          "Contar la historia de la Reforma en español: los [reformistas de Sevilla y Valladolid](/protestantismo/reformistas-de-sevilla-y-valladolid) y la Biblia de [Casiodoro de Reina](/protestantismo/casiodoro-de-reina-biografia).",
          "Leer en voz alta, en el culto, un pasaje largo de la Escritura, recordando que la Reforma devolvió la Biblia al pueblo.",
          "Cantar [himnos protestantes clásicos en español](/protestantismo/himnos-protestantes-clasicos-en-espanol) junto con cantos actuales.",
          "Organizar una reunión unida con otras congregaciones evangélicas del barrio.",
          "Regalar Biblias o porciones bíblicas a vecinos y visitantes.",
        ],
      },
      { type: "h2", text: "Ideas para celebrar el Día de la Reforma en familia" },
      {
        type: "p",
        text: "Con niños, lo mejor es contar una historia, no dar una clase. Puedes leer con ellos Efesios 2:8-9 y preguntarles qué significa que la salvación sea un regalo. Una actividad sencilla es escribir en hojas de papel «tesis» familiares, verdades bíblicas que quieren recordar, y pegarlas en la puerta de la casa. Los adolescentes pueden investigar a un reformador y presentarlo en la cena. Otras ideas para la formación en casa están en [enseñar la Biblia a los niños en casa](/vida-cristiana/ensenar-la-biblia-a-los-ninos-en-casa).",
      },
      {
        type: "p",
        text: "El versículo para memorizar ese día puede ser: «Porque por gracia sois salvos por la fe; y esto no de vosotros, pues es don de Dios: No por obras, para que nadie se gloríe» (Efesios 2:8-9, RV1909).",
      },
      { type: "h2", text: "Día de la Reforma o Halloween" },
      {
        type: "p",
        text: "Halloween es la víspera de la fiesta de Todos los Santos, que la Iglesia de Occidente celebra el 1 de noviembre. No es casual que Lutero escribiera su carta el 31 de octubre: era una fecha en que muchos fieles acudían a la iglesia del castillo de Wittenberg, conocida por su gran colección de reliquias. Hoy, sin embargo, Halloween se vive sobre todo como una fiesta comercial importada, con disfraces, dulces y una estética de terror.",
      },
      {
        type: "p",
        text: "Los evangélicos responden de formas distintas, y conviene hacerlo sin juzgar a los demás. Algunos evitan por completo Halloween por su asociación con lo oculto, la muerte y el miedo, y prefieren no exponer a sus hijos a esa estética. Otros lo consideran una costumbre cultural y permiten disfraces inofensivos, sin elementos ocultistas. Muchas iglesias ofrecen una tercera vía: una fiesta de la Reforma con disfraces de personajes bíblicos o de reformadores, juegos, música y la historia del evangelio. Pablo pide en Romanos 14 que cada uno esté convencido en su propia mente y que no despreciemos al hermano que piensa distinto.",
      },
      {
        type: "p",
        text: "Lo importante es la pregunta de fondo: ¿qué historia queremos contar a nuestros hijos? Frente al miedo, la Reforma anuncia que Cristo venció a la muerte y que el creyente está seguro por gracia. Esa es una buena noticia que vale la pena celebrar.",
      },
      { type: "h2", text: "Una celebración con sentido" },
      {
        type: "p",
        text: "El Día de la Reforma no es un día de orgullo denominacional ni de ataques a los católicos. Los propios católicos han reconocido abusos de aquella época, y en las últimas décadas ha habido diálogos serios entre luteranos y católicos sobre la justificación. Las diferencias reales se explican con respeto en [protestantes y católicos: diferencias clave](/protestantismo/diferencias-entre-protestantes-y-catolicos). Para el creyente evangélico, el 31 de octubre es, sobre todo, una invitación a volver a la Biblia, abrir [Romanos 1](/biblia/romanos/1) y dar gracias por el evangelio de la gracia.",
      },
    ],
  },
  {
    pillar: "devocionales",
    slug: "semana-santa-evangelica",
    title: "Semana Santa evangélica 2027: plan de lectura día a día",
    description:
      "Cómo viven los evangélicos la Semana Santa: plan de lectura bíblica del 21 al 28 de marzo de 2027, con pasajes, meditación y oración para cada día.",
    keywords:
      "Semana Santa evangélica, plan de lectura de Semana Santa, Semana Santa 2027 fechas, lecturas bíblicas de Semana Santa, cómo viven los evangélicos la Semana Santa",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuándo es la Semana Santa de 2027?",
        a: "En 2027 el Domingo de Ramos es el 21 de marzo, el Jueves Santo el 25, el Viernes Santo el 26 y el Domingo de Resurrección el 28 de marzo.",
      },
      {
        q: "¿Los evangélicos celebran la Semana Santa?",
        a: "Sí, aunque con estilos distintos. Muchas iglesias tienen cultos de Viernes Santo, a menudo centrados en las siete palabras de Jesús en la cruz, y celebraciones el Domingo de Resurrección. Luteranos y anglicanos siguen además un calendario litúrgico más completo. Lo común a todos es poner la Escritura y la obra de Cristo en el centro.",
      },
      {
        q: "¿Los evangélicos hacen procesiones?",
        a: "En general no. Las procesiones y el vía crucis son expresiones de la piedad popular católica. Los evangélicos prefieren vivir la semana con lectura bíblica, oración, predicación y Santa Cena, aunque algunas iglesias hacen dramatizaciones o caminatas de oración.",
      },
      {
        q: "¿Es obligatorio ayunar en Semana Santa?",
        a: "Para los evangélicos no es una obligación eclesiástica. Muchos creyentes deciden ayunar o hacer pausas voluntarias, como apagar pantallas, para dedicar más tiempo a Dios. Lo importante es la actitud del corazón, no la norma.",
      },
    ],
    sources: [
      {
        label: "Catecismo de la Iglesia Católica — Los sacramentales y la religiosidad popular (n. 1674-1676)",
        url: "https://www.vatican.va/archive/catechism_sp/p2s2c4a1_sp.html",
      },
      {
        label: "Catecismo de la Iglesia Católica — El año litúrgico y la Pascua (n. 1168-1171)",
        url: "https://www.vatican.va/archive/catechism_sp/p2s1c2a1_sp.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Para los evangélicos, la Semana Santa es una semana para acompañar a Jesús en la Escritura: desde su entrada en Jerusalén hasta la tumba vacía. No gira en torno a procesiones ni imágenes, sino a la lectura de los evangelios, la oración, la predicación y, en muchas iglesias, la Santa Cena. En 2027 la Semana Santa va del Domingo de Ramos, 21 de marzo, al Domingo de Resurrección, 28 de marzo. Aquí encontrarás un plan de lectura para cada día, con una breve meditación y una oración, además de una explicación respetuosa de en qué se diferencia de la devoción popular católica. Si quieres un plan para todo el año, ve [plan de lectura bíblica 2027](/devocionales/plan-de-lectura-biblica-2027).",
      },
      { type: "h2", text: "Fechas de la Semana Santa 2027" },
      {
        type: "ul",
        items: [
          "Domingo de Ramos: 21 de marzo.",
          "Lunes, martes y miércoles santos: 22, 23 y 24 de marzo.",
          "Jueves Santo: 25 de marzo.",
          "Viernes Santo: 26 de marzo.",
          "Sábado Santo: 27 de marzo.",
          "Domingo de Resurrección: 28 de marzo.",
        ],
      },
      { type: "h2", text: "Cómo usar el plan de Semana Santa" },
      {
        type: "p",
        text: "Dedica entre quince y treinta minutos cada día. Lee el pasaje con calma, si puedes en voz alta. Luego lee la meditación, quédate en silencio un momento y termina con la oración, adaptándola a tus palabras. Puedes hacerlo solo, en pareja o con toda la familia; con niños, basta leer una parte del pasaje y hacer una sola pregunta. Si eres nuevo en la lectura bíblica, te ayudará [cómo leer la Biblia para principiantes](/biblia/como-leer-la-biblia-para-principiantes).",
      },
      { type: "h2", text: "Plan de lectura día a día" },
      { type: "h3", text: "Domingo de Ramos, 21 de marzo: el Rey que llega humilde" },
      {
        type: "p",
        text: "Lectura: Mateo 21:1-11 y Zacarías 9:9. La multitud gritaba: «¡Hosanna al Hijo de David! ¡Bendito el que viene en el nombre del Señor!» (Mateo 21:9, RV1909). Pocos días después, muchas de esas voces callarían. Jesús entra montado en un asno, no en un caballo de guerra: es un rey que viene a servir y a morir. Meditación: ¿qué espero de Jesús, que resuelva mis planes o que reine en mi vida? Oración: «Señor Jesús, entra en mi vida como Rey. Quiero recibirte no solo con palabras, sino con obediencia».",
      },
      { type: "h3", text: "Lunes, 22 de marzo: el templo purificado" },
      {
        type: "p",
        text: "Lectura: Marcos 11:12-19. Jesús expulsa a los cambistas y recuerda que la casa de Dios es casa de oración para todas las naciones. Su celo no es contra la gente, sino contra lo que impide que la gente se acerque a Dios. Meditación: ¿qué cosas ocupan en mi corazón el lugar que pertenece a Dios? Oración: «Padre, limpia mi corazón de todo lo que estorba mi comunión contigo y con los demás».",
      },
      { type: "h3", text: "Martes, 23 de marzo: el mandamiento más grande" },
      {
        type: "p",
        text: "Lectura: Mateo 22:34-40 y Mateo 25:31-46. En medio de las discusiones en el templo, Jesús resume la ley en amar a Dios y al prójimo, y enseña que lo que hacemos con el hambriento, el forastero o el preso lo hacemos con él. Meditación: ¿a quién necesito amar de manera concreta esta semana? Oración: «Señor, que mi fe se vea en obras de amor hacia quienes tú pones en mi camino».",
      },
      { type: "h3", text: "Miércoles, 24 de marzo: un perfume y una traición" },
      {
        type: "p",
        text: "Lectura: Marcos 14:1-11. Una mujer derrama un perfume costoso sobre Jesús; Judas negocia entregarlo por dinero. Dos respuestas opuestas ante el mismo Cristo. Meditación: ¿qué me cuesta entregar a Jesús? ¿Lo valoro más que lo que tengo? Oración: «Jesús, eres digno de todo. Recibe lo mejor de mi tiempo, mis bienes y mi amor».",
      },
      { type: "h3", text: "Jueves Santo, 25 de marzo: la cena y el huerto" },
      {
        type: "p",
        text: "Lectura: Juan 13:1-17, Lucas 22:14-20 y Mateo 26:36-46. Jesús lava los pies de sus discípulos, instituye la Cena del Señor y ora en Getsemaní. Allí dice a los suyos: «Velad y orad, para que no entréis en tentación» (Mateo 26:41, RV1909). Muchas iglesias evangélicas celebran esa noche la Santa Cena; sobre su sentido, ve [qué es la Santa Cena](/protestantismo/que-es-la-santa-cena). Meditación: ¿a quién necesito servir con humildad? Oración: «Señor, gracias por tu cuerpo entregado y tu sangre derramada. Enséñame a servir como tú».",
      },
      { type: "h3", text: "Viernes Santo, 26 de marzo: consumado es" },
      {
        type: "p",
        text: "Lectura: Juan 18 y 19, e Isaías 53. Es un día para leer despacio y en silencio. Jesús es negado, juzgado, azotado y crucificado. Desde la cruz ora por sus verdugos y, al final, dice: «Consumado es» (Juan 19:30, RV1909). No falta nada para nuestra salvación: el precio ha sido pagado por completo. Profundiza con [Isaías 53 significado](/biblia/isaias-53-significado). Meditación: ¿confío en lo que Cristo terminó o sigo intentando ganar el favor de Dios? Oración: «Señor Jesús, tú llevaste mi pecado. Descanso en tu obra terminada».",
      },
      { type: "h3", text: "Sábado Santo, 27 de marzo: el silencio de la tumba" },
      {
        type: "p",
        text: "Lectura: Mateo 27:57-66 y Salmo 22. Es el día del silencio. El cuerpo de Jesús está en la tumba y sus discípulos, escondidos y sin esperanza. Muchos creyentes atraviesan «sábados» así, en los que Dios parece callar. Meditación: ¿dónde necesito esperar en Dios aunque no vea nada todavía? Oración: «Padre, en mis días de silencio, ayúdame a confiar en que tú sigues obrando».",
      },
      { type: "h3", text: "Domingo de Resurrección, 28 de marzo: ¡ha resucitado!" },
      {
        type: "p",
        text: "Lectura: Lucas 24:1-12, Juan 20:1-18 y 1 Corintios 15:1-20. Las mujeres encuentran la tumba vacía y oyen: «No está aquí, mas ha resucitado» (Lucas 24:6, RV1909). Pablo resume el evangelio: Cristo murió por nuestros pecados, fue sepultado y resucitó al tercer día, conforme a las Escrituras. La resurrección es el sello de que la cruz fue victoria. Meditación: ¿cómo cambia mi manera de vivir y de enfrentar la muerte saber que Cristo vive? Oración: «¡Gloria a ti, Señor resucitado! Vive en mí y hazme testigo de tu vida».",
      },
      { type: "h2", text: "Cómo celebran las iglesias evangélicas" },
      {
        type: "p",
        text: "Las formas varían. Luteranos y anglicanos siguen un calendario litúrgico con cultos de Jueves y Viernes Santo y una vigilia pascual. Muchas iglesias bautistas, pentecostales y libres de América Latina celebran un culto de Viernes Santo con el sermón de las siete palabras de Jesús en la cruz, y el domingo un culto festivo, a veces al amanecer, una costumbre que difundieron los moravos. Algunas congregaciones aprovechan los días feriados para campamentos, retiros o campañas evangelísticas.",
      },
      { type: "h2", text: "Diferencias con la devoción popular católica" },
      {
        type: "p",
        text: "En muchos países hispanos la Semana Santa se vive con procesiones, imágenes, vía crucis y tradiciones familiares muy arraigadas. El Catecismo de la Iglesia Católica enseña que la liturgia, con el Triduo Pascual en su centro, es el corazón de la celebración, y que las formas de piedad popular, como las procesiones o el vía crucis, prolongan la vida litúrgica, pero no la sustituyen, y necesitan discernimiento pastoral (n. 1674-1676). Muchos católicos viven esos días con una fe sincera y profunda.",
      },
      {
        type: "p",
        text: "Los evangélicos, en cambio, no usan imágenes en el culto y no hacen procesiones, porque entienden que la Escritura pide adorar a Dios sin representaciones y que el centro de la semana es la Palabra predicada. Tampoco consideran necesario guardar ayunos o abstinencias fijados por la Iglesia, aunque muchos ayunan de manera voluntaria. La diferencia de fondo es la que explica [Sola Scriptura](/estudio-biblico/que-es-sola-scriptura): la Biblia como única regla de fe. Esto puede vivirse con respeto hacia familiares católicos, como sugiere [cómo hablar de tu fe con tu familia católica](/vida-cristiana/como-hablar-de-tu-fe-con-tu-familia-catolica).",
      },
      { type: "h2", text: "Después de la Pascua" },
      {
        type: "p",
        text: "La Semana Santa no termina el domingo. Los primeros cristianos vivieron cincuenta días de alegría pascual hasta Pentecostés. Puedes seguir leyendo los relatos de la resurrección y el libro de Hechos, o continuar con el [devocional del Nuevo Testamento en 90 días](/devocionales/devocional-nuevo-testamento-90-dias). Lo importante es que la cruz y la tumba vacía no sean solo un recuerdo anual, sino la fuente diaria de tu vida con Dios.",
      },
    ],
  },
  {
    pillar: "devocionales",
    slug: "culto-de-fin-de-ano-y-vigilia",
    title: "Culto de fin de año y vigilia: origen, orden y oraciones",
    description:
      "El culto evangélico del 31 de diciembre: su origen en la vigilia morava y metodista, un orden de culto sugerido, lecturas y oraciones por el año nuevo.",
    keywords:
      "culto de fin de año, vigilia de fin de año evangélica, orden de culto 31 de diciembre, oración para fin de año y año nuevo, culto de acción de gracias fin de año",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿De dónde viene el culto de fin de año?",
        a: "Sus raíces suelen situarse entre los moravos de Herrnhut, que en 1733 celebraron una vigilia de oración, y en John Wesley, que adoptó las vigilias nocturnas para los metodistas hacia 1740. De allí la costumbre pasó a muchas iglesias evangélicas de América y del mundo.",
      },
      {
        q: "¿Qué se hace en un culto de fin de año?",
        a: "Normalmente hay alabanza, acción de gracias por el año, testimonios, lectura bíblica, una predicación breve, oración de consagración y, en muchas iglesias, Santa Cena. Al llegar la medianoche la congregación ora junta y se saluda.",
      },
      {
        q: "¿Es pecado celebrar el año nuevo con la familia?",
        a: "No. La Biblia no prohíbe celebrar en familia; lo que pide es moderación y gratitud. Muchas familias asisten al culto y luego cenan juntas, o celebran en casa con un momento de oración.",
      },
      {
        q: "¿Qué versículos se leen el 31 de diciembre?",
        a: "Algunos de los más usados son el Salmo 90, el Salmo 103, Lamentaciones 3:22-23, Eclesiastés 3, Isaías 43:18-19 y 2 Corintios 5:17.",
      },
    ],
    sources: [
      { label: "Wikipedia — Watchnight service (historia de la vigilia de fin de año)", url: "https://en.wikipedia.org/wiki/Watchnight_service" },
      {
        label: "United Methodist Church — Are watch night services connected to John Wesley?",
        url: "https://www.umc.org/en/content/ask-the-umc-are-watch-night-services-connected-to-john-wesley",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "En miles de iglesias evangélicas de América Latina, la noche del 31 de diciembre no se pasa solo en la mesa familiar: se pasa también en el templo. El culto de fin de año, o vigilia, reúne a la congregación para dar gracias por el año que termina, arrepentirse, consagrarse a Dios y recibir el año nuevo en oración. La costumbre tiene raíces en las vigilias de los moravos y de los primeros metodistas en el siglo XVIII. Aquí encontrarás su historia, un orden de culto sugerido, lecturas bíblicas y oraciones para iglesias y familias. Para empezar el año con la Palabra, ve también el [plan de lectura bíblica 2027](/devocionales/plan-de-lectura-biblica-2027).",
      },
      { type: "h2", text: "Las raíces: moravos y metodistas" },
      {
        type: "p",
        text: "Una de las primeras referencias a una vigilia de este tipo se sitúa en 1733, en Herrnhut, la comunidad que los hermanos moravos habían formado en las tierras del conde Nicolás von Zinzendorf. Los moravos eran famosos por su oración constante; sobre su historia, ve [la Iglesia Morava](/protestantismo/iglesia-morava-unitas-fratrum). John Wesley tuvo contacto estrecho con ellos y, hacia 1740, comenzó a celebrar vigilias nocturnas con los metodistas, al principio con frecuencia mensual. Con el tiempo, la vigilia se concentró en la noche de fin de año.",
      },
      {
        type: "p",
        text: "Wesley también promovió el servicio de renovación del pacto, en el que los creyentes renuevan su compromiso con Dios; la tradición metodista lo vincula con la noche vieja y el comienzo del año. A través de los misioneros metodistas, y luego de bautistas, presbiterianos y pentecostales, la costumbre llegó a América. En Estados Unidos, la vigilia del 31 de diciembre de 1862 adquirió un sentido especial en las iglesias afroamericanas, que esperaban la entrada en vigor de la Proclamación de Emancipación. Para conocer mejor esa herencia, lee [la tradición metodista y wesleyana](/protestantismo/tradicion-metodista-wesleyana).",
      },
      { type: "h2", text: "La vigilia en América Latina" },
      {
        type: "p",
        text: "En el mundo evangélico hispano la vigilia de fin de año es casi universal. En algunos países se celebra de las diez de la noche a la medianoche; en otros, la congregación sigue orando hasta la madrugada. Es común que haya testimonios de lo que Dios hizo durante el año, un llamado a la reconciliación, peticiones por la familia y por el país, y una oración unida al sonar las doce. Para muchas familias es una tradición querida: los niños crecen recordando que el año empezó con la iglesia de rodillas.",
      },
      {
        type: "p",
        text: "Jesús pidió a sus discípulos: «Velad y orad, para que no entréis en tentación: el espíritu a la verdad es presto, mas la carne enferma» (Marcos 14:38, RV1909). Velar no es solo quedarse despierto, sino estar atentos a Dios. La vigilia es un recordatorio de que el tiempo le pertenece.",
      },
      { type: "h2", text: "Orden de culto sugerido" },
      {
        type: "p",
        text: "Este orden sirve para un culto de unas dos horas, por ejemplo de 22:00 a 0:15. Puedes adaptarlo a tu tradición y al tamaño de tu congregación.",
      },
      {
        type: "ul",
        items: [
          "Bienvenida y llamado a la adoración con el Salmo 90:1-2.",
          "Cantos de alabanza y un himno de gratitud.",
          "Lectura del Salmo 103:1-5 y oración de acción de gracias.",
          "Testimonios breves: tres o cuatro personas cuentan lo que Dios hizo este año.",
          "Momento de confesión en silencio y lectura de 1 Juan 1:9.",
          "Predicación breve, de unos 20 minutos, sobre Lamentaciones 3:22-26 o Salmo 90:12.",
          "Santa Cena, si tu iglesia la celebra en esta ocasión.",
          "Oración por la iglesia, las familias, los enfermos, los gobernantes y las misiones.",
          "Cuenta regresiva en oración silenciosa y oración de consagración a la medianoche.",
          "Bendición final con Números 6:24-26 y saludo fraternal.",
        ],
      },
      { type: "h2", text: "Lecturas bíblicas para la noche" },
      { type: "h3", text: "Mirar atrás con gratitud" },
      {
        type: "p",
        text: "El Salmo 103 invita: «Bendice, alma mía a Jehová, y no olvides ninguno de sus beneficios» (Salmo 103:2, RV1909). Es útil hacer una lista personal de los beneficios del año: provisiones, sanidades, respuestas a la oración, personas que llegaron a nuestra vida. Puedes orar con la [oración de gratitud y acción de gracias](/oraciones/oracion-de-gratitud-y-accion-de-gracias).",
      },
      { type: "h3", text: "Reconocer la fidelidad de Dios" },
      {
        type: "p",
        text: "Lamentaciones fue escrito en medio de la ruina de Jerusalén, y aun así dice: «Es por la misericordia de Jehová que no somos consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad» (Lamentaciones 3:22-23, RV1909). Si el año fue duro, este texto no niega el dolor, pero lo pone bajo la fidelidad de Dios. Lee el capítulo completo en [Lamentaciones 3](/biblia/lamentaciones/3).",
      },
      { type: "h3", text: "Mirar adelante con sabiduría" },
      {
        type: "p",
        text: "Moisés ora: «Enséñanos de tal modo a contar nuestros días, que traigamos al corazón sabiduría» (Salmo 90:12, RV1909). El año nuevo no es solo un calendario limpio, sino una oportunidad de vivir con propósito. Eclesiastés 3 recuerda que todo tiene su tiempo; ve [Eclesiastés 3 significado](/biblia/eclesiastes-3-significado). Y Pablo da la mayor esperanza de renovación: «si alguno está en Cristo, nueva criatura es: las cosas viejas pasaron; he aquí todas son hechas nuevas» (2 Corintios 5:17, RV1909).",
      },
      { type: "h2", text: "Oraciones para el año nuevo" },
      {
        type: "p",
        text: "Oración de gratitud: «Padre, gracias por cada día de este año. Gracias por tu cuidado en lo que entendí y en lo que todavía no entiendo. Tus misericordias fueron nuevas cada mañana. Recibe mi alabanza».",
      },
      {
        type: "p",
        text: "Oración de arrepentimiento: «Señor, reconozco las veces que te fallé, que herí a otros y que me alejé de tu Palabra. Perdóname por amor de Cristo. Ayúdame a perdonar y a pedir perdón antes de empezar este nuevo año».",
      },
      {
        type: "p",
        text: "Oración de consagración: «Jesús, pongo en tus manos este nuevo año: mi familia, mi trabajo, mi salud, mis estudios y mis planes. Que tu voluntad sea hecha en mí. Dame hambre de tu Palabra, constancia en la oración y amor por mi iglesia y mis vecinos. Amén».",
      },
      { type: "h2", text: "Consejos para quienes organizan la vigilia" },
      {
        type: "ul",
        items: [
          "Prepara con tiempo a quienes darán testimonio y pídeles que sean breves y concretos.",
          "Piensa en las familias con niños: un espacio para ellos, o un momento en que participen, ayuda a que todos quieran volver.",
          "Recuerda a quienes perdieron a un ser querido durante el año: una oración especial por los que están de duelo es un gesto pastoral valioso.",
          "Evita que la vigilia se convierta en un listado de «profecías» para el año nuevo; centra la noche en la Palabra y en la oración.",
          "Coordina el regreso seguro a casa después de la medianoche, sobre todo para personas mayores.",
        ],
      },
      { type: "h2", text: "Si no puedes ir al templo" },
      {
        type: "p",
        text: "Muchas personas pasan la noche del 31 trabajando, viajando o lejos de su congregación. Puedes hacer una vigilia breve en casa: leer el Salmo 90 y el Salmo 103, escribir tres motivos de gratitud y tres peticiones, y orar en familia antes de la medianoche. Si tienes hijos pequeños, pídeles que digan una cosa por la que dan gracias. Para los días siguientes, una buena forma de empezar es la [oración de la mañana para empezar el día](/oraciones/oracion-de-la-manana-para-empezar-el-dia). La vigilia no es un rito mágico para tener buena suerte, sino un acto de fe: reconocer que el Dios que nos guardó este año nos guardará también el próximo.",
      },
    ],
  },
  {
    pillar: "biblia",
    slug: "dia-de-la-biblia-y-mes-de-la-biblia",
    title: "Día de la Biblia y Mes de la Biblia: origen, fechas e ideas",
    description:
      "Por qué septiembre es el Mes de la Biblia, qué países celebran el Día de la Biblia, el vínculo con la Biblia del Oso de 1569 e ideas para iglesias y familias.",
    keywords:
      "Día de la Biblia, Mes de la Biblia septiembre, por qué septiembre es el mes de la Biblia, Día Nacional de la Biblia República Dominicana, ideas para celebrar el mes de la Biblia",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Por qué septiembre es el Mes de la Biblia?",
        a: "Para los evangélicos, porque en septiembre de 1569 se terminó de imprimir en Basilea la Biblia del Oso, la primera Biblia completa traducida al español por Casiodoro de Reina. Para los católicos, porque el 30 de septiembre es la fiesta de san Jerónimo, traductor de la Biblia al latín.",
      },
      {
        q: "¿Qué país tiene un Día de la Biblia oficial?",
        a: "La República Dominicana celebra el Día Nacional de la Biblia cada 27 de septiembre, establecido por la Ley 204 de 1984. En otros países hay celebraciones de las iglesias o de las Sociedades Bíblicas, a menudo el último domingo de septiembre, sin carácter de ley.",
      },
      {
        q: "¿En Chile hay un Día de la Biblia?",
        a: "En 2019 se propuso en la Cámara de Diputados crear un Día Nacional de la Biblia el último domingo de septiembre, pero se trataba de una propuesta. Muchas iglesias chilenas celebran igualmente el Mes de la Biblia en septiembre.",
      },
      {
        q: "¿Qué puede hacer una familia en el Mes de la Biblia?",
        a: "Leer juntos un libro breve de la Biblia, memorizar un versículo por semana, regalar una Biblia a alguien y conversar sobre la historia de cómo la Biblia llegó al español.",
      },
    ],
    sources: [
      {
        label: "Acento (República Dominicana) — Origen del Día de la Biblia en la República Dominicana",
        url: "https://acento.com.do/opinion/origen-del-dia-de-la-biblia-en-la-republica-dominicana-9556588.html",
      },
      {
        label: "Consejo Mundial de Iglesias — Argentinian churches celebrate the Month of the Bible",
        url: "https://www.oikoumene.org/news/argentinian-churches-celebrate-the-month-of-the-bible",
      },
      { label: "Wikipedia — Biblia del Oso", url: "https://es.wikipedia.org/wiki/Biblia_del_Oso" },
    ],
    blocks: [
      {
        type: "p",
        text: "En muchos países de habla hispana, septiembre es el Mes de la Biblia, y varios celebran un Día de la Biblia en ese mes. Para los evangélicos, la fecha recuerda que en septiembre de 1569 se terminó de imprimir en Basilea la primera Biblia completa en español, la llamada Biblia del Oso, traducida por Casiodoro de Reina. Para los católicos, el mes culmina con la fiesta de san Jerónimo, el 30 de septiembre. La República Dominicana tiene, además, un Día Nacional de la Biblia por ley. Este artículo explica el origen de estas celebraciones, qué se hace en distintos países y da ideas prácticas para iglesias y familias. La historia de la traducción se cuenta en [historia de la Biblia Reina-Valera](/biblia/historia-de-la-biblia-reina-valera).",
      },
      { type: "h2", text: "Por qué septiembre" },
      {
        type: "p",
        text: "Casiodoro de Reina, un antiguo monje jerónimo de Sevilla que abrazó la fe evangélica y tuvo que huir de la Inquisición, trabajó durante años en el exilio para traducir toda la Biblia al castellano. La impresión terminó en Basilea (Suiza) en septiembre de 1569; muchas iglesias evangélicas recuerdan en particular el 26 de septiembre. Se la llama Biblia del Oso por la ilustración de su portada: un oso que intenta alcanzar un panal de miel colgado de un árbol. Su vida se cuenta en [Casiodoro de Reina: biografía](/protestantismo/casiodoro-de-reina-biografia).",
      },
      {
        type: "p",
        text: "En 1602, Cipriano de Valera publicó en Ámsterdam una revisión de esa traducción. De ahí nace la familia de versiones Reina-Valera, entre ellas la de 1909 que usa este sitio. Sobre el revisor, ve [Cipriano de Valera: biografía](/protestantismo/cipriano-de-valera-biografia).",
      },
      {
        type: "p",
        text: "La tradición católica, por su parte, asocia septiembre con san Jerónimo, que dedicó gran parte de su vida a traducir la Escritura al latín y cuya fiesta es el 30 de septiembre. Por eso en varios países las conferencias episcopales también dedican septiembre a la Biblia. Es una de esas fechas en que católicos y evangélicos, desde convicciones distintas, coinciden en animar al pueblo a leer la Palabra de Dios.",
      },
      { type: "h2", text: "Cómo se celebra en distintos países" },
      {
        type: "ul",
        items: [
          "República Dominicana: el 27 de septiembre es el Día Nacional de la Biblia, establecido por la Ley 204 de 1984. La iniciativa surgió del pastor Álvaro Vicioso Santil, que dirigió durante años la Sociedad Bíblica Dominicana.",
          "Argentina: iglesias reformadas, metodistas y otras denominaciones evangélicas celebran el Mes de la Biblia con conferencias, talleres, exposiciones y actividades para jóvenes y niños. La Iglesia católica cierra el mes con una jornada nacional de la Biblia el último domingo de septiembre.",
          "Paraguay: se celebra el Día de la Biblia el cuarto domingo de septiembre, con actividades en las que ha participado la Sociedad Bíblica Paraguaya.",
          "Chile: en 2019 se propuso en la Cámara de Diputados un Día Nacional de la Biblia para el último domingo de septiembre; mientras tanto, muchas iglesias celebran el mes por su cuenta.",
          "En el resto de la región, muchas iglesias y Sociedades Bíblicas aprovechan septiembre para cultos especiales, campañas de distribución y lecturas públicas.",
        ],
      },
      {
        type: "p",
        text: "Las Sociedades Bíblicas tienen un papel central en estas campañas. Desde el siglo XIX, agentes como Diego Thomson y miles de colportores recorrieron América Latina vendiendo Biblias y Nuevos Testamentos en español; su historia está en [Diego Thomson y las sociedades bíblicas](/protestantismo/diego-thomson-y-las-sociedades-biblicas) y en [colportores bíblicos en América Latina](/protestantismo/colportores-biblicos-en-america-latina).",
      },
      { type: "h2", text: "El sentido de celebrar la Biblia" },
      {
        type: "p",
        text: "Un día dedicado a la Biblia puede convertirse en una fiesta vacía si se honra el libro sin leerlo. El salmista no celebraba la Palabra como un objeto, sino como una guía para la vida: «Lámpara es a mis pies tu palabra, y lumbrera a mi camino» (Salmo 119:105, RV1909). Pablo enseña que «Toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia» (2 Timoteo 3:16, RV1909). La Reforma insistió en que la Escritura es la autoridad final de la fe; ese principio se explica en [qué es Sola Scriptura](/estudio-biblico/que-es-sola-scriptura).",
      },
      {
        type: "p",
        text: "En tiempos de Nehemías, el pueblo se reunió para escuchar la ley de Dios, y los levitas «leían en el libro de la ley de Dios claramente, y ponían el sentido, de modo que entendiesen la lectura» (Nehemías 8:8, RV1909). Es un buen modelo para el Mes de la Biblia: leer en público, explicar con claridad y llevar a la gente a entender y obedecer.",
      },
      {
        type: "p",
        text: "También es una buena ocasión para preguntarse con honestidad cómo está nuestra relación con la Escritura. Muchas familias evangélicas tienen varias Biblias en casa, pero pocas veces las abren fuera del culto del domingo. El Mes de la Biblia puede servir para cambiar eso con pasos pequeños y constantes: diez minutos de lectura diaria, una pregunta para conversar en la cena, un cuaderno donde anotar lo que Dios enseña. Celebrar la Biblia sin leerla sería como celebrar una carta de amor sin abrir el sobre.",
      },
      { type: "h2", text: "Ideas para el Día de la Biblia en la iglesia" },
      {
        type: "ul",
        items: [
          "Lectura pública continua: leer un evangelio completo en voz alta, por turnos, en un solo culto o en una tarde.",
          "Serie de predicaciones sobre la inspiración, la autoridad y la suficiencia de la Escritura.",
          "Una noche histórica sobre la Biblia del Oso, los reformadores españoles y los colportores.",
          "Campaña de distribución de Biblias o Nuevos Testamentos en coordinación con la Sociedad Bíblica de tu país.",
          "Talleres de estudio bíblico para nuevos creyentes y para maestros de escuela dominical.",
          "Reconocimiento a los hermanos mayores que han leído la Biblia completa muchas veces, para animar a los jóvenes.",
        ],
      },
      { type: "h2", text: "Ideas para el Día de la Biblia en familia" },
      {
        type: "p",
        text: "En casa no hacen falta grandes eventos. Elige un libro breve, como Marcos, Rut o Filipenses, y léelo con tu familia durante septiembre. Memoriza con ellos un versículo por semana y escríbelo en la nevera. Cuenta a los niños la historia del oso y la miel, y pregúntales por qué la Palabra de Dios es «dulce» (Salmo 119:103). Regala una Biblia a un vecino o a un compañero de trabajo con una nota personal. Encontrarás más ideas en [enseñar la Biblia a los niños en casa](/vida-cristiana/ensenar-la-biblia-a-los-ninos-en-casa) y textos sencillos en [versículos bíblicos para niños](/biblia/versiculos-biblicos-para-ninos).",
      },
      {
        type: "p",
        text: "Septiembre también es un buen mes para empezar un hábito duradero. Puedes probar el [plan de lectura bíblica en un año](/devocionales/plan-de-lectura-biblica-en-un-ano) o, si eres nuevo, la guía [cómo leer la Biblia para principiantes](/biblia/como-leer-la-biblia-para-principiantes).",
      },
      { type: "h2", text: "Una Palabra que permanece" },
      {
        type: "p",
        text: "La Biblia del Oso se imprimió en el exilio, con poco dinero y bajo amenaza. Sus traductores no vieron el fruto de su trabajo en España ni en América, pero hoy millones de personas leen la Escritura en su lengua gracias a ellos. El Mes de la Biblia es una ocasión para agradecer esa historia y para recordar la promesa de Isaías: «Sécase la hierba, cáese la flor: mas la palabra del Dios nuestro permanece para siempre» (Isaías 40:8, RV1909). Puedes empezar hoy mismo abriendo [el Salmo 119](/biblia/salmos/119) en [la Biblia](/biblia).",
      },
    ],
  },
];
