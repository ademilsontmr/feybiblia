import type { ProtestantArticle } from "../articleTypes";

/**
 * Biographies of pre-reformers and reformers: Wycliffe, Hus, Tyndale, Calvin, Zwingli.
 * Published 2026-11-29.
 */
export const biografiasReformaArticles: ProtestantArticle[] = [
  {
    pillar: "protestantismo",
    slug: "juan-wycliffe-biografia",
    title: "Juan Wycliffe: biografía de la «estrella de la mañana»",
    description:
      "Quién fue Juan Wycliffe (c. 1330-1384): profesor de Oxford, crítico del papado, impulsor de la Biblia en inglés y precursor de la Reforma protestante.",
    keywords:
      "Juan Wycliffe biografía, quién fue Juan Wycliffe, John Wycliffe estrella de la mañana de la Reforma, Wiclef y los lolardos, Biblia de Wycliffe",
    published: "2026-11-29",
    readMinutes: 7,
    person: {
      name: "Juan Wycliffe",
      alternateName: ["John Wycliffe", "John Wyclif", "Juan Wiclef", "Ioannes Wiclefus"],
      birthDate: "1330",
      deathDate: "1384-12-31",
      birthPlace: "Yorkshire, Inglaterra",
      deathPlace: "Lutterworth, Leicestershire, Inglaterra",
      nationality: "Inglesa",
      jobTitle: "Teólogo, profesor de Oxford y precursor de la Reforma",
      sameAs: [
        "https://es.wikipedia.org/wiki/John_Wyclif",
        "https://en.wikipedia.org/wiki/John_Wycliffe",
        "https://www.wikidata.org/wiki/Q173893",
        "https://www.britannica.com/biography/John-Wycliffe",
      ],
    },
    faq: [
      {
        q: "¿Por qué llaman a Wycliffe «la estrella de la mañana de la Reforma»?",
        a: "Es un título que le dieron escritores protestantes posteriores. Como la estrella que aparece antes del amanecer, Wycliffe anunció ideas que la Reforma desarrollaría siglo y medio después: la autoridad suprema de la Escritura, la Biblia en la lengua del pueblo y la crítica a los abusos del poder eclesiástico.",
      },
      {
        q: "¿Wycliffe tradujo él solo la Biblia al inglés?",
        a: "No exactamente. La llamada Biblia de Wycliffe fue obra de un círculo de colaboradores inspirados por él, entre ellos probablemente Nicolás de Hereford y Juan Purvey. Hubo una primera versión muy literal hacia 1382 y una revisión más legible en la década siguiente. Tradujeron del latín de la Vulgata, no del hebreo ni del griego.",
      },
      {
        q: "¿Wycliffe murió quemado en la hoguera?",
        a: "No. Murió en su parroquia de Lutterworth tras un derrame cerebral, el 31 de diciembre de 1384. Pero el Concilio de Constanza lo declaró hereje en 1415 y en 1428 sus restos fueron desenterrados, quemados y arrojados al río Swift.",
      },
      {
        q: "¿Qué relación tiene Wycliffe con los traductores bíblicos actuales?",
        a: "La organización Wycliffe Bible Translators, nacida del trabajo de William Cameron Townsend en Guatemala y constituida en 1942, tomó su nombre como homenaje a su convicción de que todo pueblo debe leer la Biblia en su propia lengua.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — John Wycliffe", url: "https://www.britannica.com/biography/John-Wycliffe" },
      {
        label: "Christian History Institute — Timeline: Wycliffe’s World",
        url: "https://christianhistoryinstitute.org/magazine/article/timeline-wycliffes-world",
      },
      { label: "History Today — John Wycliffe condemned as a heretic", url: "https://www.historytoday.com/archive/john-wycliffe-condemned-heretic" },
      { label: "Wycliffe Bible Translators — Our story", url: "https://wycliffe.org/our-story" },
    ],
    blocks: [
      {
        type: "p",
        text: "Juan Wycliffe (hacia 1330-1384) fue un sacerdote y profesor de Oxford que, más de un siglo antes de Lutero, sostuvo que la Escritura está por encima del papa, criticó la riqueza y el poder del clero y animó a traducir la Biblia completa al inglés. Por eso la tradición protestante lo recuerda como «la estrella de la mañana de la Reforma». Su vida muestra cómo una sola convicción, que la Palabra de Dios pertenece a todo el pueblo, puede atravesar siglos y fronteras.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: hacia 1330 (las fuentes oscilan entre 1320 y 1330), en Yorkshire, al norte de Inglaterra.",
          "Muerte: 31 de diciembre de 1384, en Lutterworth (Leicestershire), tras un derrame cerebral.",
          "Conocido por: defender la autoridad suprema de la Biblia, inspirar la primera Biblia completa en inglés y dar origen al movimiento lolardo.",
          "Obras principales: De civili dominio, De veritate sacrae Scripturae (1378), De ecclesia, De eucharistia y el Trialogus.",
          "Tradición: sacerdote católico medieval; precursor de la Reforma protestante.",
        ],
      },
      { type: "h2", text: "Primeros años y formación en Oxford" },
      {
        type: "p",
        text: "Se sabe poco de su infancia. Wycliffe procedía de una familia de terratenientes de Yorkshire y llegó joven a Oxford, entonces uno de los grandes centros intelectuales de Europa. Allí pasó casi toda su vida adulta como estudiante, maestro y finalmente doctor en teología, grado que obtuvo hacia 1372. Fue maestro del colegio Balliol en la década de 1360 y se ganó fama de ser el filósofo más agudo de su generación.",
      },
      {
        type: "p",
        text: "Su formación era escolástica: lógica, metafísica y comentario de la Escritura en latín. No fue un predicador popular de origen humilde, sino un académico respetado. Eso explica por qué sus ideas tuvieron tanto peso: venían del corazón mismo de la universidad. En 1374 recibió la parroquia de Lutterworth, que conservó hasta su muerte, y ese mismo año formó parte de una delegación inglesa enviada a Brujas para negociar con representantes del papa.",
      },
      { type: "h2", text: "De consejero de la corona a crítico del papado" },
      {
        type: "p",
        text: "En la década de 1370 Inglaterra discutía cuánto dinero debía enviar a la curia papal, que entonces residía en Aviñón. Wycliffe, protegido por el poderoso Juan de Gante, duque de Lancaster, defendió que la autoridad civil podía quitar bienes a un clero que vivía en pecado. En su tratado sobre el dominio civil sostuvo que todo poder legítimo viene de Dios y depende de la gracia, no del cargo.",
      },
      {
        type: "p",
        text: "En 1377 el papa Gregorio XI condenó varias de sus tesis, pero la protección de la nobleza y de la universidad lo mantuvo a salvo. Al año siguiente estalló el Gran Cisma de Occidente, con dos papas que se excomulgaban mutuamente. Para Wycliffe fue una señal clara: la Iglesia no podía apoyarse en una jerarquía dividida, sino en la Escritura. Desde entonces sus escritos se volvieron más radicales.",
      },
      { type: "h3", text: "La Eucaristía y la ruptura" },
      {
        type: "p",
        text: "Hacia 1379 o 1380 rechazó la doctrina de la transubstanciación. Afirmaba que Cristo está verdaderamente presente en el sacramento, pero que el pan no deja de ser pan. Esta postura le hizo perder el apoyo de muchos aliados, incluido Juan de Gante. La revuelta campesina de 1381, en la que no participó, se usó además para acusar a sus ideas de provocar desorden.",
      },
      {
        type: "p",
        text: "En mayo de 1382 un sínodo reunido en el convento de los dominicos de Londres, conocido como sínodo de Blackfriars o «del terremoto» porque durante sus sesiones tembló la tierra, condenó muchas de sus enseñanzas. Sus seguidores en Oxford fueron obligados a retractarse. Wycliffe se retiró a Lutterworth, donde siguió escribiendo hasta que un derrame lo dejó paralizado. Murió el último día de 1384.",
      },
      { type: "h2", text: "La Biblia de Wycliffe y los lolardos" },
      {
        type: "p",
        text: "La gran herencia de Wycliffe es la convicción de que el labrador y el artesano tienen derecho a leer la Palabra. El salmista ya lo había dicho: «Lámpara es a mis pies tu palabra, y lumbrera a mi camino» (Salmos 119:105, RV1909). Bajo su inspiración, un grupo de colaboradores tradujo toda la Biblia de la Vulgata latina al inglés. La primera versión, muy pegada al latín, apareció hacia 1382; una revisión más clara circuló en la década siguiente. Se copiaban a mano, porque aún no existía la imprenta, y se conservan más de doscientos cincuenta manuscritos.",
      },
      {
        type: "p",
        text: "Sus seguidores, llamados lolardos, recorrían los caminos predicando con esas Biblias. La reacción fue dura: en 1401 una ley inglesa permitió quemar a los herejes y en 1409 las Constituciones de Oxford prohibieron traducir o leer la Escritura en inglés sin licencia del obispo. Aun así, el movimiento sobrevivió en secreto y preparó el terreno para la obra de [William Tyndale](/protestantismo/william-tyndale-biografia) en el siglo XVI.",
      },
      { type: "h2", text: "Sus enseñanzas en palabras sencillas" },
      {
        type: "ul",
        items: [
          "La Escritura es la autoridad suprema: todo lo que enseña la Iglesia debe medirse por la Biblia. Es una forma temprana de lo que después se llamó [Sola Scriptura](/estudio-biblico/que-es-sola-scriptura).",
          "La verdadera Iglesia es la comunidad de los elegidos por Dios, no simplemente la institución visible con su jerarquía.",
          "El clero debe vivir en pobreza y servir; una autoridad que vive en pecado pierde su legitimidad moral.",
          "Cristo es la cabeza de la Iglesia; el papa no lo es por derecho divino, y un papa que no sigue a Cristo no merece obediencia.",
          "La predicación de la Palabra es más importante que las peregrinaciones, las indulgencias y el culto a las reliquias.",
        ],
      },
      { type: "h2", text: "Controversias y límites de Juan Wycliffe" },
      {
        type: "p",
        text: "Wycliffe no fue un protestante antes de tiempo. Nunca enseñó con claridad la justificación solo por la fe tal como la entendería Lutero; su teología seguía siendo medieval en muchos puntos. Su idea del dominio por la gracia, llevada al extremo, podía justificar que cualquiera desobedeciera a una autoridad que juzgara pecadora, y por eso sus enemigos lo acusaron de alentar la rebelión. También fue un polemista áspero, con un lenguaje duro contra los frailes que hoy no imitaríamos.",
      },
      {
        type: "p",
        text: "Hay que reconocer, además, que la Iglesia de su tiempo tenía razones pastorales para temer traducciones sin control. Pero la historia mostró que el remedio no era esconder la Biblia, sino traducirla bien y enseñarla con cuidado. Para conocer la respuesta católica posterior a la Reforma puedes leer sobre [la Contrarreforma y el Concilio de Trento](/protestantismo/contrarreforma-concilio-de-trento).",
      },
      { type: "h2", text: "Legado: de Oxford a Praga y al mundo hispano" },
      {
        type: "p",
        text: "Sus libros viajaron a Bohemia con estudiantes checos que llegaron a Oxford después del matrimonio del rey Ricardo II con Ana de Bohemia en 1382. Allí los leyó [Jan Hus](/protestantismo/jan-hus-biografia), que hizo suyas muchas de sus ideas. El Concilio de Constanza condenó a ambos: a Hus lo quemó en 1415 y ordenó desenterrar los huesos de Wycliffe, cosa que se hizo en 1428 por mandato del papa Martín V. Sus cenizas fueron arrojadas al río Swift. Siglos después, escritores protestantes vieron en ese río una imagen de cómo su doctrina se esparció por todo el mundo.",
      },
      {
        type: "p",
        text: "En el mundo de habla hispana su nombre es conocido sobre todo por la organización Wycliffe Bible Translators. Su fundador, William Cameron Townsend, llegó a Guatemala en 1917 para vender Biblias en castellano y descubrió que muchos indígenas cakchiqueles no hablaban español. Dedicó más de una década a traducir el Nuevo Testamento a su lengua, y de esa experiencia nacieron en 1942 Wycliffe y el Instituto Lingüístico de Verano, que trabajaron en México, Perú y muchos otros países. Es la misma pasión que movió a los traductores españoles del siglo XVI, como [Francisco de Enzinas](/protestantismo/francisco-de-enzinas-nuevo-testamento) y [Casiodoro de Reina](/protestantismo/casiodoro-de-reina-biografia), cuya historia cuenta la [Biblia Reina-Valera](/biblia/historia-de-la-biblia-reina-valera).",
      },
      { type: "h2", text: "Qué podemos aprender hoy de Juan Wycliffe" },
      {
        type: "p",
        text: "Wycliffe te recuerda que la Biblia en tu idioma no es un detalle menor: es un regalo que costó persecución, exilio y hogueras. También muestra que la reforma de la Iglesia empieza por volver a la Escritura con humildad, aunque eso incomode a los poderosos. Como escribió Pablo, «toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia» (2 Timoteo 3:16, RV1909).",
      },
      {
        type: "p",
        text: "Si quieres seguir esta historia, lee la [historia de la Reforma protestante](/protestantismo/historia-de-la-reforma-protestante) y la guía sobre [quién fundó el protestantismo](/protestantismo/quien-fundo-el-protestantismo), que explica cómo los precursores prepararon el camino a Lutero. Y, sobre todo, abre tu Biblia hoy: es la mejor manera de honrar a quienes lucharon para que pudieras leerla.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "jan-hus-biografia",
    title: "Jan Hus: biografía del reformador checo quemado en Constanza",
    description:
      "Quién fue Jan Hus (c. 1370-1415): predicador de Praga, lector de Wycliffe, condenado en el Concilio de Constanza y raíz de la Iglesia morava.",
    keywords:
      "Jan Hus biografía, quién fue Jan Hus, Juan Hus reformador checo, Jan Hus Concilio de Constanza, husitas y hermanos moravos",
    published: "2026-11-29",
    readMinutes: 6,
    person: {
      name: "Jan Hus",
      alternateName: ["Juan Hus", "John Huss", "Johannes Hus", "Iohannes Hus"],
      birthDate: "1370",
      deathDate: "1415-07-06",
      birthPlace: "Husinec, Bohemia",
      deathPlace: "Constanza, Sacro Imperio Romano Germánico",
      nationality: "Checa (Bohemia)",
      jobTitle: "Sacerdote, predicador y reformador checo",
      sameAs: [
        "https://es.wikipedia.org/wiki/Jan_Hus",
        "https://en.wikipedia.org/wiki/Jan_Hus",
        "https://www.wikidata.org/wiki/Q43977",
        "https://www.britannica.com/biography/Jan-Hus",
      ],
    },
    faq: [
      {
        q: "¿Por qué condenaron a Jan Hus?",
        a: "El Concilio de Constanza lo juzgó como seguidor de las doctrinas de Wycliffe. Lo acusaron, entre otras cosas, de negar la autoridad del papa y de enseñar que la Iglesia es la comunidad de los predestinados. Hus pidió que le mostraran sus errores con la Escritura y se negó a abjurar de tesis que decía no haber enseñado. Fue quemado el 6 de julio de 1415.",
      },
      {
        q: "¿Es cierto que Hus profetizó la llegada de Lutero?",
        a: "Circula la leyenda de que dijo: «hoy asan un ganso (hus en checo), pero vendrá un cisne». No hay prueba de que lo dijera así; la frase se popularizó después, en ambientes luteranos. Lo que sí es histórico es que Lutero, al leer sus escritos, reconoció que coincidía con él.",
      },
      {
        q: "¿Qué iglesia actual desciende de Jan Hus?",
        a: "La Unidad de los Hermanos (Unitas Fratrum), fundada en Bohemia en 1457 por herederos del movimiento husita, renació en el siglo XVIII en Herrnhut como Iglesia Morava. Hoy tiene presencia importante en Nicaragua, Tanzania, Sudáfrica y el Caribe. En la República Checa existe además la Iglesia Checoslovaca Husita, fundada en 1920.",
      },
      {
        q: "¿La Iglesia católica ha revisado el caso de Hus?",
        a: "En diciembre de 1999 el papa Juan Pablo II expresó su profundo pesar por la cruel muerte de Hus y reconoció su valentía moral, sin revisar formalmente la sentencia doctrinal.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — Jan Hus", url: "https://www.britannica.com/biography/Jan-Hus" },
      {
        label: "Juan Pablo II — Discurso al simposio internacional sobre Jan Hus (17 de diciembre de 1999), vatican.va",
        url: "https://www.vatican.va/content/john-paul-ii/es/speeches/1999/december/documents/hf_jp-ii_spe_17121999_jan-hus.html",
      },
      { label: "Presbyterian Historical Society — Remembering Jan Hus", url: "https://history.pcusa.org/node/8709" },
    ],
    blocks: [
      {
        type: "p",
        text: "Jan Hus (hacia 1370-1415) fue un sacerdote y profesor checo que predicó en la capilla de Belén de Praga, defendió la autoridad de la Escritura sobre la del papa y murió en la hoguera en el Concilio de Constanza. Un siglo antes de Lutero ya pedía una Iglesia más fiel a Cristo y más pobre. Su muerte encendió en Bohemia un movimiento que nunca se apagó del todo y que, a través de los hermanos moravos, llegó hasta América Latina.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: hacia 1370 (las fuentes dan entre 1369 y 1372), en Husinec, en el sur de Bohemia.",
          "Muerte: 6 de julio de 1415, quemado en la hoguera en Constanza, a orillas del lago de Constanza.",
          "Conocido por: su predicación en checo, su crítica a las indulgencias y su firmeza ante el Concilio de Constanza.",
          "Obras principales: De ecclesia (1413), sermones y escritos devocionales en checo, y sus cartas desde la prisión.",
          "Tradición: sacerdote católico medieval; precursor de la Reforma y figura fundadora del movimiento husita.",
        ],
      },
      { type: "h2", text: "Infancia pobre y estudios en Praga" },
      {
        type: "p",
        text: "Hus nació en una familia campesina de Husinec, aldea de la que tomó su nombre. Llegó a Praga sin recursos y, según contó él mismo más tarde, al principio quería ser sacerdote para tener una vida cómoda y respetada. En la Universidad Carolina obtuvo el bachillerato en 1393 y la maestría en 1396. Fue ordenado sacerdote hacia 1400 y pronto se convirtió en profesor de artes y luego en decano de la facultad.",
      },
      {
        type: "p",
        text: "En esos años algo cambió en su corazón. La lectura de la Biblia y de los escritos de [Juan Wycliffe](/protestantismo/juan-wycliffe-biografia), que habían llegado a Praga con estudiantes que volvían de Oxford, lo llevaron a tomarse en serio el llamado al arrepentimiento. Ya no le bastaba una fe de costumbre: quería vivir y predicar el evangelio.",
      },
      { type: "h2", text: "El predicador de la capilla de Belén" },
      {
        type: "p",
        text: "En 1402 fue nombrado predicador de la capilla de Belén, un templo fundado en 1391 para que el pueblo escuchara sermones en checo y no solo en latín. Allí predicaba con frecuencia a miles de personas, desde artesanos hasta miembros de la corte. Denunciaba la simonía, es decir, la compra y venta de cargos eclesiásticos, la vida lujosa de muchos clérigos y la superstición. Su mensaje tocaba la conciencia, no solo la mente.",
      },
      {
        type: "p",
        text: "En 1409 el decreto de Kutná Hora dio a los checos el control de la universidad y Hus fue elegido rector. Pero la lectura de Wycliffe dividía a Praga. El arzobispo Zbyněk mandó quemar los libros del inglés en 1410 y excomulgó a Hus, que siguió predicando. La ruptura definitiva llegó en 1412, cuando el papa de Pisa, Juan XXIII, mandó vender indulgencias para financiar una guerra contra su rival. Hus protestó públicamente: ningún papa, decía, puede tomar la espada en nombre de la Iglesia ni vender el perdón de Dios.",
      },
      { type: "h3", text: "El exilio y De ecclesia" },
      {
        type: "p",
        text: "Para evitar que Praga sufriera el entredicho, Hus salió de la ciudad y se refugió en castillos del sur de Bohemia. Allí predicó a campesinos al aire libre y escribió sus obras más importantes, entre ellas De ecclesia (Sobre la Iglesia), de 1413, y numerosos escritos en checo para la gente sencilla.",
      },
      { type: "h2", text: "El Concilio de Constanza" },
      {
        type: "p",
        text: "En 1414 se reunió en Constanza un gran concilio para poner fin al cisma que tenía a tres papas rivales. El emperador Segismundo ofreció a Hus un salvoconducto para que expusiera allí sus ideas. Hus llegó a comienzos de noviembre, convencido de que podría debatir. A las pocas semanas fue arrestado, con el consentimiento tácito del emperador, y encerrado en condiciones muy duras. Nunca recuperó la libertad.",
      },
      {
        type: "p",
        text: "En junio de 1415 compareció en varias audiencias. Le exigieron abjurar de una lista de proposiciones. Hus respondió que algunas nunca las había enseñado y que, en las demás, solo cambiaría de opinión si le demostraban su error con la Escritura. Sus cartas desde la prisión revelan a un hombre asustado pero firme, que pedía a sus amigos amar la verdad. El 6 de julio fue degradado del sacerdocio y quemado a las afueras de la ciudad. Sus cenizas fueron arrojadas al Rin. Al año siguiente murió del mismo modo su amigo Jerónimo de Praga.",
      },
      {
        type: "p",
        text: "Su actitud recuerda la respuesta de los apóstoles ante el Sanedrín: «Es menester obedecer a Dios antes que a los hombres» (Hechos 5:29, RV1909).",
      },
      { type: "h2", text: "Sus enseñanzas principales" },
      {
        type: "ul",
        items: [
          "Cristo, no el papa, es la cabeza de la Iglesia. El papa merece obediencia solo cuando sigue a Cristo.",
          "La Iglesia verdadera es el conjunto de los que Dios ha escogido para salvación, no solo la estructura visible.",
          "La Escritura es la norma para juzgar la enseñanza de pastores, obispos y concilios.",
          "El perdón de los pecados viene de Dios por el arrepentimiento, y no puede comprarse con dinero.",
          "La predicación en la lengua del pueblo es un deber del pastor, no un privilegio opcional.",
        ],
      },
      {
        type: "p",
        text: "Hus no rechazó la misa ni los siete sacramentos, y siguió creyendo en la transubstanciación, a diferencia de Wycliffe. Tampoco formuló la justificación por la fe sola como lo haría Lutero. Era un reformador moral y eclesial dentro de la Iglesia medieval, no el fundador de una nueva denominación.",
      },
      { type: "h2", text: "Controversias y límites de Jan Hus" },
      {
        type: "p",
        text: "Su muerte desató en Bohemia una reacción que acabó en guerra. Entre 1419 y 1434 los husitas derrotaron varias cruzadas enviadas contra ellos, pero también cometieron violencias y se dividieron entre moderados y radicales taboritas. Sería injusto cargar a Hus con lo que otros hicieron en su nombre, pero conviene recordar que la defensa de la verdad nunca justifica la espada. Por otra parte, el trato que recibió en Constanza, con un salvoconducto incumplido, sigue siendo una herida. En 1999 Juan Pablo II expresó su profundo pesar por la cruel muerte de Hus, un gesto que muchos protestantes valoraron.",
      },
      { type: "h2", text: "Legado: de Bohemia a Lutero y a Nicaragua" },
      {
        type: "p",
        text: "En 1519, durante la disputa de Leipzig, acusaron a Lutero de ser husita. Al leer después los escritos de Hus, Lutero reconoció en una carta de 1520 que, sin saberlo, había enseñado lo mismo. Así, la llama de Praga pasó a Wittenberg; puedes seguir esa historia en la [cronología de Martín Lutero](/protestantismo/martin-lutero-cronologia-de-la-reforma).",
      },
      {
        type: "p",
        text: "Los herederos de Hus fundaron en 1457 la Unidad de los Hermanos, perseguida durante siglos y renovada en el siglo XVIII en Herrnhut como [Iglesia Morava](/protestantismo/iglesia-morava-unitas-fratrum). Aquellos moravos fueron pioneros de las misiones protestantes y en 1849 llegaron a la costa caribe de Nicaragua, donde hoy su iglesia es parte de la identidad de los pueblos miskitos y creoles; lo cuenta la historia de los [evangélicos en Nicaragua](/protestantismo/evangelicos-en-nicaragua-historia). En la República Checa, el 6 de julio es fiesta nacional y una gran estatua de Hus preside la plaza de la Ciudad Vieja de Praga.",
      },
      { type: "h2", text: "Qué podemos aprender hoy de Jan Hus" },
      {
        type: "p",
        text: "Hus te enseña que la fidelidad a la verdad puede costar caro y que vale la pena. No era un héroe sin miedo: en sus cartas se nota la angustia, pero también la confianza en Cristo. Su vida invita a examinar tu propia fe a la luz de la Escritura, a predicar el evangelio con claridad y a no confundir la lealtad a una institución con la lealtad a Jesús. «Y conoceréis la verdad, y la verdad os libertará» (Juan 8:32, RV1909).",
      },
      {
        type: "p",
        text: "Para ver cómo su ejemplo inspiró a otros reformadores, lee la guía sobre [líderes de la Reforma además de Lutero](/protestantismo/lideres-de-la-reforma-ademas-de-lutero) y la [historia de la Reforma protestante](/protestantismo/historia-de-la-reforma-protestante).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "william-tyndale-biografia",
    title: "William Tyndale: biografía del traductor de la Biblia inglesa",
    description:
      "Quién fue William Tyndale (c. 1494-1536): tradujo el Nuevo Testamento del griego al inglés, vivió en el exilio y murió ejecutado en Vilvoorde.",
    keywords:
      "William Tyndale biografía, quién fue William Tyndale, Guillermo Tyndale traductor de la Biblia, Nuevo Testamento de Tyndale 1526, muerte de Tyndale en Vilvoorde",
    published: "2026-11-29",
    readMinutes: 6,
    person: {
      name: "William Tyndale",
      alternateName: ["Guillermo Tyndale", "William Tindale", "William Hychyns"],
      birthDate: "1494",
      deathDate: "1536-10-06",
      birthPlace: "Gloucestershire, Inglaterra",
      deathPlace: "Vilvoorde, Ducado de Brabante (actual Bélgica)",
      nationality: "Inglesa",
      jobTitle: "Traductor de la Biblia y reformador inglés",
      sameAs: [
        "https://es.wikipedia.org/wiki/Guillermo_Tyndale",
        "https://en.wikipedia.org/wiki/William_Tyndale",
        "https://www.wikidata.org/wiki/Q219639",
        "https://www.britannica.com/biography/William-Tyndale",
      ],
    },
    faq: [
      {
        q: "¿Qué diferencia hay entre la Biblia de Wycliffe y la de Tyndale?",
        a: "La de Wycliffe, del siglo XIV, se tradujo del latín de la Vulgata y circuló en manuscritos. Tyndale, en el siglo XVI, tradujo directamente del griego y del hebreo y usó la imprenta, lo que permitió difundir miles de ejemplares baratos.",
      },
      {
        q: "¿Cuáles fueron las últimas palabras de Tyndale?",
        a: "Según el martirologio de John Foxe, antes de morir oró pidiendo al Señor que abriera los ojos del rey de Inglaterra. Es la tradición más conocida; no tenemos otra fuente directa que la confirme.",
      },
      {
        q: "¿Influyó Tyndale en la versión King James?",
        a: "Sí, de forma decisiva. Los traductores de 1611 partieron de la tradición de Biblias inglesas que comenzó con Tyndale, y los estudiosos coinciden en que gran parte del Nuevo Testamento de la King James conserva su redacción.",
      },
      {
        q: "¿Hubo un Tyndale español?",
        a: "Varios reformadores españoles vivieron una historia paralela: Francisco de Enzinas publicó su Nuevo Testamento en Amberes en 1543 y fue encarcelado; Casiodoro de Reina publicó la Biblia completa en Basilea en 1569 tras años de exilio.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — William Tyndale", url: "https://www.britannica.com/biography/William-Tyndale" },
      {
        label: "Christian History Institute — A Man for All People: Introducing William Tyndale",
        url: "https://christianhistoryinstitute.org/magazine/article/a-man-for-all-people",
      },
      { label: "Crossway — The Life, Work, and Legacy of William Tyndale", url: "https://www.crossway.org/articles/the-life-work-and-legacy-of-william-tyndale/" },
    ],
    blocks: [
      {
        type: "p",
        text: "William Tyndale (hacia 1494-1536) fue el sacerdote y erudito inglés que tradujo por primera vez el Nuevo Testamento del griego al inglés y lo hizo imprimir, a pesar de que en su país estaba prohibido. Vivió doce años como fugitivo en el continente, fue traicionado, encarcelado y ejecutado cerca de Bruselas. Su traducción moldeó todas las Biblias inglesas posteriores, incluida la King James, y su historia se parece mucho a la de los traductores españoles de la Reina-Valera.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: hacia 1494, en el condado de Gloucestershire, Inglaterra.",
          "Muerte: octubre de 1536 (tradicionalmente el 6 de octubre), estrangulado y quemado en Vilvoorde, cerca de Bruselas.",
          "Conocido por: el primer Nuevo Testamento impreso en inglés traducido del griego (1526) y la traducción del Pentateuco desde el hebreo (1530).",
          "Obras principales: Nuevo Testamento (1526, revisado en 1534), Pentateuco (1530), La obediencia del cristiano (1528), Respuesta a Tomás Moro (1531).",
          "Tradición: reformador inglés, cercano a la teología luterana; raíz de la Iglesia anglicana evangélica.",
        ],
      },
      { type: "h2", text: "Formación en Oxford y una pregunta incómoda" },
      {
        type: "p",
        text: "Tyndale estudió en Magdalen Hall, en Oxford, donde obtuvo el bachillerato en 1512 y la maestría en 1515. Después pasó probablemente por Cambridge, donde se leía el Nuevo Testamento griego publicado por Erasmo en 1516. Dominaba varios idiomas, entre ellos el griego, el latín y más tarde el hebreo. Le dolía que en Oxford se pudiera estudiar teología durante años sin leer la Biblia en serio.",
      },
      {
        type: "p",
        text: "Hacia 1521 trabajó como tutor en la casa de la familia Walsh, en Little Sodbury. Allí discutía con clérigos de la zona y se convenció de que la ignorancia bíblica del pueblo, y de muchos sacerdotes, solo se curaría poniendo la Escritura en inglés. Según el relato de John Foxe, le dijo a un clérigo que, si Dios le daba vida, haría que un muchacho que ara el campo conociera la Escritura mejor que él. Es una frase transmitida por Foxe, pero resume con exactitud su vocación.",
      },
      { type: "h2", text: "Exilio y traducción" },
      {
        type: "p",
        text: "En 1523 pidió apoyo al obispo de Londres, Cuthbert Tunstall, para traducir la Biblia. El obispo lo rechazó. Las Constituciones de Oxford de 1409, dictadas contra los seguidores de [Juan Wycliffe](/protestantismo/juan-wycliffe-biografia), seguían prohibiendo cualquier traducción sin permiso. Tyndale comprendió que en Inglaterra no podría hacerlo y en 1524 salió hacia Alemania. Nunca volvería.",
      },
      {
        type: "p",
        text: "En 1525 comenzó a imprimir su Nuevo Testamento en Colonia, pero la edición fue descubierta y tuvo que huir con los pliegos que pudo salvar. En Worms, ciudad que se inclinaba por la Reforma, el impresor Peter Schöffer terminó la primera edición completa, y los primeros ejemplares llegaron a Inglaterra en 1526, escondidos en fardos de mercancía. El obispo Tunstall compró y quemó públicamente muchos de ellos en Londres. Irónicamente, ese dinero ayudó a financiar nuevas ediciones.",
      },
      { type: "h3", text: "Amberes y el Antiguo Testamento" },
      {
        type: "p",
        text: "Instalado en Amberes, Tyndale aprendió hebreo y publicó en 1530 el Pentateuco, seguido del libro de Jonás. En 1534 sacó una revisión cuidadosa del Nuevo Testamento. Al mismo tiempo escribió tratados como La obediencia del cristiano (1528) y sostuvo una dura polémica con Tomás Moro, que lo acusaba de herejía por traducir «congregación» en lugar de «iglesia», «anciano» en lugar de «sacerdote» y «arrepentirse» en lugar de «hacer penitencia».",
      },
      { type: "h2", text: "Traición, prisión y muerte" },
      {
        type: "p",
        text: "En mayo de 1535 un inglés llamado Henry Phillips se ganó su confianza y lo entregó a las autoridades imperiales. Tyndale pasó más de un año en el castillo de Vilvoorde. En una carta de esa época, conservada en latín, pedía ropa de abrigo y, sobre todo, su Biblia hebrea, su gramática y su diccionario para seguir trabajando. Fue condenado por herejía y, en octubre de 1536, estrangulado y quemado. Foxe cuenta que sus últimas palabras fueron una oración para que Dios abriera los ojos del rey de Inglaterra.",
      },
      {
        type: "p",
        text: "Poco después la situación cambió. En 1535 ya había aparecido la Biblia de Coverdale, muy dependiente de Tyndale, y en 1537 la Biblia de Mateo, que recogía su trabajo, se vendió con licencia real. En 1539 la Gran Biblia se colocó por orden real en las parroquias inglesas.",
      },
      { type: "h2", text: "La teología de William Tyndale en palabras sencillas" },
      {
        type: "ul",
        items: [
          "La fe viene por escuchar la Palabra: «Luego la fe es por el oir; y el oir por la palabra de Dios» (Romanos 10:17, RV1909). Por eso todo creyente necesita la Biblia en su idioma.",
          "La justificación es por la fe en Cristo; las buenas obras son fruto de la fe, no su causa.",
          "La Escritura debe interpretarse en su sentido llano y no a través de alegorías que la oscurecen.",
          "El cristiano obedece a las autoridades civiles, pero ninguna autoridad puede impedirle obedecer a Dios.",
          "La traducción debe ser clara, breve y cercana al habla popular, sin dejar de ser fiel al original.",
        ],
      },
      { type: "h2", text: "Controversias y límites de William Tyndale" },
      {
        type: "p",
        text: "Tyndale no fue perfecto. Sus notas y prólogos atacaban con dureza al papado y a los obispos, con un tono que hoy resultaría ofensivo. Además, en La obediencia del cristiano exaltó tanto la autoridad del rey que Enrique VIII llegó a usar ese libro a su favor, aunque luego Tyndale se opuso abiertamente a su divorcio, lo que lo dejó sin protección. Sus ideas sobre la Santa Cena se acercaban a las de [Ulrico Zwinglio](/protestantismo/ulrico-zwinglio-biografia), lo que le valió críticas también desde el lado luterano. Fue, en suma, un hombre de convicciones fuertes en una época sin tolerancia.",
      },
      { type: "h2", text: "Legado en inglés y paralelos en español" },
      {
        type: "p",
        text: "La lengua inglesa le debe expresiones que siguen vivas, y los traductores de la King James de 1611 conservaron buena parte de su redacción. Pero su legado más profundo es la convicción de que la Biblia debe hablar el idioma de la casa y del trabajo. «El principio de tus palabras alumbra; hace entender a los simples» (Salmos 119:130, RV1909).",
      },
      {
        type: "p",
        text: "Si lees la Biblia en castellano, tienes tu propio Tyndale. Pocos años después, el burgalés [Francisco de Enzinas](/protestantismo/francisco-de-enzinas-nuevo-testamento) publicó en Amberes, en 1543, su Nuevo Testamento traducido del griego y acabó en la cárcel de Bruselas, a pocos kilómetros de donde había muerto Tyndale. [Casiodoro de Reina](/protestantismo/casiodoro-de-reina-biografia) huyó de Sevilla y publicó en 1569 la primera Biblia completa en castellano, revisada luego por [Cipriano de Valera](/protestantismo/cipriano-de-valera-biografia). Toda esa historia se cuenta en la [historia de la Biblia Reina-Valera](/biblia/historia-de-la-biblia-reina-valera). Como Tyndale, ellos tradujeron en el exilio, perseguidos, para que el pueblo pudiera leer.",
      },
      { type: "h2", text: "Qué podemos aprender hoy de William Tyndale" },
      {
        type: "p",
        text: "Tyndale te desafía a valorar la Biblia que tienes en la mesa. Él dio la vida para que gente común pudiera leerla; tú puedes abrirla cada día sin miedo. También muestra que la traducción bíblica es una forma de amor al prójimo: poner la Palabra en palabras que entiendan los demás. Si quieres empezar, la guía [cómo leer la Biblia para principiantes](/biblia/como-leer-la-biblia-para-principiantes) es un buen primer paso, y [¿Es confiable la Biblia?](/biblia/es-confiable-la-biblia) explica cómo llegaron hasta nosotros los textos griegos y hebreos que él tradujo.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "juan-calvino-biografia",
    title: "Juan Calvino: vida, teología y legado del reformador",
    description:
      "Quién fue Juan Calvino (1509-1564): su conversión, la Institución, Ginebra, el caso Servet contado con honestidad y su influencia en el mundo hispano.",
    keywords:
      "Juan Calvino biografía, quién fue Juan Calvino, Calvino y Miguel Servet, Juan Calvino Ginebra, Institución de la religión cristiana",
    published: "2026-11-29",
    readMinutes: 6,
    person: {
      name: "Juan Calvino",
      alternateName: ["Jean Calvin", "Jean Cauvin", "John Calvin", "Ioannes Calvinus"],
      birthDate: "1509-07-10",
      deathDate: "1564-05-27",
      birthPlace: "Noyon, Picardía, Francia",
      deathPlace: "Ginebra, República de Ginebra",
      nationality: "Francesa",
      jobTitle: "Teólogo, pastor y reformador protestante",
      sameAs: [
        "https://es.wikipedia.org/wiki/Juan_Calvino",
        "https://en.wikipedia.org/wiki/John_Calvin",
        "https://www.wikidata.org/wiki/Q37577",
        "https://www.britannica.com/biography/John-Calvin",
      ],
    },
    faq: [
      {
        q: "¿Calvino mandó quemar a Miguel Servet?",
        a: "Calvino denunció a Servet, preparó las acusaciones teológicas y apoyó su condena a muerte; la sentencia la dictó el Consejo de Ginebra, con el respaldo de otras ciudades suizas. Calvino pidió una forma de ejecución menos cruel, pero no se opuso a la pena capital. Hoy la mayoría de los reformados lo considera un grave error.",
      },
      {
        q: "¿Qué es el calvinismo?",
        a: "Es el nombre popular de la tradición reformada, que enfatiza la soberanía de Dios, la autoridad de la Escritura y la salvación por gracia. Calvino no inventó la palabra ni fue su único autor, y muchas iglesias reformadas prefieren llamarse simplemente reformadas.",
      },
      {
        q: "¿Se tradujo la obra de Calvino al español?",
        a: "Sí. Cipriano de Valera publicó en Londres en 1597 una traducción de la Institución de la religión cristiana. En el siglo XX esa edición se reprodujo en Buenos Aires y circularon nuevas traducciones en América Latina y España.",
      },
      {
        q: "¿Dónde está enterrado Calvino?",
        a: "Fue enterrado en el cementerio de Plainpalais, en Ginebra, en una tumba sin lápida, tal como él pidió, para evitar cualquier veneración. La tumba que hoy se señala allí es una identificación tradicional.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — John Calvin", url: "https://www.britannica.com/biography/John-Calvin" },
      {
        label: "Philip Schaff, History of the Christian Church, vol. VIII — El proceso y la ejecución de Servet (CCEL)",
        url: "https://ccel.org/ccel/schaff/hcc8.iv.xvi.xx.html",
      },
      { label: "Ville de Genève — Stèle, statue et plaque Michel Servet", url: "https://www.geneve.ch/stele-statue-plaque-michel-servet" },
      { label: "Universidad Pablo de Olavide — Cipriano de Valera", url: "https://www.upo.es/lareformaensevilla/cipriano-de-valera-1532-16/" },
    ],
    blocks: [
      {
        type: "p",
        text: "Juan Calvino (1509-1564) fue un teólogo y pastor francés que dirigió la Reforma en Ginebra y escribió la Institución de la religión cristiana, la exposición más influyente de la fe protestante en el siglo XVI. De su enseñanza nació la tradición reformada, de la que proceden presbiterianos, reformados continentales y buena parte de los bautistas e independientes. Fue un pastor incansable y un intérprete brillante de la Biblia, pero también el hombre que apoyó la condena de Miguel Servet, un capítulo que hay que contar sin excusas.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 10 de julio de 1509, en Noyon, Picardía (norte de Francia).",
          "Muerte: 27 de mayo de 1564, en Ginebra.",
          "Conocido por: la Institución de la religión cristiana, la organización de la iglesia de Ginebra y sus comentarios bíblicos.",
          "Obras principales: Institución de la religión cristiana (1536; edición latina definitiva de 1559), comentarios a casi toda la Biblia, Ordenanzas eclesiásticas (1541) y el Catecismo de Ginebra.",
          "Tradición: reformada o calvinista.",
        ],
      },
      { type: "h2", text: "Juventud, estudios y «conversión súbita»" },
      {
        type: "p",
        text: "Jean Cauvin nació en Noyon, hijo de un notario al servicio del obispado. Su padre lo destinó primero a la carrera eclesiástica y lo envió a París, donde estudió en el Colegio de Montaigu. Después lo orientó hacia el derecho, que Calvino estudió en Orléans y Bourges. Allí entró en contacto con el humanismo, aprendió griego y publicó en 1532 un comentario al tratado De la clemencia de Séneca.",
      },
      {
        type: "p",
        text: "En algún momento entre 1532 y 1534 vivió lo que él mismo llamó, años después, una «conversión súbita»: Dios, escribió, sometió su corazón endurecido y lo volvió dócil. En noviembre de 1533 su amigo Nicolás Cop pronunció en París un discurso con ideas evangélicas y ambos tuvieron que huir. La persecución contra los protestantes franceses se endureció y en 1535 Calvino se instaló en Basilea.",
      },
      { type: "h2", text: "La Institución y la llegada a Ginebra" },
      {
        type: "p",
        text: "En Basilea publicó en 1536 la primera edición de la Institución de la religión cristiana, un libro breve, dedicado al rey Francisco I, para defender a los protestantes perseguidos y explicar su fe. Lo amplió durante toda su vida hasta la edición latina de 1559 y la francesa de 1560, organizada en cuatro libros: Dios Creador, Dios Redentor en Cristo, la obra del Espíritu en el creyente y la Iglesia.",
      },
      {
        type: "p",
        text: "Ese mismo año, de paso por Ginebra, el predicador Guillermo Farel lo convenció de quedarse para ayudar a reformar la ciudad. El intento chocó con las autoridades y en 1538 ambos fueron expulsados. Calvino pasó tres años en Estrasburgo como pastor de refugiados franceses, aprendiendo de Martín Bucer cómo organizar una iglesia urbana. Allí se casó en 1540 con Idelette de Bure, viuda de un anabaptista convertido; su único hijo murió poco después de nacer e Idelette falleció en 1549.",
      },
      { type: "h3", text: "El regreso y las Ordenanzas" },
      {
        type: "p",
        text: "En 1541 Ginebra le pidió que volviera. Redactó las Ordenanzas eclesiásticas, que establecían cuatro ministerios: pastores, doctores o maestros, ancianos y diáconos. Creó el Consistorio, un tribunal de pastores y ancianos que vigilaba la disciplina moral de la ciudad. Predicaba varias veces por semana, libro por libro, y escribió comentarios a casi toda la Biblia. En 1559 fundó la Academia de Ginebra, de la que salieron pastores para Francia, Escocia, los Países Bajos y Hungría.",
      },
      { type: "h2", text: "La teología de Juan Calvino en palabras sencillas" },
      {
        type: "ul",
        items: [
          "Conocer a Dios y conocernos a nosotros mismos van juntos: al ver la santidad de Dios descubrimos nuestra necesidad de gracia.",
          "La Escritura es la autoridad suprema; el Espíritu Santo da testimonio interior de que es Palabra de Dios.",
          "La salvación es obra de Dios de principio a fin. Calvino enseñó la predestinación como consuelo para el creyente, no como especulación; el debate posterior lo explica [calvinismo vs. arminianismo](/protestantismo/calvinismo-vs-arminianismo).",
          "Por la unión con Cristo recibimos a la vez la justificación y la santificación: el perdón y una vida nueva.",
          "En la Santa Cena Cristo se da realmente al creyente por obra del Espíritu, sin que el pan cambie de sustancia; puedes compararlo en [¿Qué es la Santa Cena?](/protestantismo/que-es-la-santa-cena).",
          "Toda la vida, incluido el trabajo diario, se vive para la gloria de Dios: «Porque de él, y por él, y en él, son todas las cosas. A él sea gloria por siglos. Amén» (Romanos 11:36, RV1909).",
        ],
      },
      { type: "h2", text: "El caso Servet y otros límites" },
      {
        type: "p",
        text: "Miguel Servet, médico y teólogo aragonés, negaba la doctrina de la Trinidad y el bautismo de niños. Ya había sido condenado por la Inquisición católica en Vienne, de donde escapó. En agosto de 1553 apareció en Ginebra, fue reconocido y arrestado a instancias de Calvino, que redactó las acusaciones doctrinales. El Consejo de la ciudad consultó a otras iglesias suizas, que aprobaron la condena, y el 27 de octubre de 1553 Servet fue quemado vivo en Champel. Calvino había pedido que lo decapitaran en lugar de quemarlo, pero no pidió que se le perdonara la vida y después defendió por escrito la ejecución.",
      },
      {
        type: "p",
        text: "No sirve de excusa decir que era «normal en su época», aunque es cierto que católicos y protestantes ejecutaban a herejes. Ya entonces hubo voces, como la de Sebastián Castellion, que protestaron. El propio [Casiodoro de Reina](/protestantismo/casiodoro-de-reina-biografia) salió de Ginebra incómodo con ese clima. En 1903 los reformados de Ginebra levantaron en Champel un monumento expiatorio que reconoce el error de Calvino y condena toda coacción en materia de fe. Esa es la actitud correcta: aprender de su teología sin justificar su violencia. Además, la disciplina del Consistorio llegó a ser invasiva y Calvino fue a veces duro y sarcástico con sus adversarios.",
      },
      { type: "h2", text: "Legado: de Ginebra al mundo hispano" },
      {
        type: "p",
        text: "De Ginebra salieron confesiones y catecismos que todavía usan millones de cristianos: la [Confesión Belga](/protestantismo/confesion-belga-explicada), el [Catecismo de Heidelberg](/protestantismo/catecismo-de-heidelberg-explicado) y, en Gran Bretaña, la [Confesión de Westminster](/protestantismo/confesion-de-fe-de-westminster-explicada). John Knox, que estudió con él, llevó sus ideas a Escocia. La tradición completa se explica en [la tradición reformada o calvinista](/protestantismo/tradicion-reformada-calvinista).",
      },
      {
        type: "p",
        text: "El mundo hispano también tiene su capítulo. En Ginebra hubo una congregación de refugiados españoles y allí Juan Pérez de Pineda imprimió su Nuevo Testamento en 1556. [Cipriano de Valera](/protestantismo/cipriano-de-valera-biografia) tradujo la Institución al castellano y la publicó en Londres en 1597; en 1952 se publicó en Buenos Aires un facsímil de esa edición. Siglos después, las misiones presbiterianas y reformadas fundaron iglesias en México, Guatemala, Colombia, Brasil y otros países, y hoy en América Latina crecen redes de iglesias reformadas, también entre bautistas que se identifican con la teología de la gracia. Puedes conocer esta familia en [la Iglesia presbiteriana explicada](/protestantismo/iglesia-presbiteriana-explicada).",
      },
      { type: "h2", text: "Qué podemos aprender hoy de Juan Calvino" },
      {
        type: "p",
        text: "Calvino te invita a tomar en serio la grandeza de Dios y a leer la Biblia de forma ordenada, completa y paciente. Su vida muestra que la buena teología se hace en el púlpito y al lado de los enfermos, no solo en el escritorio: soportó enfermedades crónicas, la muerte de su esposa y de su hijo y la oposición constante. Pero el caso Servet también te advierte que tener razón en doctrina no autoriza a imponerla por la fuerza. Ama la verdad, defiéndela con la Escritura y deja la conciencia ajena en manos de Dios.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "ulrico-zwinglio-biografia",
    title: "Ulrico Zwinglio: biografía del reformador de Zúrich",
    description:
      "Quién fue Ulrico Zwinglio (1484-1531): la Reforma de Zúrich, el debate con Lutero en Marburgo sobre la Santa Cena y su muerte en la batalla de Kappel.",
    keywords:
      "Ulrico Zwinglio biografía, quién fue Ulrico Zwinglio, Zuinglio reformador de Zúrich, Coloquio de Marburgo 1529, Zwinglio y la Santa Cena",
    published: "2026-11-29",
    readMinutes: 6,
    person: {
      name: "Ulrico Zwinglio",
      alternateName: ["Ulrico Zuinglio", "Huldrych Zwingli", "Ulrich Zwingli", "Huldrychus Zuinglius"],
      birthDate: "1484-01-01",
      deathDate: "1531-10-11",
      birthPlace: "Wildhaus, Toggenburg (actual cantón de San Galo, Suiza)",
      deathPlace: "Kappel am Albis, cantón de Zúrich, Suiza",
      nationality: "Suiza",
      jobTitle: "Pastor y reformador protestante de Zúrich",
      sameAs: [
        "https://es.wikipedia.org/wiki/Ulrico_Zuinglio",
        "https://en.wikipedia.org/wiki/Huldrych_Zwingli",
        "https://www.wikidata.org/wiki/Q123034",
        "https://www.britannica.com/biography/Huldrych-Zwingli",
      ],
    },
    faq: [
      {
        q: "¿En qué no se pusieron de acuerdo Lutero y Zwinglio en Marburgo?",
        a: "En la presencia de Cristo en la Santa Cena. Lutero sostenía que el cuerpo y la sangre de Cristo están verdaderamente presentes en, con y bajo el pan y el vino. Zwinglio entendía que «esto es mi cuerpo» significa «esto representa mi cuerpo» y que Cristo está presente espiritualmente ante la fe de la iglesia.",
      },
      {
        q: "¿Es lo mismo Zwinglio que Zuinglio?",
        a: "Sí. Son dos formas castellanas del nombre del reformador suizo Huldrych Zwingli. Zuinglio es la forma tradicional en muchos libros en español; Zwinglio es más cercana al original.",
      },
      {
        q: "¿Por qué murió Zwinglio en una batalla?",
        a: "Zúrich entró en guerra con los cantones católicos en 1531. Zwinglio acompañó a las tropas como capellán y fue muerto en la batalla de Kappel el 11 de octubre de 1531. Su participación muestra hasta qué punto mezcló la reforma de la iglesia con la política de la ciudad.",
      },
      {
        q: "¿Qué iglesias siguen hoy la herencia de Zwinglio?",
        a: "Las iglesias reformadas de Suiza y, en un sentido amplio, toda la tradición reformada, que recibió su legado a través de Enrique Bullinger y luego de Calvino. Muchas iglesias bautistas y evangélicas comparten además su visión memorial de la Cena.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — Huldrych Zwingli", url: "https://www.britannica.com/biography/Huldrych-Zwingli" },
      { label: "Zentralbibliothek Zürich — Reformation", url: "https://www.zb.uzh.ch/en/fokus/beitrag/reformation" },
      {
        label: "Swissinfo — The Reformation eats its young: the Anabaptist Felix Manz",
        url: "https://www.swissinfo.ch/eng/the-reformation-eats-its-young_the-anabaptist-felix-manz-meets-a-terrible-end/43485650",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Ulrico Zwinglio (1484-1531) fue el sacerdote suizo que inició la Reforma en Zúrich, casi al mismo tiempo que Lutero en Alemania pero por un camino propio. Predicó la Biblia libro por libro, convenció a la ciudad de reorganizar su culto según la Escritura y debatió con Lutero en Marburgo sobre la Santa Cena. Murió como capellán militar en la batalla de Kappel. Es uno de los padres de la tradición reformada y de muchas prácticas que hoy son comunes en las iglesias evangélicas.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 1 de enero de 1484, en Wildhaus, en el valle del Toggenburg (Suiza).",
          "Muerte: 11 de octubre de 1531, en la batalla de Kappel am Albis, cantón de Zúrich.",
          "Conocido por: la Reforma de Zúrich, los 67 artículos de 1523 y su visión de la Santa Cena como memorial.",
          "Obras principales: los 67 artículos y su exposición (1523), Comentario sobre la religión verdadera y falsa (1525) y escritos sobre la Cena del Señor.",
          "Tradición: reformada (iglesias reformadas suizas).",
        ],
      },
      { type: "h2", text: "Infancia en los Alpes y formación humanista" },
      {
        type: "p",
        text: "Zwinglio nació en una familia campesina acomodada de Wildhaus; su padre era magistrado del pueblo y un tío sacerdote se encargó de su educación. Estudió en Viena y en Basilea, donde obtuvo la maestría en 1506. Ese mismo año fue nombrado sacerdote de Glaris. Allí leyó a los clásicos y a los padres de la Iglesia, aprendió griego y se volvió admirador de Erasmo de Róterdam.",
      },
      {
        type: "p",
        text: "Como capellán acompañó a los mercenarios suizos en las guerras de Italia y vio de cerca la batalla de Marignano en 1515. La experiencia lo convirtió en enemigo del negocio de los mercenarios, que llenaba de dinero a unos pocos y de viudas a los valles suizos. En 1516 pasó al santuario de Einsiedeln, adonde llegaban miles de peregrinos. El estudio del Nuevo Testamento griego de Erasmo, publicado ese año, lo fue llevando a criticar las peregrinaciones y las indulgencias.",
      },
      { type: "h2", text: "La Reforma de Zúrich, paso a paso" },
      {
        type: "p",
        text: "El 1 de enero de 1519 comenzó su ministerio como predicador del pueblo en la catedral de Zúrich, el Grossmünster. En lugar de seguir las lecturas fijadas, anunció que predicaría el Evangelio de Mateo de principio a fin. Ese mismo año la peste devastó la ciudad y Zwinglio estuvo a punto de morir; de esa crisis salió con una confianza más profunda en la providencia de Dios.",
      },
      {
        type: "ul",
        items: [
          "1522: varios amigos comen salchichas en Cuaresma en casa del impresor Froschauer. Zwinglio defiende en un sermón la libertad cristiana sobre los ayunos impuestos.",
          "29 de enero de 1523: primera disputa de Zúrich. Zwinglio presenta 67 artículos y el concejo decide que se predique según la Escritura.",
          "1524: se retiran las imágenes de las iglesias y Zwinglio hace público su matrimonio con Anna Reinhart.",
          "1525: en Semana Santa la misa es reemplazada por una celebración sencilla de la Cena del Señor; se funda la «Profecía», una escuela diaria de estudio bíblico para pastores.",
          "1529: Coloquio de Marburgo con Lutero.",
          "1531: segunda guerra de Kappel y muerte de Zwinglio.",
        ],
      },
      {
        type: "p",
        text: "De la Profecía salió la Biblia de Zúrich, traducida al alemán suizo por Zwinglio y sus colaboradores e impresa por Froschauer; la edición completa en un solo volumen apareció en 1530 y la gran edición ilustrada en 1531, antes de que Lutero terminara su Antiguo Testamento.",
      },
      { type: "h2", text: "Marburgo 1529 y la Santa Cena" },
      {
        type: "p",
        text: "El landgrave Felipe de Hesse quería una alianza política entre los protestantes alemanes y suizos, y para lograrla reunió en su castillo de Marburgo, del 1 al 4 de octubre de 1529, a Lutero, Melanchthon, Zwinglio, Ecolampadio y Bucer. Redactaron quince artículos y coincidieron en catorce: la Trinidad, la persona de Cristo, la justificación por la fe, la autoridad de la Escritura y otros puntos esenciales.",
      },
      {
        type: "p",
        text: "El desacuerdo llegó con la Cena. Lutero insistía en el sentido literal de «esto es mi cuerpo» y se cuenta que escribió esas palabras con tiza sobre la mesa. Zwinglio respondía que «es» significa «representa», como cuando Jesús dice «yo soy la puerta», y apoyaba su lectura en Juan 6:63, donde la carne «nada aprovecha». Para él, la Cena es un memorial y una confesión pública de la fe: «Porque todas las veces que comiereis este pan, y bebiereis esta copa, la muerte del Señor anunciáis hasta que venga» (1 Corintios 11:26, RV1909). Se separaron sin unidad de comunión, aunque prometieron tratarse con caridad. Las posturas luterana, reformada y memorial se comparan en [¿Qué es la Santa Cena?](/protestantismo/que-es-la-santa-cena).",
      },
      { type: "h2", text: "La teología de Ulrico Zwinglio en palabras sencillas" },
      {
        type: "ul",
        items: [
          "Solo la Escritura decide en la iglesia; lo que no tiene base bíblica puede y debe dejarse.",
          "La salvación es obra soberana de Dios; Zwinglio subrayó la providencia y la elección mucho antes que Calvino.",
          "El culto debe ser sencillo y centrado en la Palabra: menos ceremonias, más predicación.",
          "Los sacramentos son señales de la fe y del compromiso de la comunidad, no canales automáticos de gracia.",
          "La iglesia y la ciudad cristiana deben transformarse juntas, también en lo social: Zwinglio impulsó la asistencia a los pobres con los bienes de los monasterios.",
        ],
      },
      {
        type: "p",
        text: "Uno de sus versículos favoritos era la invitación de Jesús: «Venid a mí todos los que estáis trabajados y cargados, que yo os haré descansar» (Mateo 11:28, RV1909). En latín apareció en las portadas de sus obras.",
      },
      { type: "h2", text: "Controversias y límites de Ulrico Zwinglio" },
      {
        type: "p",
        text: "La sombra más oscura de Zwinglio es la persecución de los anabaptistas. Algunos de sus discípulos, como Conrado Grebel y Félix Manz, querían una iglesia de creyentes bautizados por confesión de fe y separada del poder civil. En enero de 1525 comenzaron a bautizar adultos. Zúrich respondió con multas, cárceles y, finalmente, con la pena de muerte: el 5 de enero de 1527 Félix Manz fue ahogado en el río Limmat con la aprobación de Zwinglio. Los bautistas y menonitas de hoy recuerdan esa historia, que se explica en [la tradición anabaptista y menonita](/protestantismo/tradicion-anabaptista-menonita).",
      },
      {
        type: "p",
        text: "También es discutible su unión estrecha con el poder político. Zwinglio apoyó un bloqueo contra los cantones católicos y la guerra de 1531, en la que murió con unos cuarenta y siete años. Lutero vio en su muerte un juicio; muchos otros, un recordatorio de que el evangelio no se defiende con la espada.",
      },
      { type: "h2", text: "Legado y relación con el mundo hispano" },
      {
        type: "p",
        text: "Su sucesor, Enrique Bullinger, consolidó la Reforma de Zúrich, acordó con Calvino en 1549 una postura común sobre la Cena y redactó la Segunda Confesión Helvética de 1566, adoptada por iglesias reformadas de varios países. Así, la herencia de Zwinglio pasó a [la tradición reformada](/protestantismo/tradicion-reformada-calvinista) y, a través de [Juan Calvino](/protestantismo/juan-calvino-biografia), a las iglesias presbiterianas de América Latina.",
      },
      {
        type: "p",
        text: "Quizá su influencia más visible en las iglesias de habla hispana es práctica: la predicación expositiva libro por libro, el culto sencillo sin imágenes y la comprensión de la Cena como memorial que comparten muchas congregaciones bautistas, pentecostales e independientes. Si te interesa ver cómo se diferencian estas familias, lee [las principales denominaciones protestantes](/protestantismo/principales-denominaciones-protestantes) y la guía sobre [líderes de la Reforma además de Lutero](/protestantismo/lideres-de-la-reforma-ademas-de-lutero).",
      },
      { type: "h2", text: "Qué podemos aprender hoy de Ulrico Zwinglio" },
      {
        type: "p",
        text: "Zwinglio te enseña el valor de predicar y leer la Biblia de forma continua, capítulo tras capítulo, dejando que el texto marque la agenda. Su debate con Lutero muestra que creyentes sinceros pueden coincidir en lo esencial y discrepar en temas importantes, y que conviene hacerlo con honestidad y caridad. Y su trato a los anabaptistas te recuerda que nunca debemos usar el poder para callar la conciencia de otros. Empieza por un libro, como el Evangelio de Mateo, y léelo entero: así comenzó la Reforma en Zúrich.",
      },
    ],
  },
];
