import type { ProtestantArticle } from "../articleTypes";

/**
 * Herencia protestante hispana: reformistas españoles del siglo XVI, pioneros
 * bíblicos en América Latina, la tradición Reina-Valera y la himnodia en español.
 * Published 2026-11-29.
 */
export const reformaHispanaArticles: ProtestantArticle[] = [
  {
    pillar: "protestantismo",
    slug: "reformistas-de-sevilla-y-valladolid",
    title: "Reformistas de Sevilla y Valladolid: los protestantes de 1559",
    description:
      "Quiénes fueron los protestantes españoles de Sevilla y Valladolid, qué pasó en San Isidoro del Campo y en los autos de fe de 1559 a 1562, y qué nos dejaron.",
    keywords:
      "protestantes de Sevilla siglo XVI, San Isidoro del Campo monjes protestantes, autos de fe de Valladolid 1559, Reforma protestante en España, luteranos españoles Inquisición",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Hubo de verdad protestantes en la España del siglo XVI?",
        a: "Sí. En las décadas de 1540 y 1550 existieron en Sevilla y Valladolid grupos que leían la Biblia y libros de los reformadores, enseñaban la justificación por la fe y rechazaban prácticas como el purgatorio o las indulgencias. Fueron descubiertos por la Inquisición entre 1557 y 1558.",
      },
      {
        q: "¿Qué era San Isidoro del Campo?",
        a: "Un monasterio de monjes jerónimos situado en Santiponce, junto a Sevilla. Varios de sus monjes abrazaron las ideas reformadas, y hasta una docena huyó hacia Ginebra y Londres alrededor de 1557. Entre ellos estaban Casiodoro de Reina y Cipriano de Valera.",
      },
      {
        q: "¿Cuántas personas murieron en los autos de fe de 1559 a 1562?",
        a: "Las cifras exactas varían según los estudios. En los grandes autos de Valladolid y Sevilla decenas de personas fueron condenadas a muerte, a otras penas o quemadas en efigie si habían huido o ya habían fallecido. Es más prudente hablar de decenas de ejecutados que dar un número cerrado.",
      },
      {
        q: "¿Qué dice hoy la Iglesia católica sobre aquella represión?",
        a: "En el documento «Memoria y reconciliación» (2000), la Comisión Teológica Internacional reconoció como una culpa del pasado el uso de métodos de intolerancia y violencia al servicio de la verdad. Los evangélicos pueden recordar a sus mártires sin rencor, valorando ese reconocimiento.",
      },
    ],
    sources: [
      {
        label: "Universidad Pablo de Olavide — Exposición «La Reforma en Sevilla»",
        url: "https://www.upo.es/lareformaensevilla/la-reforma-en-sevilla-2/",
      },
      {
        label: "Real Academia de la Historia — Auto de fe de Valladolid, 8 de octubre de 1559",
        url: "https://historia-hispanica.rah.es/hechos/1377695-1559-8-x",
      },
      {
        label: "Comisión Teológica Internacional — Memoria y reconciliación: la Iglesia y las culpas del pasado (2000)",
        url: "https://www.vatican.va/roman_curia/congregations/cfaith/cti_documents/rc_con_cfaith_doc_20000307_memory-reconc-itc_sp.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "A mediados del siglo XVI, en dos de las ciudades más importantes de España, hombres y mujeres se reunían en casas particulares y en un monasterio para leer la Biblia y hablar de la salvación por la fe en Cristo. En Sevilla, el centro fue el monasterio jerónimo de San Isidoro del Campo y un grupo de predicadores de la catedral; en Valladolid, un círculo de nobles, clérigos y familias acomodadas. Entre 1557 y 1558 la Inquisición los descubrió, y entre 1559 y 1562 los grandes autos de fe pusieron fin a ambos movimientos. Los que lograron huir nos dejaron, entre otras cosas, la Biblia Reina-Valera. Este artículo cuenta quiénes fueron. Para el panorama general del protestantismo español hasta hoy, consulta [protestantes en España](/protestantismo/protestantes-en-espana).",
      },
      { type: "h2", text: "Un ambiente que preparó el terreno" },
      {
        type: "p",
        text: "Las ideas reformadas no cayeron en terreno vacío. La España de comienzos del siglo XVI había conocido el humanismo cristiano de Erasmo, la Biblia Políglota de Alcalá y una fuerte sed de piedad interior. Muchos de los futuros protagonistas estudiaron en la Universidad de Alcalá, donde aprendieron a leer las Escrituras en sus lenguas originales. Al mismo tiempo circulaban, de manera clandestina, libros de Lutero, Melanchthon y Calvino traídos desde Flandes, Alemania y Ginebra.",
      },
      {
        type: "p",
        text: "En ese clima, algunos lectores dieron un paso más que los erasmistas: llegaron a la convicción de que el pecador es justificado solo por la fe en Cristo, no por sus méritos. Es la misma doctrina que Pablo resume así: «Así que, concluímos ser el hombre justificado por fe sin las obras de la ley» (Romanos 3:28, RV1909). Si quieres repasar el contexto europeo, el artículo sobre la [historia de la Reforma protestante](/protestantismo/historia-de-la-reforma-protestante) lo explica paso a paso.",
      },
      { type: "h2", text: "El círculo de Sevilla" },
      {
        type: "p",
        text: "Según la investigación reunida por la Universidad Pablo de Olavide, las primeras señales de inquietud reformista en Sevilla aparecen con Rodrigo de Valer, un laico que, tras una conversión profunda, predicaba por las calles la necesidad de volver al evangelio. Fue procesado en la década de 1540, pero su influencia ya había alcanzado a clérigos cultos.",
      },
      { type: "h3", text: "Los predicadores de la catedral" },
      {
        type: "p",
        text: "Tres amigos formados en Alcalá dieron forma al movimiento: Juan Gil, conocido como el doctor Egidio, canónigo magistral de la catedral; Francisco de Vargas, y Constantino de la Fuente, el predicador más famoso de la ciudad. Juan Gil fue acusado en 1548 y terminó retractándose; murió pocos años después. Constantino, autor de catecismos muy leídos, fue arrestado en agosto de 1558 y murió en prisión. Te contamos su vida en [Constantino Ponce de la Fuente](/protestantismo/constantino-ponce-de-la-fuente).",
      },
      { type: "h3", text: "San Isidoro del Campo" },
      {
        type: "p",
        text: "El monasterio jerónimo de San Isidoro del Campo, en Santiponce, a pocos kilómetros de Sevilla, se convirtió en un foco de lectura bíblica. Los monjes sustituyeron buena parte de las devociones tradicionales por la lectura y la exposición de la Escritura. Ante el peligro creciente, hasta doce monjes huyeron hacia Ginebra o Londres. Entre ellos estaban [Casiodoro de Reina](/protestantismo/casiodoro-de-reina-biografia), [Cipriano de Valera](/protestantismo/cipriano-de-valera-biografia) y Antonio del Corro, que más tarde enseñaría en Oxford.",
      },
      { type: "h3", text: "Julián Hernández y los libros prohibidos" },
      {
        type: "p",
        text: "El movimiento dependía de los libros, y los libros llegaban de contrabando. Julián Hernández, un hombre de baja estatura al que llamaban Julianillo, transportaba ejemplares impresos en Ginebra, entre ellos el Nuevo Testamento de Juan Pérez de Pineda, escondidos en toneles. En octubre de 1557 fue detenido. Su arresto destapó la red y desencadenó una ola de procesos. Murió en la hoguera en el auto de fe del 22 de diciembre de 1560.",
      },
      { type: "h2", text: "El círculo de Valladolid" },
      {
        type: "p",
        text: "Valladolid era entonces sede de la corte. Allí el grupo se formó en torno a Carlos de Seso, un noble de origen italiano que difundía la doctrina de la justificación por la fe, y al doctor Agustín de Cazalla, canónigo y antiguo predicador del emperador Carlos V. La familia Cazalla, encabezada por su madre, Leonor de Vivero, ofrecía su casa para las reuniones. Participaban también fray Domingo de Rojas, dominico, el abogado Antonio Herrezuelo y varias mujeres de familias nobles.",
      },
      {
        type: "p",
        text: "A diferencia de Sevilla, el grupo vallisoletano tenía conexiones con la nobleza y con el entorno de la corte. Eso explica la dureza con la que reaccionaron el inquisidor general Fernando de Valdés y el propio Felipe II, que veían en estos círculos una amenaza para la unidad religiosa del reino en plena guerra religiosa europea.",
      },
      { type: "h2", text: "Los autos de fe de 1559 a 1562" },
      {
        type: "p",
        text: "Un auto de fe era una ceremonia pública en la que se leían las sentencias de la Inquisición. Los condenados a muerte eran entregados a la justicia civil para su ejecución. Los principales fueron estos:",
      },
      {
        type: "ul",
        items: [
          "Valladolid, 21 de mayo de 1559: Agustín de Cazalla y otros miembros del grupo fueron ejecutados. Antonio Herrezuelo murió quemado vivo, sin retractarse. Los restos de Leonor de Vivero fueron exhumados y quemados.",
          "Valladolid, 8 de octubre de 1559: en presencia de Felipe II, murieron Carlos de Seso y fray Domingo de Rojas, entre otros.",
          "Sevilla, 24 de septiembre de 1559: primer gran auto sevillano, con condenados como Juan Ponce de León y María de Bohórquez.",
          "Sevilla, 22 de diciembre de 1560: ejecución de Julián Hernández y quema en efigie de los huidos y de los restos de Juan Gil y Constantino.",
          "Sevilla, 1562: nuevos autos en los que fue condenado García Arias, el maestro Blanco, monje de San Isidoro, y en los que se quemó en efigie a Casiodoro de Reina.",
        ],
      },
      {
        type: "p",
        text: "Hacia 1563 la represión había borrado los dos círculos. Muchos otros acusados fueron condenados a cárcel, a llevar el sambenito o a perder sus bienes. Las cifras exactas de víctimas varían según los estudios, por eso conviene hablar de decenas de ejecutados y no de un número cerrado.",
      },
      { type: "h2", text: "Una mirada justa a aquella historia" },
      {
        type: "p",
        text: "Recordar a estos creyentes no significa alimentar resentimiento contra los católicos de hoy. La propia Iglesia católica, en el documento «Memoria y reconciliación» de la Comisión Teológica Internacional (2000), reconoció como una culpa del pasado haber aceptado métodos de intolerancia y violencia al servicio de la verdad. Ese reconocimiento abre la puerta a hablar con serenidad de lo ocurrido. La guía [protestantes y católicos: diferencias clave](/protestantismo/diferencias-entre-protestantes-y-catolicos) ayuda a conversar con respeto sobre lo que todavía nos separa.",
      },
      {
        type: "p",
        text: "Tampoco conviene idealizarlos. No todos tenían la misma teología: algunos estaban más cerca de Lutero, otros de Calvino y otros del espiritualismo de [Juan de Valdés](/protestantismo/juan-de-valdes-reformador). Varios se retractaron ante la tortura o la amenaza de muerte, y no nos corresponde juzgarlos. Lo que los unía era el deseo de que la Escritura y la gracia de Cristo estuvieran en el centro de la fe.",
      },
      { type: "h2", text: "Lo que esta historia nos deja hoy" },
      {
        type: "p",
        text: "Para los evangélicos de habla hispana, Sevilla y Valladolid son una herencia propia. Demuestran que la fe protestante no es algo importado del mundo anglosajón en el siglo XX: tuvo raíces en suelo español desde el mismo siglo de la Reforma. Además, los exiliados que escaparon nos dejaron la primera Biblia completa en castellano traducida de las lenguas originales, como se explica en [la historia de la Biblia Reina-Valera](/biblia/historia-de-la-biblia-reina-valera).",
      },
      {
        type: "ul",
        items: [
          "Valorar la Biblia en nuestro idioma: muchos arriesgaron la vida para que pudiéramos leerla.",
          "Orar por los cristianos que hoy sufren persecución, recordando que «la palabra de Dios no está presa» (2 Timoteo 2:9, RV1909).",
          "Aprender a sostener convicciones firmes con mansedumbre, sin devolver mal por mal.",
          "Contar esta historia a los jóvenes de la iglesia, para que conozcan sus raíces.",
        ],
      },
      {
        type: "p",
        text: "La memoria de estos hermanos invita a leer la Escritura con la misma seriedad con que ellos la leyeron. Puedes empezar hoy en la [Biblia RV1909](/biblia) del sitio.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "casiodoro-de-reina-biografia",
    title: "Casiodoro de Reina: biografía del traductor de la Biblia del Oso",
    description:
      "Vida de Casiodoro de Reina: monje en Sevilla, exiliado en Ginebra, Londres y Fráncfort, y traductor de la primera Biblia completa en castellano (1569).",
    keywords:
      "Casiodoro de Reina biografía, quién fue Casiodoro de Reina, traductor de la Biblia del Oso, Casiodoro de Reina vida y obra, Biblia de 1569 Basilea",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Dónde nació Casiodoro de Reina?",
        a: "No se sabe con certeza. La mayoría de los estudios lo sitúan en la zona de Montemolín, en la actual provincia de Badajoz, que entonces pertenecía al reino de Sevilla. Su nacimiento suele fecharse hacia 1520.",
      },
      {
        q: "¿Por qué se llama «Biblia del Oso»?",
        a: "Porque la portada lleva una marca de impresor con un oso que intenta alcanzar un panal de miel colgado de un árbol. No tiene un significado doctrinal; es un emblema tipográfico.",
      },
      {
        q: "¿Casiodoro de Reina era calvinista o luterano?",
        a: "Pasó por ambos ambientes. Se formó en contacto con la Reforma de Ginebra y sirvió en iglesias reformadas, pero sus últimos años los pasó como pastor y miembro de la iglesia luterana, primero en Amberes y después en Fráncfort, donde murió en 1594.",
      },
      {
        q: "¿La Biblia del Oso incluía los libros deuterocanónicos?",
        a: "Sí. Reina los tradujo y los dejó intercalados en el Antiguo Testamento, como en las Biblias latinas de su tiempo. Fue Cipriano de Valera quien, en 1602, los agrupó aparte, entre los dos Testamentos.",
      },
    ],
    sources: [
      {
        label: "Universidad Pablo de Olavide — Casiodoro de Reina (1520-1594)",
        url: "https://www.upo.es/lareformaensevilla/casiodoro-de-reina-1520-1594",
      },
      {
        label: "Real Academia de la Historia — Diccionario Biográfico: Casiodoro de Reina",
        url: "https://historia-hispanica.rah.es/biografias/38727-casiodoro-de-reina",
      },
      {
        label: "Bridwell Library (SMU) — First Edition of the Bible in Spanish",
        url: "https://bridwell.omeka.net/exhibits/show/prothrobible/reformation/spanish",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Casiodoro de Reina (hacia 1520-1594) fue el monje sevillano que, perseguido por la Inquisición y errante por media Europa, tradujo la primera Biblia completa al castellano a partir del hebreo y el griego. La publicó en Basilea en 1569, con un oso en la portada, y de ella procede toda la tradición Reina-Valera que millones de evangélicos leen cada domingo. Esta biografía repasa su vida, su obra, su teología y por qué su nombre debería ser familiar en cualquier iglesia de habla hispana.",
      },
      { type: "h2", text: "De Extremadura a San Isidoro del Campo" },
      {
        type: "p",
        text: "Los datos de su juventud son escasos. El Diccionario Biográfico de la Real Academia de la Historia lo sitúa con mucha probabilidad en el entorno de Montemolín, en la actual provincia de Badajoz, entonces parte del reino de Sevilla. Debió de estudiar en Sevilla y entró en el monasterio jerónimo de San Isidoro del Campo, en Santiponce, que en la década de 1550 se convirtió en un centro de lectura bíblica y de ideas reformadas.",
      },
      {
        type: "p",
        text: "Allí Reina leyó a los reformadores y llegó a la convicción de que la salvación es un regalo de Dios recibido por la fe. El ambiente del monasterio y de la ciudad se describe en el artículo sobre los [reformistas de Sevilla y Valladolid](/protestantismo/reformistas-de-sevilla-y-valladolid). Cuando la Inquisición comenzó a cercar a los grupos sevillanos, entre el verano y el otoño de 1557, Reina huyó con otros compañeros.",
      },
      { type: "h2", text: "Un exilio de casi cuarenta años" },
      {
        type: "p",
        text: "Su primer destino fue Ginebra, la ciudad de Calvino. No se sintió cómodo: le dolía la rigidez con que se trataba a los disidentes, en especial tras la ejecución de Miguel Servet en 1553, y pronto siguió camino. La vida de Reina fue una sucesión de ciudades, siempre buscando un lugar seguro para pastorear y traducir.",
      },
      {
        type: "ul",
        items: [
          "Londres (1558-1563): tras la llegada al trono de Isabel I, organizó una congregación de refugiados españoles y redactó en enero de 1560 una Confesión de fe para presentarla ante las autoridades inglesas.",
          "Amberes, Fráncfort y Estrasburgo (1563-1567): huyó de Inglaterra tras graves acusaciones de sus enemigos, que él siempre negó, y vivió con apuros económicos mientras avanzaba en la traducción.",
          "Basilea (1567-1570): consiguió imprimir su Biblia completa en 1569.",
          "Amberes (1579-1585): fue pastor de la congregación luterana de habla francesa hasta la caída de la ciudad en manos españolas.",
          "Fráncfort (1585-1594): se estableció definitivamente, sirvió en la iglesia luterana y murió el 15 de marzo de 1594.",
        ],
      },
      {
        type: "p",
        text: "Mientras tanto, en Sevilla, la Inquisición lo condenó en ausencia y quemó su efigie en un auto de fe de 1562. Durante el resto de su vida tuvo que cuidarse de agentes que lo buscaban.",
      },
      { type: "h2", text: "La Biblia del Oso (1569)" },
      {
        type: "p",
        text: "Reina trabajó en su traducción durante más de diez años. Para el Antiguo Testamento partió del texto hebreo, ayudándose de la versión latina de Santes Pagnino y de la Biblia de Ferrara, una traducción judía al castellano publicada en 1553. Para el Nuevo Testamento usó el griego y aprovechó los trabajos de [Francisco de Enzinas](/protestantismo/francisco-de-enzinas-nuevo-testamento) y de Juan Pérez de Pineda.",
      },
      {
        type: "p",
        text: "La obra salió de las prensas de Basilea en 1569 con el título «La Biblia, que es, los sacros libros del Viejo y Nuevo Testamento». En la portada aparece el emblema que le dio su apodo: un oso que busca la miel de un panal. Reina incluyó los libros deuterocanónicos intercalados en el Antiguo Testamento y añadió una extensa «Amonestación al lector», en la que explicaba sus criterios: fidelidad al original, claridad para el pueblo y uso del nombre divino como Jehová. La historia completa de las ediciones posteriores está en [la historia de la Biblia Reina-Valera](/biblia/historia-de-la-biblia-reina-valera).",
      },
      { type: "h2", text: "Otras obras y su teología" },
      {
        type: "p",
        text: "Además de la Biblia, Reina dejó la Confesión de fe de los españoles de Londres, publicada después en latín; comentarios al Evangelio de Juan y a parte de Mateo (1573), y escritos para sus congregaciones. Su teología era claramente protestante: autoridad suprema de la Escritura, justificación por la fe, Cristo como único mediador y una Santa Cena entendida como comunión real con Cristo, sin la doctrina de la transustanciación.",
      },
      { type: "h3", text: "Un reformador con alma conciliadora" },
      {
        type: "p",
        text: "Lo que distingue a Reina es su deseo de unidad. Vivió en tiempos de amargas disputas entre luteranos y reformados sobre la Santa Cena, y procuró siempre fórmulas que permitieran la comunión entre ambos. Por eso pudo servir en iglesias de las dos familias. Quien quiera entender esas diferencias puede leer sobre la [Iglesia luterana](/protestantismo/iglesia-luterana-explicada) y la [tradición reformada](/protestantismo/tradicion-reformada-calvinista).",
      },
      {
        type: "p",
        text: "También defendió la tolerancia hacia quienes erraban en materias secundarias. En una época de hogueras en casi todos los bandos, esa postura le costó sospechas, pero hoy se lee como una señal de madurez cristiana.",
      },
      { type: "h2", text: "Cómo leer hoy la Biblia del Oso" },
      {
        type: "p",
        text: "Quien abra una página de la edición de 1569 notará enseguida la distancia de más de cuatro siglos. La ortografía era otra: la u y la v se usaban casi indistintamente, abundaban las abreviaturas y nombres como Jesús o Jehová aparecían con grafías antiguas. Muchas palabras han cambiado de sentido. Por eso las iglesias leen revisiones posteriores, y no el texto original, en el culto y en el estudio personal.",
      },
      {
        type: "p",
        text: "Aun así, vale la pena asomarse a la obra original. Varias bibliotecas, como la Bridwell Library de la Universidad Metodista del Sur o el Museo de la Biblia en Washington, conservan ejemplares y muestran imágenes de sus páginas, y existen copias digitalizadas y ediciones facsímiles accesibles para el público. Compararla con una revisión moderna ayuda a apreciar cuánto le debemos a Reina y cuánto trabajo han hecho los revisores posteriores para que su traducción siga siendo comprensible. Es un buen ejercicio para un grupo de jóvenes o una clase de historia de la iglesia.",
      },
      { type: "h2", text: "Su legado" },
      {
        type: "p",
        text: "Treinta y tres años después de la primera edición, su antiguo compañero de monasterio, Cipriano de Valera, revisó la traducción y la publicó en Ámsterdam (1602). Desde entonces ambos nombres van juntos. Las revisiones de los siglos XIX y XX conservaron la base de Reina: su vocabulario, su ritmo y muchas de sus frases. Cuando un creyente memoriza un versículo en la versión Reina-Valera, está usando, en buena medida, palabras que Reina eligió en el exilio.",
      },
      {
        type: "p",
        text: "Reina también es un testigo de que la Palabra no se detiene ante los obstáculos. Él mismo vivió lo que dice el profeta: «Sécase la hierba, cáese la flor: mas la palabra del Dios nuestro permanece para siempre» (Isaías 40:8, RV1909). Los inquisidores quemaron su imagen; su traducción sigue viva.",
      },
      { type: "h2", text: "Por qué importa hoy a los evangélicos hispanos" },
      {
        type: "ul",
        items: [
          "Nos recuerda que la Biblia en español es fruto del sacrificio de creyentes de habla hispana, no solo de misioneros extranjeros.",
          "Muestra el valor de traducir con rigor, desde las lenguas originales, y con el pueblo sencillo en mente.",
          "Enseña a combinar convicciones firmes con un espíritu de unidad entre hermanos de distintas tradiciones.",
          "Invita a leer la Escritura con gratitud: puedes hacerlo hoy en la [Biblia RV1909](/biblia), heredera directa de su trabajo.",
        ],
      },
      {
        type: "p",
        text: "Si estás conociendo la herencia protestante española, sigue con la biografía de [Cipriano de Valera](/protestantismo/cipriano-de-valera-biografia), el hombre que completó la obra de Reina.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "cipriano-de-valera-biografia",
    title: "Cipriano de Valera: biografía del revisor de la Biblia de 1602",
    description:
      "Quién fue Cipriano de Valera: monje de San Isidoro, exiliado en Ginebra e Inglaterra, traductor de Calvino y revisor de la Biblia de Reina (Ámsterdam, 1602).",
    keywords:
      "Cipriano de Valera biografía, quién fue Cipriano de Valera, Biblia de Valera 1602, Cipriano de Valera obras, revisión de la Biblia del Oso",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cipriano de Valera tradujo la Biblia?",
        a: "No la tradujo desde cero: revisó la traducción de Casiodoro de Reina de 1569, comparándola con los textos hebreo y griego y con otras versiones. Su revisión se publicó en Ámsterdam en 1602 como «segunda edición».",
      },
      {
        q: "¿Qué cambió Valera respecto a la Biblia del Oso?",
        a: "Corrigió y actualizó el texto en muchos lugares, revisó notas y, sobre todo, sacó los libros deuterocanónicos del Antiguo Testamento y los agrupó en una sección aparte entre los dos Testamentos.",
      },
      {
        q: "¿Cuándo murió Cipriano de Valera?",
        a: "Se desconoce la fecha. Seguía vivo después de 1602, cuando tenía unos setenta años, y probablemente murió en Inglaterra a comienzos del siglo XVII.",
      },
    ],
    sources: [
      {
        label: "Universidad Pablo de Olavide — Cipriano de Valera (¿1532?-16??)",
        url: "https://www.upo.es/lareformaensevilla/cipriano-de-valera-1532-16/",
      },
      {
        label: "Real Academia de la Historia — Diccionario Biográfico: Cipriano de Valera",
        url: "https://historia-hispanica.rah.es/biografias/43797-cipriano-de-valera",
      },
      { label: "Wikipedia — Reina Valera (historia de las revisiones)", url: "https://en.wikipedia.org/wiki/Reina_Valera" },
    ],
    blocks: [
      {
        type: "p",
        text: "Cipriano de Valera (hacia 1531/1532 – después de 1602) fue un monje jerónimo de Sevilla que huyó de la Inquisición, vivió la mayor parte de su vida en Inglaterra y dedicó unos veinte años a revisar la Biblia de Casiodoro de Reina. Su edición, impresa en Ámsterdam en 1602, unió para siempre su nombre al de Reina: por eso hablamos de la Biblia Reina-Valera. También tradujo al castellano la Institución de la religión cristiana de Calvino. Esta biografía recorre su vida, sus escritos y su significado para las iglesias hispanas.",
      },
      { type: "h2", text: "Orígenes y años en Sevilla" },
      {
        type: "p",
        text: "Según el Diccionario Biográfico de la Real Academia de la Historia, nació en Valera la Vieja, en el término de Fregenal de la Sierra (actual provincia de Badajoz), en una familia hidalga de pocos recursos. Su apellido procede probablemente de su lugar de origen, porque los monjes jerónimos solían adoptar el nombre de su pueblo. Estudió humanidades y filosofía en Sevilla durante seis años y después ingresó en el monasterio de San Isidoro del Campo.",
      },
      {
        type: "p",
        text: "En San Isidoro conoció a Casiodoro de Reina y a Antonio del Corro y participó en el giro del monasterio hacia la lectura bíblica y la doctrina reformada. El contexto de ese movimiento se explica en [reformistas de Sevilla y Valladolid](/protestantismo/reformistas-de-sevilla-y-valladolid). En 1557, ante la amenaza inquisitorial, huyó con otros monjes. Más tarde la Inquisición lo condenó en ausencia y quemó su efigie.",
      },
      { type: "h2", text: "Ginebra e Inglaterra" },
      {
        type: "p",
        text: "Su primera parada fue Ginebra, donde en 1558 juró como habitante de la ciudad y conoció de cerca la Reforma de Calvino, que marcaría su teología para siempre. Tras la muerte de María Tudor y la llegada de Isabel I, pasó a Inglaterra, que sería su hogar el resto de su vida.",
      },
      {
        type: "ul",
        items: [
          "Cambridge: obtuvo grados académicos y fue miembro del Magdalene College.",
          "Oxford: tras casarse dejó Cambridge, pues los fellows debían ser célibes, y en 1566 obtuvo el grado de maestro en Oxford.",
          "Londres: vivió allí muchos años, enseñando y escribiendo para los españoles de dentro y fuera de la península.",
        ],
      },
      { type: "h2", text: "Sus escritos" },
      {
        type: "p",
        text: "Valera escribió con un propósito claro: hacer llegar a los hispanohablantes la fe reformada en su propio idioma. Sus obras principales fueron:",
      },
      {
        type: "ul",
        items: [
          "Dos tratados (Londres, 1588): uno sobre el papado y otro sobre la misa, de tono polémico, propio de la época.",
          "Un tratado para animar en la fe a los cristianos cautivos en Berbería, en el norte de África.",
          "El Nuevo Testamento revisado (1596), anticipo de su trabajo sobre toda la Biblia.",
          "La Institución de la religión cristiana de Juan Calvino (Londres, 1597), primera traducción completa al castellano.",
          "La Biblia revisada (Ámsterdam, 1602), su obra mayor.",
        ],
      },
      {
        type: "p",
        text: "Sus tratados contra Roma son duros, como casi toda la literatura religiosa del siglo XVI, en ambos bandos. Al leerlos hoy conviene recordar el contexto de guerra y persecución en que se escribieron. Para conocer la doctrina católica actual con exactitud, es mejor consultar fuentes como el Catecismo, y para un diálogo respetuoso sirve la guía [protestantes y católicos: diferencias clave](/protestantismo/diferencias-entre-protestantes-y-catolicos).",
      },
      { type: "h2", text: "La Biblia de 1602" },
      {
        type: "p",
        text: "La aportación por la que todos lo recuerdan es su revisión de la Biblia del Oso. Valera trabajó en ella unos veinte años y la publicó en Ámsterdam, en la imprenta de Lorenzo Jacobi, en 1602. La portada la presentaba como segunda edición, revisada y cotejada con los textos hebreo y griego y con diversas traducciones. Es decir, no pretendía hacer una Biblia nueva, sino mejorar la de Reina, a quien reconocía como traductor.",
      },
      { type: "h3", text: "Los cambios principales" },
      {
        type: "p",
        text: "Valera corrigió pasajes, actualizó palabras y revisó notas marginales. Su decisión más visible fue reunir los libros deuterocanónicos, que Reina había dejado intercalados, en una sección aparte entre los dos Testamentos, siguiendo la práctica de muchas Biblias protestantes de su tiempo. Con el paso de los siglos, las ediciones evangélicas terminaron por omitirlos. Las razones del canon protestante se explican en [los 66 libros de la Biblia](/biblia/66-libros-de-la-biblia).",
      },
      {
        type: "p",
        text: "En la exhortación que abre su Biblia, Valera insistía en que la Escritura debe estar en manos de todos, no solo de los doctos. Era el eco de una convicción bíblica: «Toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia» (2 Timoteo 3:16, RV1909).",
      },
      { type: "h2", text: "Reina y Valera: dos temperamentos, una sola obra" },
      {
        type: "p",
        text: "Es fácil confundir a los dos hombres, pero sus perfiles eran distintos. Reina fue un traductor creativo, inquieto, siempre en movimiento y deseoso de acercar a luteranos y reformados. Valera fue un revisor metódico, asentado durante décadas en Inglaterra y fiel a la teología de Ginebra. Reina abrió el camino; Valera lo consolidó. Sin el primero no habría texto; sin el segundo, quizás la traducción no habría sobrevivido como base de las Biblias protestantes en castellano.",
      },
      {
        type: "p",
        text: "Valera nunca ocultó la autoría de Reina. Lejos de borrar su nombre, presentó su trabajo como una segunda edición de la obra de su antiguo compañero. Esa honestidad, poco común en una época de polémicas personales, es un ejemplo de cómo colaborar en el reino de Dios: «Yo planté, Apolos regó: mas Dios ha dado el crecimiento» (1 Corintios 3:6, RV1909). Dios usó a ambos, cada uno con sus dones, para un mismo propósito.",
      },
      {
        type: "p",
        text: "Su trabajo también enseña algo sobre la traducción bíblica en general. Ninguna versión es perfecta ni definitiva; las lenguas cambian y los estudios del texto avanzan. Revisar una traducción no es traicionarla, sino cuidarla para que siga hablando con claridad a nuevas generaciones. Esa es la lógica que han seguido todas las revisiones de la familia Reina-Valera desde 1602 hasta hoy.",
      },
      { type: "h2", text: "La teología de Cipriano de Valera" },
      {
        type: "p",
        text: "Si Reina tenía un temperamento conciliador entre luteranos y reformados, Valera era un reformado convencido, discípulo de Calvino. Defendía la autoridad suprema de la Escritura, la justificación solo por la fe, la soberanía de la gracia y una Iglesia gobernada por la Palabra. Sus traducciones de Calvino ponían en manos españolas la exposición más sistemática de la fe reformada. Para profundizar, puedes leer sobre la [tradición reformada o calvinista](/protestantismo/tradicion-reformada-calvinista).",
      },
      { type: "h2", text: "Su legado para las iglesias hispanas" },
      {
        type: "p",
        text: "Durante más de dos siglos, el texto de 1602 fue la base de las Biblias protestantes en castellano. Las revisiones de 1862, 1909 y 1960 partieron de esa tradición, y el nombre de Valera quedó grabado en la portada de casi todas. Su vida enseña tres cosas a los evangélicos de hoy:",
      },
      {
        type: "ul",
        items: [
          "El trabajo paciente y escondido puede bendecir a generaciones que nunca conoceremos.",
          "Revisar con humildad la obra de otro, reconociendo su mérito, es una forma de servicio.",
          "La fe se sostiene leyendo y meditando la Palabra, como recomienda el salmista: «Lámpara es a mis pies tu palabra, y lumbrera a mi camino» (Salmos 119:105, RV1909).",
        ],
      },
      {
        type: "p",
        text: "Para seguir esta historia, lee la biografía de [Casiodoro de Reina](/protestantismo/casiodoro-de-reina-biografia) y la [historia de la Biblia Reina-Valera](/biblia/historia-de-la-biblia-reina-valera), desde 1569 hasta las revisiones modernas.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "francisco-de-enzinas-nuevo-testamento",
    title: "Francisco de Enzinas y su Nuevo Testamento de 1543",
    description:
      "Francisco de Enzinas, el burgalés que estudió con Melanchthon y tradujo del griego el Nuevo Testamento (Amberes, 1543): su vida, su prisión y su legado.",
    keywords:
      "Francisco de Enzinas, Nuevo Testamento de Enzinas 1543, Francisco de Enzinas Dryander, primer Nuevo Testamento en español, Enzinas y Carlos V",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Fue el Nuevo Testamento de Enzinas el primero en castellano?",
        a: "Fue la primera traducción impresa del Nuevo Testamento completo al castellano hecha directamente del griego. Antes habían existido traducciones parciales y Biblias medievales manuscritas, pero no un Nuevo Testamento impreso de este tipo.",
      },
      {
        q: "¿Por qué fue encarcelado Francisco de Enzinas?",
        a: "Después de entregar su traducción al emperador Carlos V en Bruselas, en 1543, el confesor imperial, fray Pedro de Soto, ordenó su detención. Publicar la Escritura en lengua vulgar con apoyo de reformadores protestantes era entonces delito en los dominios del emperador.",
      },
      {
        q: "¿Qué otros nombres usó Enzinas?",
        a: "En el mundo académico se le conoció como Dryander, traducción griega de su apellido (encina), y publicó algunos libros con seudónimo, como sus traducciones de Plutarco.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — Francisco de Enzinas", url: "https://www.britannica.com/biography/Francisco-de-Enzinas" },
      {
        label: "The Morgan Library & Museum — El Nuevo Testamento (Amberes, Steven Mierdman, 1543)",
        url: "https://www.themorgan.org/printed-books/85075",
      },
      {
        label: "Journal of Ecclesiastical History — «Solo saluador»: printing the 1543 New Testament of Francisco de Enzinas",
        url: "https://www.cambridge.org/core/journals/journal-of-ecclesiastical-history/article/solo-saluador-printing-the-1543-new-testament-of-francisco-de-enzinas-dryander/7519FA5C4C280672C9DEB6275794411F",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Francisco de Enzinas (Burgos, hacia 1518 – Estrasburgo, 1552) fue un joven humanista español que estudió en Wittenberg junto a Felipe Melanchthon y publicó en Amberes, en 1543, la primera traducción impresa del Nuevo Testamento al castellano hecha directamente del griego. Se la entregó en persona a Carlos V, convencido de que el emperador la aprobaría; en lugar de eso acabó en la cárcel. Su traducción sirvió de base a las que vinieron después, incluida la de Casiodoro de Reina. Esta es su historia.",
      },
      { type: "h2", text: "Un burgalés en Lovaina y Wittenberg" },
      {
        type: "p",
        text: "Enzinas nació en Burgos, probablemente en 1518, en una familia de comerciantes vinculada al comercio de lana con Flandes. Hacia 1536 fue enviado a los Países Bajos para formarse, y en junio de 1539 se matriculó en el Colegio Trilingüe de Lovaina, donde se enseñaban latín, griego y hebreo según el ideal humanista de Erasmo. Allí descubrió el gusto por leer la Escritura en su lengua original.",
      },
      {
        type: "p",
        text: "En octubre de 1541 se inscribió en la Universidad de Wittenberg, la ciudad de Lutero, para estudiar con Melanchthon, el gran humanista de la Reforma luterana. Fue el maestro quien lo animó a terminar la traducción del Nuevo Testamento. Si quieres conocer mejor a Melanchthon y a otros reformadores, consulta [líderes de la Reforma además de Lutero](/protestantismo/lideres-de-la-reforma-ademas-de-lutero).",
      },
      { type: "h2", text: "El Nuevo Testamento de 1543" },
      {
        type: "p",
        text: "La traducción se imprimió en Amberes, en el taller de Steven Mierdman, en el otoño de 1543. El título anunciaba «El Nuevo Testamento de nuestro Redemptor y solo Salvador Jesu Christo», traducido del griego al castellano. Esa palabra, «solo», no era casual: expresaba la convicción protestante de que Cristo es el único Salvador y mediador. Enzinas lo dedicó al emperador Carlos V, con la esperanza de que el monarca permitiera a sus súbditos españoles leer el evangelio en su idioma.",
      },
      { type: "h3", text: "Características de la traducción" },
      {
        type: "ul",
        items: [
          "Partía del texto griego editado por Erasmo, no de la Vulgata latina.",
          "Buscaba un castellano claro y elegante, comprensible para lectores no especialistas.",
          "Llevaba una dedicatoria a Carlos V en la que Enzinas defendía que los españoles pudieran leer la Escritura en su propia lengua.",
          "Fue aprovechada más tarde por Juan Pérez de Pineda (1556) y por Casiodoro de Reina (1569).",
        ],
      },
      {
        type: "p",
        text: "Enzinas creía lo que enseña Pablo: «Luego la fe es por el oir; y el oir por la palabra de Dios» (Romanos 10:17, RV1909). Si el pueblo no podía oír la Palabra en su idioma, ¿cómo iba a creer?",
      },
      { type: "h2", text: "Ante Carlos V y en la cárcel" },
      {
        type: "p",
        text: "En noviembre de 1543 Enzinas presentó su Nuevo Testamento al emperador en Bruselas. Carlos V recibió el libro y lo pasó a su confesor, el dominico Pedro de Soto, para que lo examinara. Poco después Enzinas fue arrestado. La edición fue confiscada, aunque algunos ejemplares escaparon a la destrucción y hoy se conservan en bibliotecas de Europa y América.",
      },
      {
        type: "p",
        text: "Pasó más de un año en la prisión de Bruselas. En febrero de 1545 encontró abiertas las puertas de la cárcel y huyó, primero a Amberes y después a Wittenberg. Allí escribió unas memorias sobre su prisión y sobre la situación religiosa de los Países Bajos y de España, publicadas después en latín y en francés. Son una de las fuentes más vivas sobre la persecución de los protestantes en tiempos de Carlos V.",
      },
      { type: "h2", text: "Persecución en la familia y años de exilio" },
      {
        type: "p",
        text: "La familia Enzinas pagó un alto precio. Su hermano Diego, que había colaborado en la publicación de textos reformados en castellano, fue quemado por la Inquisición romana en 1547. Francisco también escribió sobre el asesinato de su amigo Juan Díaz, un joven español convertido al protestantismo que murió a manos de su propio hermano en Alemania en 1546.",
      },
      {
        type: "ul",
        items: [
          "1548: se casó con Margarita Elter, también exiliada, y se trasladó a Inglaterra por invitación de Martín Bucer. El arzobispo Thomas Cranmer los alojó en Lambeth.",
          "1548-1549: enseñó griego en la Universidad de Cambridge.",
          "1550: se estableció en Estrasburgo, donde dirigió una pequeña empresa editorial que publicaba en castellano obras clásicas como Plutarco y Tito Livio.",
          "30 de diciembre de 1552: murió de peste en Estrasburgo, con unos treinta y cuatro años. Su esposa falleció pocas semanas después.",
        ],
      },
      { type: "h2", text: "El problema de fondo: la Biblia en lengua del pueblo" },
      {
        type: "p",
        text: "Para entender por qué un libro dedicado al emperador terminó con su autor en la cárcel, hay que recordar el contexto. En la España del siglo XVI la lectura de la Biblia en lengua vulgar se veía con enorme sospecha, porque se asociaba con la Reforma protestante. El índice de libros prohibidos publicado por el inquisidor general Fernando de Valdés en 1559 vetó las Biblias completas o parciales en castellano. Durante dos siglos, el pueblo español apenas tuvo acceso legal a la Escritura en su idioma.",
      },
      {
        type: "p",
        text: "Hoy la situación es muy distinta. El Catecismo de la Iglesia Católica exhorta a todos los fieles a leer con frecuencia la Escritura y recuerda que desconocerla es desconocer a Cristo (números 131-133). Los evangélicos celebramos ese cambio. Enzinas, que pagó con la prisión el deseo de poner el Nuevo Testamento en manos de sus compatriotas, anticipó una convicción que hoy comparten cristianos de muchas tradiciones: la Palabra de Dios no es propiedad de unos pocos, sino alimento para todo el pueblo.",
      },
      { type: "h2", text: "Su fe y su teología" },
      {
        type: "p",
        text: "Enzinas fue un protestante de formación luterana, discípulo de Melanchthon, aunque con amistades en el mundo reformado, como Bucer y Calvino. Su fe se apoyaba en la doctrina que Pablo expone en sus cartas: «Porque por gracia sois salvos por la fe; y esto no de vosotros, pues es don de Dios» (Efesios 2:8, RV1909). Para él, traducir la Biblia no era un ejercicio erudito, sino un acto pastoral: devolver al pueblo el evangelio de la gracia. Puedes profundizar en esa doctrina en [las cinco solas](/protestantismo/las-cinco-solas).",
      },
      {
        type: "p",
        text: "También era un humanista: amaba a los clásicos y quería que sus compatriotas tuvieran acceso a la mejor literatura en su idioma. En él se unían la erudición del Renacimiento y la fe de la Reforma.",
      },
      { type: "h2", text: "Por qué el Nuevo Testamento de Enzinas importa hoy" },
      {
        type: "p",
        text: "El Nuevo Testamento de Enzinas fue un eslabón decisivo en la cadena que llevó a la Biblia Reina-Valera. Reina reconoció haber usado su traducción, y algunas de sus soluciones pasaron a las ediciones que hoy leemos. Para la historia completa, consulta [la historia de la Biblia Reina-Valera](/biblia/historia-de-la-biblia-reina-valera) y la biografía de [Casiodoro de Reina](/protestantismo/casiodoro-de-reina-biografia).",
      },
      {
        type: "p",
        text: "Su vida además deja enseñanzas concretas para el creyente de hoy:",
      },
      {
        type: "ul",
        items: [
          "La Biblia que tenemos en las manos costó cárcel, exilio y vidas. Leerla con constancia es una forma de gratitud.",
          "La buena erudición está al servicio de la iglesia: estudiar griego, historia o literatura puede ser un acto de fe.",
          "La valentía de Enzinas al presentarse ante el emperador recuerda que «es menester obedecer a Dios antes que a los hombres» (Hechos 5:29, RV1909).",
        ],
      },
      {
        type: "p",
        text: "Si quieres leer el Nuevo Testamento con un plan ordenado, prueba el [devocional del Nuevo Testamento en 90 días](/devocionales/devocional-nuevo-testamento-90-dias), usando el texto de la [Biblia RV1909](/biblia).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "juan-de-valdes-reformador",
    title: "Juan de Valdés: el reformador español de Nápoles",
    description:
      "Juan de Valdés, humanista conquense y maestro espiritual en Nápoles: su vida, sus obras, su teología de la gracia y el debate sobre si fue protestante.",
    keywords:
      "Juan de Valdés reformador, Juan de Valdés biografía, Diálogo de doctrina cristiana Valdés, Juan de Valdés Nápoles, Alfabeto cristiano Juan de Valdés",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Juan de Valdés fue protestante?",
        a: "Es un tema debatido. Nunca rompió formalmente con la Iglesia católica, pero enseñó la justificación por la fe y una piedad centrada en la Escritura y en el Espíritu. Varios de sus discípulos se unieron después a la Reforma, y los protestantes españoles reeditaron sus obras. Lo más justo es llamarlo reformador en sentido amplio.",
      },
      {
        q: "¿Juan y Alfonso de Valdés eran gemelos?",
        a: "Durante mucho tiempo se dijo que sí, pero el Diccionario Biográfico de la Real Academia de la Historia considera que esa tradición no está justificada. Eran hermanos, ambos humanistas y admiradores de Erasmo.",
      },
      {
        q: "¿Qué es el Diálogo de la lengua?",
        a: "Una obra escrita en Nápoles hacia 1535 en la que Valdés reflexiona sobre el castellano, su origen, su ortografía y su buen uso. Es un clásico de la lengua española, independiente de su obra religiosa.",
      },
    ],
    sources: [
      {
        label: "Real Academia de la Historia — Diccionario Biográfico: Juan de Valdés",
        url: "https://historia-hispanica.rah.es/biografias/43761-juan-de-valdes",
      },
      { label: "Encyclopaedia Britannica — Juan de Valdés", url: "https://www.britannica.com/biography/Juan-de-Valdes" },
      { label: "Encyclopedia.com — Valdés, Juan de", url: "https://www.encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/valdes-juan-de" },
    ],
    blocks: [
      {
        type: "p",
        text: "Juan de Valdés (Cuenca, finales del siglo XV – Nápoles, 1541) fue un humanista castellano que, desde un pequeño círculo de amigos en Nápoles, se convirtió en uno de los maestros espirituales más influyentes de la Reforma en el sur de Europa. Enseñó que el ser humano es justificado por la fe en Cristo, comentó las cartas de Pablo y escribió el célebre Diálogo de la lengua. Nunca se separó formalmente de Roma, por eso los historiadores discuten si fue protestante. Esta biografía explica su vida, sus obras, su teología y por qué los evangélicos hispanos lo cuentan entre sus antepasados espirituales.",
      },
      { type: "h2", text: "Años de formación en Castilla" },
      {
        type: "p",
        text: "No conocemos la fecha exacta de su nacimiento. Era hijo de Fernando de Valdés, regidor de Cuenca, y hermano de Alfonso de Valdés, secretario de cartas latinas del emperador Carlos V y uno de los erasmistas más destacados de España. La antigua idea de que eran gemelos no se sostiene, según la Real Academia de la Historia.",
      },
      {
        type: "p",
        text: "Hacia 1523 Juan sirvió en la casa del marqués de Villena en Escalona, donde escuchó a Pedro Ruiz de Alcaraz, uno de los llamados alumbrados, que enseñaban una entrega interior a Dios y desconfiaban de las devociones externas. Alcaraz fue procesado por la Inquisición poco después. Más tarde Valdés estudió en Alcalá de Henares y mantuvo correspondencia con Erasmo.",
      },
      { type: "h2", text: "El Diálogo de doctrina cristiana (1529)" },
      {
        type: "p",
        text: "En 1529 publicó en Alcalá su primera obra religiosa, el Diálogo de doctrina cristiana, un catecismo en forma de conversación entre un arzobispo, un monje y un clérigo sencillo. Explicaba el Credo, los mandamientos y la oración con un lenguaje sobrio, centrado en Cristo y en la Escritura. Incluía pasajes traducidos libremente de obras de Lutero, aunque sin citarlo. La Inquisición abrió un proceso sobre el libro, y Valdés, temiendo por su seguridad, dejó España hacia 1530.",
      },
      { type: "h2", text: "Roma y Nápoles" },
      {
        type: "p",
        text: "Tras pasar por Roma, donde se movió en el entorno de la corte del papa Clemente VII, se estableció en Nápoles hacia 1533-1534. La ciudad pertenecía entonces a la Corona española. Allí reunió un círculo de nobles, religiosos y humanistas que leían juntos las Escrituras y hablaban de la vida espiritual. Entre ellos estaban:",
      },
      {
        type: "ul",
        items: [
          "Giulia Gonzaga, noble a quien dedicó el Alfabeto cristiano.",
          "Pietro Martire Vermigli, que en 1542 huyó de Italia y llegó a ser un gran teólogo reformado en Estrasburgo, Oxford y Zúrich.",
          "Bernardino Ochino, general de los capuchinos, que también abrazó la Reforma.",
          "Pietro Carnesecchi, que fue condenado por la Inquisición romana y ejecutado en 1567.",
          "Marcantonio Flaminio, poeta ligado a la difusión del Beneficio de Cristo, uno de los libros más leídos de la Reforma italiana.",
        ],
      },
      {
        type: "p",
        text: "Valdés murió en Nápoles en 1541. No vio la ruptura de varios de sus discípulos ni la condena de sus libros, que más tarde entraron en los índices de libros prohibidos.",
      },
      { type: "h2", text: "Sus obras principales" },
      {
        type: "ul",
        items: [
          "Diálogo de la lengua (hacia 1535): reflexión sobre el castellano, hoy un clásico de la filología española.",
          "Alfabeto cristiano: diálogo con Giulia Gonzaga sobre cómo vivir la fe; se imprimió en italiano en 1546.",
          "Ciento diez consideraciones divinas: meditaciones sobre la gracia, la fe y el Espíritu Santo, difundidas en italiano y en otras lenguas.",
          "Comentarios a Romanos y 1 Corintios: publicados en castellano en 1556 y 1557 por el exiliado Juan Pérez de Pineda.",
          "Traducciones y comentarios del libro de los Salmos y del Evangelio de Mateo.",
        ],
      },
      { type: "h2", text: "Su teología: gracia, Escritura y Espíritu" },
      {
        type: "p",
        text: "En el centro del pensamiento de Valdés está la justificación por la fe. El ser humano no puede hacerse justo ante Dios por sus obras; recibe la justicia de Cristo como un regalo. Es la enseñanza de Pablo: «Justificados pues por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo» (Romanos 5:1, RV1909). Esa certeza produce, según Valdés, una vida transformada, guiada interiormente por el Espíritu Santo.",
      },
      {
        type: "p",
        text: "Valdés insistía en la experiencia personal de Dios más que en las disputas doctrinales. Daba gran valor a la lectura de la Escritura, aunque subrayaba que el Espíritu es quien la ilumina. Este acento lo acerca a la piedad que más tarde cultivaría el [pietismo](/protestantismo/pietismo-y-protestantismo-evangelico), y también lo distingue de la teología confesional de Lutero o Calvino, que daban más peso a la predicación pública y a los sacramentos.",
      },
      { type: "h3", text: "¿Fue protestante?" },
      {
        type: "p",
        text: "Los historiadores católicos suelen verlo como un reformista interior que nunca abandonó la Iglesia; muchos protestantes lo consideran un reformador evangélico que no tuvo ocasión de dar el paso. Ambas lecturas tienen apoyo en las fuentes. Lo cierto es que su doctrina de la gracia coincide en lo esencial con la de la Reforma, que su influencia llevó a varios discípulos al protestantismo y que los exiliados españoles, como [Juan Pérez de Pineda y los reformistas sevillanos](/protestantismo/reformistas-de-sevilla-y-valladolid), se encargaron de publicar sus obras.",
      },
      { type: "h2", text: "Cómo leer a Valdés hoy: aciertos y cautelas" },
      {
        type: "p",
        text: "Leer a Valdés puede ser muy provechoso, siempre que se haga con discernimiento. Sus escritos tienen virtudes evidentes y también puntos que los lectores evangélicos han señalado con cautela.",
      },
      {
        type: "ul",
        items: [
          "Acierto: pone a Cristo y su obra en el centro de la salvación, y no las obras humanas.",
          "Acierto: invita a una piedad sincera, sin apariencias, en la que la fe se nota en la vida diaria.",
          "Acierto: anima a leer la Escritura en comunidad, preguntando qué quiere decir y cómo obedecerla.",
          "Cautela: su énfasis en la iluminación interior puede llevar a algunos lectores a valorar más la experiencia que el texto bíblico.",
          "Cautela: dio poco espacio a la iglesia visible, la predicación pública y los sacramentos, que la Reforma consideró esenciales.",
          "Cautela: algunas expresiones suyas fueron usadas después por grupos antitrinitarios, aunque muchos estudiosos sostienen que él no negó la Trinidad.",
        ],
      },
      {
        type: "p",
        text: "El criterio protestante para leerlo es el mismo que para cualquier autor: todo se examina a la luz de la Escritura, como explica [qué es Sola Scriptura](/estudio-biblico/que-es-sola-scriptura). Lo que coincide con la Palabra se recibe con gratitud; lo que no, se deja a un lado con caridad.",
      },
      { type: "h2", text: "El legado de Juan de Valdés para los evangélicos hispanos" },
      {
        type: "p",
        text: "Valdés es una figura puente. Muestra que la recuperación del evangelio de la gracia tuvo voces españolas desde muy temprano, incluso antes de que existieran iglesias protestantes en España. En el siglo XIX, el erudito Luis de Usoz y Río y el cuáquero inglés Benjamin Wiffen reeditaron sus obras junto con las de otros reformistas españoles, y así llegaron a nuevas generaciones de lectores.",
      },
      {
        type: "ul",
        items: [
          "Nos recuerda que la fe es una relación viva con Cristo, no solo un conjunto de prácticas.",
          "Anima a formar grupos pequeños de lectura bíblica, como el que él reunió en Nápoles.",
          "Enseña a escribir de la fe con claridad y belleza en nuestro propio idioma.",
        ],
      },
      {
        type: "p",
        text: "Para seguir explorando, lee sobre [Constantino Ponce de la Fuente](/protestantismo/constantino-ponce-de-la-fuente), otro predicador español de la gracia, y repasa [qué es el evangelio](/protestantismo/que-es-el-evangelio) en palabras sencillas.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "constantino-ponce-de-la-fuente",
    title: "Constantino Ponce de la Fuente: predicador de Sevilla",
    description:
      "Constantino de la Fuente, el gran predicador de la catedral de Sevilla y capellán de Carlos V que murió en prisión inquisitorial: vida, obras y legado.",
    keywords:
      "Constantino Ponce de la Fuente, Constantino de la Fuente biografía, predicador de Sevilla siglo XVI, Suma de doctrina cristiana Constantino, Constantino de la Fuente Inquisición",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Se llamaba realmente Constantino Ponce de la Fuente?",
        a: "En vida fue conocido como Constantino de la Fuente o simplemente el doctor Constantino. Algunos estudios recientes señalan que el apellido Ponce no formaba parte de su nombre original y que se le añadió después, aunque es la forma más difundida en la literatura evangélica.",
      },
      {
        q: "¿Cómo murió Constantino?",
        a: "Fue arrestado por la Inquisición en agosto de 1558 y murió en la cárcel a finales de 1559 o comienzos de 1560, antes de recibir sentencia. En el auto de fe del 22 de diciembre de 1560 se quemaron su efigie y sus restos.",
      },
      {
        q: "¿Qué libros escribió?",
        a: "Entre otros, la Suma de doctrina cristiana (1543), la Exposición del primer salmo de David (1546) y una Doctrina cristiana (1547). También se le atribuye una Confesión de un pecador que circuló impresa fuera de España.",
      },
    ],
    sources: [
      {
        label: "Universidad Pablo de Olavide — Constantino de la Fuente (1502-1559/60)",
        url: "https://www.upo.es/lareformaensevilla/constantino-de-la-fuente-1502-155960/",
      },
      {
        label: "Universidad Pablo de Olavide — La Reforma en Sevilla",
        url: "https://www.upo.es/lareformaensevilla/la-reforma-en-sevilla-2/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Constantino de la Fuente (San Clemente, 1502 – Sevilla, 1559 o 1560), conocido en la literatura evangélica como Constantino Ponce de la Fuente, fue el predicador más admirado de la catedral de Sevilla, capellán del príncipe Felipe y autor de catecismos que se leyeron en toda España. Sus sermones y libros ponían en el centro la gracia de Cristo y la fe. En 1558 la Inquisición lo arrestó; murió en prisión y su efigie fue quemada en 1560. Esta biografía repasa su vida, sus obras, su teología y lo que significa para los evangélicos de habla hispana.",
      },
      { type: "h2", text: "Origen y estudios en Alcalá" },
      {
        type: "p",
        text: "Según la investigación de la Universidad Pablo de Olavide, nació en 1502 en San Clemente, en la actual provincia de Cuenca, probablemente en una familia de origen converso. En 1524 estudiaba en la Universidad de Alcalá de Henares, donde trabó amistad con Juan Gil y Francisco de Vargas, que luego serían compañeros suyos en Sevilla. Dejó Alcalá en 1533 sin terminar la teología, en parte por los estatutos de limpieza de sangre que cerraban puertas a los descendientes de judíos.",
      },
      {
        type: "p",
        text: "Sobre el nombre hay una precisión útil: algunos historiadores recientes señalan que el apellido Ponce no figuraba en su nombre original. En su tiempo era, sencillamente, el doctor Constantino. Mantenemos la forma Ponce de la Fuente porque es la más conocida entre los lectores evangélicos.",
      },
      { type: "h2", text: "El gran predicador de Sevilla" },
      {
        type: "p",
        text: "El 13 de junio de 1533 llegó a Sevilla llamado por el cabildo de la catedral como predicador, y al año siguiente obtuvo el grado de teología en la universidad sevillana. Pronto fue la voz más escuchada de la ciudad. En 1539 predicó en los funerales de la emperatriz Isabel de Portugal. Su estilo era directo, bíblico y pastoral: explicaba la Escritura en lugar de repetir fórmulas, y llamaba a confiar en Cristo antes que en los propios méritos.",
      },
      {
        type: "p",
        text: "En 1548 fue nombrado capellán del príncipe Felipe, el futuro Felipe II, y en los años siguientes acompañó a la corte en sus viajes por Europa, incluida la Dieta de Augsburgo. Allí pudo ver de cerca el mundo protestante alemán. A su regreso, en 1553, encontró que el Santo Oficio ya investigaba sus escritos. Aun así, el 12 de junio de 1557 fue elegido canónigo magistral de la catedral, el cargo de predicador principal.",
      },
      { type: "h2", text: "Sus obras" },
      {
        type: "p",
        text: "Constantino escribió para el pueblo. Sus libros, en castellano sencillo, explicaban la fe cristiana a quienes no sabían latín. Los principales fueron:",
      },
      {
        type: "ul",
        items: [
          "Suma de doctrina cristiana (1543): un catecismo dialogado que explicaba el Credo, los mandamientos, los sacramentos y la oración.",
          "Exposición del primer salmo de David (1546): una serie de sermones sobre el Salmo 1, con fuerte acento en la gracia.",
          "Doctrina cristiana (1547): primera parte de una obra mayor sobre los artículos de la fe; la segunda parte nunca se publicó.",
          "Confesión de un pecador: una oración penitencial que se le atribuye y que circuló impresa fuera de España.",
        ],
      },
      {
        type: "p",
        text: "El Salmo 1, que comentó con tanto cuidado, describe al justo cuya «delicia» está en la ley de Jehová: «y en su ley medita de día y de noche» (Salmos 1:2, RV1909). Constantino quería que los sevillanos fueran así: lectores y meditadores de la Palabra. Puedes leer el capítulo completo en [Salmos 1](/biblia/salmos/1).",
      },
      {
        type: "p",
        text: "Sus libros tuvieron un éxito notable. En 1548 obtuvo licencia para imprimir sus obras durante diez años, y algunas se reeditaron fuera de Sevilla, incluida una edición de su Doctrina cristiana impresa en Amberes en 1554. Muchos lectores católicos piadosos los usaron sin sospechar nada. Solo cuando la Inquisición examinó con lupa sus escritos, después de su arresto, aparecieron en ellos los acentos que hoy reconocemos como evangélicos.",
      },
      { type: "h2", text: "La teología de Constantino Ponce de la Fuente" },
      {
        type: "p",
        text: "En sus libros publicados, Constantino fue prudente: escribía bajo vigilancia y evitaba ataques abiertos a la doctrina oficial. Pero el acento era inconfundible. Hablaba de la fe como confianza en Cristo, de la gracia como regalo inmerecido y de la Escritura como alimento del creyente. Tras su arresto, los inquisidores encontraron en casa de Isabel Martínez de Alvo, una de sus amigas, escritos suyos escondidos en los que defendía con claridad la justificación por la fe y criticaba el purgatorio y otras doctrinas.",
      },
      {
        type: "p",
        text: "Su pensamiento coincidía en lo esencial con el de los reformadores. Para entender esas doctrinas en su conjunto, puedes leer [doctrinas protestantes fundamentales](/protestantismo/doctrinas-protestantes-fundamentales) y [las cinco solas](/protestantismo/las-cinco-solas).",
      },
      { type: "h2", text: "Un catequista para la gente sencilla" },
      {
        type: "p",
        text: "Lo más original de Constantino no fue su erudición, sino su empeño en enseñar lo básico. En una época en que muchos fieles apenas sabían rezar unas oraciones en latín sin entenderlas, él escribió catecismos en forma de diálogo, con preguntas y respuestas breves, pensados para niños, criados, artesanos y mujeres que no habían pasado por la universidad. Explicaba qué significa creer, por qué Cristo murió y cómo debe vivir un cristiano.",
      },
      {
        type: "p",
        text: "Esa misma pedagogía la usaron después los reformadores en sus catecismos, como el de Heidelberg, que se explica en [el Catecismo de Heidelberg explicado](/protestantismo/catecismo-de-heidelberg-explicado). Las iglesias evangélicas de hoy heredan esa preocupación en la escuela dominical y en las clases para nuevos creyentes. Si enseñas a niños, la guía de [lecciones de escuela dominical para niños](/estudio-biblico/lecciones-de-escuela-dominical-para-ninos) recoge ideas prácticas en la misma línea.",
      },
      { type: "h2", text: "Prisión y muerte" },
      {
        type: "p",
        text: "El nombramiento como canónigo magistral avivó la oposición. Algunos jesuitas atacaron el contenido de sus sermones y miembros del Colegio de Santo Tomás lo denunciaron. El 16 de agosto de 1558 fue encarcelado. Su detención coincidió con el descubrimiento de toda la red sevillana, que se cuenta en [reformistas de Sevilla y Valladolid](/protestantismo/reformistas-de-sevilla-y-valladolid).",
      },
      {
        type: "p",
        text: "Murió en la cárcel a finales de 1559 o comienzos de 1560, sin haber sido sentenciado. El 22 de diciembre de 1560, en un auto de fe en Sevilla, su efigie fue quemada junto con sus restos exhumados y los de su amigo Juan Gil. Sus libros fueron prohibidos y otro predicador ocupó su canonjía.",
      },
      { type: "h2", text: "El legado de Constantino para los evangélicos hispanos" },
      {
        type: "p",
        text: "Constantino fue un pastor antes que un polemista. Su vida muestra a un hombre que quiso renovar la iglesia desde dentro, con la Biblia en la mano y en el idioma del pueblo. Sus libros se recuperaron en el siglo XIX gracias a la colección de reformistas españoles impulsada por Luis de Usoz y Río y Benjamin Wiffen. Hoy nos dejan varias lecciones:",
      },
      {
        type: "ul",
        items: [
          "La predicación expositiva, que explica el texto bíblico, alimenta a la iglesia mejor que la retórica vacía.",
          "La enseñanza básica de la fe, el catecismo, merece el mejor esfuerzo de los pastores.",
          "Ser fiel puede costar mucho; Jesús llamó bienaventurados a «los que padecen persecución por causa de la justicia» (Mateo 5:10, RV1909).",
        ],
      },
      {
        type: "p",
        text: "Si quieres conocer a otros españoles de esta historia, lee las biografías de [Juan de Valdés](/protestantismo/juan-de-valdes-reformador) y [Casiodoro de Reina](/protestantismo/casiodoro-de-reina-biografia).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "diego-thomson-y-las-sociedades-biblicas",
    title: "Diego Thomson: escuelas lancasterianas y Biblias en América",
    description:
      "James «Diego» Thomson, el escocés que llevó las escuelas lancasterianas y la Biblia a Buenos Aires, Chile, Perú, Colombia y México tras la independencia.",
    keywords:
      "Diego Thomson, James Thomson misionero, escuelas lancasterianas en América Latina, Sociedad Bíblica Británica y Extranjera, primeros protestantes en Sudamérica",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Quién fue Diego Thomson?",
        a: "James Thomson (1788-1854), llamado Diego en el mundo hispano, fue un educador y pastor escocés que entre 1818 y la década de 1830 recorrió las nuevas repúblicas americanas fundando escuelas con el método lancasteriano y distribuyendo Biblias como agente de la Sociedad Bíblica Británica y Extranjera.",
      },
      {
        q: "¿Qué era el método lancasteriano?",
        a: "Un sistema de enseñanza ideado por el inglés Joseph Lancaster, en el que los alumnos más avanzados, llamados monitores, enseñaban a grupos de compañeros bajo la supervisión de un maestro. Permitía educar a muchos niños con pocos recursos.",
      },
      {
        q: "¿Thomson fundó iglesias protestantes?",
        a: "No era ese su objetivo principal. Su estrategia fue difundir la lectura y la Biblia, a menudo con la colaboración de sacerdotes católicos de ideas liberales. Las congregaciones evangélicas de habla hispana surgieron más tarde, aunque su trabajo preparó el terreno.",
      },
      {
        q: "¿Qué Biblia distribuía Thomson?",
        a: "La Sociedad Bíblica distribuía en esa época sobre todo la traducción católica de Felipe Scío de San Miguel, sin notas, junto con otras ediciones. Usar una versión católica facilitaba la aceptación en países donde el catolicismo era la religión oficial.",
      },
    ],
    sources: [
      { label: "Wikipedia — James Thomson (pastor)", url: "https://en.wikipedia.org/wiki/James_Thomson_(pastor)" },
      {
        label: "Project Gutenberg — James Thomson, Letters on the Moral and Religious State of South America (1827)",
        url: "https://gutenberg.org/cache/epub/67526/pg67526-images.html",
      },
      {
        label: "The Americas (Cambridge) — José María Luis Mora, Liberalism, and the British and Foreign Bible Society in Nineteenth-Century Mexico",
        url: "https://www.cambridge.org/core/journals/americas/article/father-jose-maria-luis-mora-liberalism-and-the-british-and-foreign-bible-society-in-nineteenth-century-mexico/1FFE814F639F2EC58051A62B10BE173E",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "James Thomson, conocido en el mundo hispano como Diego Thomson (1788-1854), fue un pastor y educador escocés que llegó a Buenos Aires en 1818, en plena guerra de independencia, con dos encargos: fundar escuelas con el método lancasteriano y difundir la Biblia. En poco más de una década trabajó en Argentina, Chile, Perú, la Gran Colombia y México, colaboró con próceres como San Martín y O'Higgins y abrió camino a la presencia protestante en América Latina. Esta es la historia de un pionero casi olvidado.",
      },
      { type: "h2", text: "Un escocés al servicio de la educación" },
      {
        type: "p",
        text: "Thomson nació el 1 de septiembre de 1788 en Creetown, en el suroeste de Escocia. Estudió en Glasgow y Edimburgo y se vinculó al movimiento evangélico escocés de su tiempo, en el que llegó a ejercer como pastor de una pequeña congregación de tradición bautista. Aprendió español con un propósito claro: servir en las tierras que se estaban independizando de España.",
      },
      {
        type: "p",
        text: "Viajó como representante de la Sociedad de Escuelas Británicas y Extranjeras, que promovía el método de Joseph Lancaster, y en relación estrecha con la Sociedad Bíblica Británica y Extranjera, fundada en Londres en 1804. Llegó al puerto de Buenos Aires el 6 de octubre de 1818. El contexto de la Reforma que hizo posibles estas sociedades se explica en [el pietismo y el protestantismo evangélico](/protestantismo/pietismo-y-protestantismo-evangelico).",
      },
      { type: "h2", text: "Las escuelas lancasterianas" },
      {
        type: "p",
        text: "Las nuevas repúblicas necesitaban ciudadanos que supieran leer, pero no tenían maestros ni dinero. El método lancasteriano ofrecía una solución práctica:",
      },
      {
        type: "ul",
        items: [
          "Un solo maestro dirigía una sala grande con decenas o cientos de alumnos.",
          "Los alumnos más avanzados, llamados monitores, enseñaban a pequeños grupos de compañeros.",
          "Se usaban pizarras, carteles y arena para escribir, lo que abarataba los materiales.",
          "Como textos de lectura se empleaban con frecuencia pasajes de la Biblia, sin comentarios, que servían a la vez para alfabetizar y para formar moralmente.",
        ],
      },
      {
        type: "p",
        text: "En Buenos Aires, Thomson fue nombrado director de escuelas y abrió varias en pocos meses. Formaba además a maestros locales en el método, de modo que las escuelas pudieran seguir funcionando cuando él partiera hacia otro país, una preocupación que repitió en cada lugar donde trabajó. Por su contribución a la educación pública recibió la ciudadanía honoraria de las Provincias Unidas del Río de la Plata.",
      },
      { type: "h2", text: "De Chile a México" },
      {
        type: "p",
        text: "El éxito porteño atrajo invitaciones de otros gobiernos. Thomson recorrió buena parte del continente en una época de caminos difíciles y guerras abiertas:",
      },
      {
        type: "ul",
        items: [
          "Chile (1821): contratado por el gobierno de Bernardo O'Higgins para organizar escuelas en Santiago.",
          "Perú (1822): invitado por José de San Martín para introducir el sistema en Lima.",
          "Gran Colombia (1824-1825): pasó por Guayaquil y Bogotá, donde impulsó una sociedad bíblica con participación de autoridades y clérigos.",
          "México (1827-1830): trabajó como agente de la Sociedad Bíblica y colaboró con figuras liberales como el sacerdote José María Luis Mora.",
        ],
      },
      {
        type: "p",
        text: "En 1827 publicó en Londres un libro de cartas sobre el estado moral y religioso de Sudamérica, escrito tras casi siete años de residencia en Buenos Aires, Chile, Perú y Colombia. Es una fuente valiosa para conocer las primeras décadas de las repúblicas. Más adelante siguió trabajando para la Sociedad Bíblica en el Caribe, Norteamérica y España, y murió en Londres el 25 de febrero de 1854.",
      },
      { type: "h2", text: "La Biblia como libro del pueblo" },
      {
        type: "p",
        text: "Thomson no se presentó como un predicador que quería fundar iglesias protestantes en países oficialmente católicos. Su estrategia fue otra: poner la Biblia en manos de la gente. La Sociedad Bíblica distribuía entonces, sobre todo, la traducción católica de Felipe Scío de San Miguel sin notas, lo que facilitaba la colaboración con sacerdotes y gobiernos. Thomson creía que la Escritura haría su obra: «Así será mi palabra que sale de mi boca: no volverá a mí vacía, antes hará lo que yo quiero, y será prosperada en aquello para que la envié» (Isaías 55:11, RV1909).",
      },
      {
        type: "p",
        text: "También se interesó por los pueblos indígenas y apoyó la preparación de porciones bíblicas en lenguas andinas, como el quechua y el aimara. Para él, cada persona debía poder leer la Palabra en su propia lengua.",
      },
      { type: "h3", text: "Colaboración y oposición" },
      {
        type: "p",
        text: "Muchos sacerdotes ilustrados apoyaron sus escuelas y sus Biblias; otros clérigos vieron en ellas un peligro protestante. Con el tiempo, el clima político cambió, varios gobiernos retiraron su apoyo y las escuelas lancasterianas decayeron. Aun así, la semilla quedó sembrada. La labor de los [colportores bíblicos en América Latina](/protestantismo/colportores-biblicos-en-america-latina) continuaría durante todo el siglo XIX.",
      },
      { type: "h2", text: "La Biblia que circulaba: la versión de Scío" },
      {
        type: "p",
        text: "Puede sorprender que un pastor protestante repartiera una Biblia católica, pero tenía lógica. La traducción de Felipe Scío de San Miguel, sacerdote escolapio nombrado obispo poco antes de morir, se había publicado en Valencia entre 1790 y 1793 a partir de la Vulgata latina, con la aprobación de las autoridades españolas. Era una versión respetada en el mundo católico, y la Sociedad Bíblica la imprimió sin las notas y comentarios de la edición original, siguiendo su norma de publicar el texto bíblico solo.",
      },
      {
        type: "p",
        text: "Para Thomson, lo esencial era que la gente leyera la Escritura. Un sacerdote podía aceptar con tranquilidad un Nuevo Testamento de Scío, y un lector sencillo encontraba en él el mismo evangelio de la gracia. Con el tiempo, a medida que crecieron las iglesias evangélicas y se reeditó la tradición Reina-Valera, las sociedades bíblicas dieron cada vez más espacio a esta última en sus envíos a América. Es una muestra de cómo la misión supo adaptarse con inteligencia a cada momento histórico.",
      },
      { type: "h2", text: "Una valoración equilibrada" },
      {
        type: "p",
        text: "Desde una perspectiva evangélica, Thomson merece gratitud por su amor a la Escritura y a la educación de los pobres. Conviene también reconocer sus límites: su optimismo sobre el poder de la instrucción a veces subestimó la necesidad de iglesias locales que discipularan a los nuevos lectores, y su trabajo dependió mucho del favor de los gobiernos. Las iglesias protestantes de habla hispana crecerían después por otros caminos, como se cuenta en [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos) y en las historias de cada país.",
      },
      { type: "h2", text: "Por qué la obra de Diego Thomson importa hoy" },
      {
        type: "p",
        text: "La historia de Diego Thomson recuerda que el evangelio y la educación han ido juntos desde el principio en América Latina. Muchas iglesias evangélicas mantienen esa herencia con escuelas, programas de alfabetización y clases bíblicas. Algunas lecciones prácticas:",
      },
      {
        type: "ul",
        items: [
          "Enseñar a leer es una forma de amar al prójimo y de abrir la puerta a la Escritura.",
          "La colaboración con personas de otras tradiciones, sin renunciar a las propias convicciones, puede bendecir a toda una sociedad.",
          "La Biblia sigue siendo el mejor recurso misionero; puedes compartirla hoy con un enlace a la [Biblia RV1909](/biblia).",
          "Para enseñar a los niños en casa, revisa la guía [enseñar la Biblia a los niños en casa](/vida-cristiana/ensenar-la-biblia-a-los-ninos-en-casa).",
        ],
      },
      {
        type: "p",
        text: "Si te interesa cómo llegó la Biblia en castellano a esos lectores, continúa con [la historia de la Biblia Reina-Valera](/biblia/historia-de-la-biblia-reina-valera).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "colportores-biblicos-en-america-latina",
    title: "Colportores bíblicos en América Latina: historia y riesgos",
    description:
      "Quiénes fueron los colportores que recorrieron América Latina vendiendo Biblias, como Francisco Penzotti, preso en el Callao, y qué arriesgaron.",
    keywords:
      "colportores bíblicos, Francisco Penzotti, colportor de la Sociedad Bíblica Americana, historia de los colportores en América Latina, venta de Biblias siglo XIX",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Qué es un colportor?",
        a: "Un vendedor ambulante de Biblias y literatura cristiana. El término viene del francés y alude a quien carga la mercancía al cuello o a la espalda. En América Latina, los colportores trabajaban para sociedades bíblicas y recorrían pueblos, puertos y caminos ofreciendo la Escritura a bajo precio.",
      },
      {
        q: "¿Por qué fue encarcelado Francisco Penzotti en Perú?",
        a: "Fue arrestado en el Callao en julio de 1890, acusado de violar el artículo 4 de la Constitución peruana, que prohibía el ejercicio público de otras religiones distintas de la católica. Pasó unos ocho meses en prisión y fue liberado en marzo de 1891.",
      },
      {
        q: "¿Por qué vendían las Biblias en vez de regalarlas?",
        a: "Las sociedades bíblicas preferían venderlas a precio reducido porque así el comprador valoraba más el libro y era menos probable que lo destruyera. A quienes no podían pagar, a menudo se les entregaba gratuitamente.",
      },
      {
        q: "¿Cuándo se permitió la libertad de cultos en Perú?",
        a: "La Ley 2193, del 11 de noviembre de 1915, reformó el artículo 4 de la Constitución de 1860 y suprimió la prohibición del culto público de otras religiones. El caso Penzotti fue uno de los antecedentes de ese debate.",
      },
    ],
    sources: [
      {
        label: "Boston University School of Theology — Penzotti, Francisco G. (1851-1925)",
        url: "https://www.bu.edu/missiology/2020/02/28/penzotti-francisco-g-1851-1925",
      },
      { label: "The United Methodist Church — Francisco Penzotti", url: "https://www.umc.org/content/penzotti-francisco" },
      {
        label: "Pontificia Universidad Católica del Perú — El reconocimiento constitucional del ejercicio público de la libertad de cultos en el Perú (1915)",
        url: "https://repositorio.pucp.edu.pe/index/handle/123456789/176301",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Los colportores bíblicos fueron hombres, y también algunas mujeres, que durante el siglo XIX y comienzos del XX recorrieron América Latina a pie, a caballo o en mula vendiendo Biblias y Nuevos Testamentos. Trabajaban para la Sociedad Bíblica Británica y Extranjera y para la Sociedad Bíblica Americana. Enfrentaron leyes que prohibían el culto no católico, turbas hostiles, enfermedades y cárcel. El más famoso, Francisco Penzotti, pasó ocho meses preso en el Callao, y su caso ayudó a abrir el debate sobre la libertad religiosa en Perú. Este artículo cuenta quiénes eran y qué nos dejaron.",
      },
      { type: "h2", text: "Qué era un colportor" },
      {
        type: "p",
        text: "La palabra procede del francés y describe a quien lleva su mercancía colgada del cuello. Los colportores cargaban cajas o alforjas con Biblias, Nuevos Testamentos y porciones, como evangelios sueltos, y las ofrecían en mercados, puertos, haciendas y casas. No eran pastores ni misioneros con iglesia propia, aunque muchos predicaban, oraban con la gente y, con el tiempo, fundaron congregaciones.",
      },
      {
        type: "p",
        text: "Detrás de ellos estaban dos grandes instituciones: la Sociedad Bíblica Británica y Extranjera, fundada en Londres en 1804, y la Sociedad Bíblica Americana, fundada en Nueva York en 1816. Su objetivo era imprimir y distribuir la Escritura sin notas ni comentarios, a precio accesible. El camino lo había abierto antes [Diego Thomson](/protestantismo/diego-thomson-y-las-sociedades-biblicas), en las primeras décadas de las repúblicas independientes.",
      },
      { type: "h2", text: "Cómo trabajaba un colportor" },
      {
        type: "p",
        text: "El trabajo diario de un colportor era sencillo y agotador. Llegaba a un pueblo, buscaba la plaza o el mercado, abría su caja de libros y comenzaba a leer en voz alta algún pasaje del evangelio. Muchas personas no sabían leer, así que la lectura pública era a la vez anuncio y demostración del producto. Después ofrecía Biblias completas, Nuevos Testamentos y porciones sueltas, como los evangelios de Juan o de Lucas, a precios muy bajos.",
      },
      {
        type: "ul",
        items: [
          "Vendía en lugar de regalar, para que el comprador valorara el libro, aunque solía entregarlo gratis a quien no podía pagar.",
          "Llevaba un registro de ventas y enviaba informes periódicos a la sociedad bíblica, que hoy son fuentes valiosas para los historiadores.",
          "Conversaba con los compradores, oraba con ellos si lo pedían y a veces volvía meses después para visitarlos.",
          "Con frecuencia se apoyaba en creyentes locales que conocían los caminos, la lengua y las costumbres de cada región.",
        ],
      },
      {
        type: "p",
        text: "La convicción que los sostenía era bíblica: «¡Cuán hermosos son los pies de los que anuncian el evangelio de la paz, de los que anuncian el evangelio de los bienes!» (Romanos 10:15, RV1909).",
      },
      { type: "h2", text: "Francisco Penzotti: de Italia al Pacífico" },
      {
        type: "p",
        text: "Francisco G. Penzotti nació el 26 de septiembre de 1851 en Chiavenna, en el norte de Italia, y llegó a Montevideo con trece años. Allí, en enero de 1876, se convirtió en la iglesia metodista de la calle Treinta y Tres, bajo el ministerio del misionero Thomas B. Wood. Trabajó como evangelista entre los colonos valdenses de Uruguay y, a partir de la década de 1880, como colportor en largos viajes por Bolivia, Chile, Perú, Ecuador, Colombia y Venezuela.",
      },
      {
        type: "p",
        text: "En 1887 fue nombrado agente de la Sociedad Bíblica Americana para la costa del Pacífico. En julio de 1888 llegó al Callao con su familia y pronto reunió una congregación; en enero de 1889 quedó constituida formalmente la iglesia metodista del puerto.",
      },
      { type: "h3", text: "Preso en el Callao" },
      {
        type: "p",
        text: "La Constitución peruana de 1860 protegía la religión católica y prohibía el ejercicio público de cualquier otra. En enero de 1890, durante un viaje a Arequipa, Penzotti pasó diecinueve días detenido. El 26 de julio de ese año fue arrestado en su casa y encerrado en las casamatas del Real Felipe, la fortaleza del Callao, acusado de violar el artículo 4 de la Constitución. El sacerdote y abogado que impulsaba la acusación pedía un año de cárcel y la expulsión del país.",
      },
      {
        type: "p",
        text: "El caso se convirtió en un asunto internacional. Grupos liberales peruanos, la prensa y gobiernos extranjeros, entre ellos el de Estados Unidos, se interesaron por su suerte. Tras unos ocho meses de prisión, fue liberado el 28 de marzo de 1891. Su experiencia recuerda las palabras de Pablo: «mas la palabra de Dios no está presa» (2 Timoteo 2:9, RV1909). En 1915, la Ley 2193 reformó el artículo 4 y suprimió la prohibición del culto público no católico.",
      },
      {
        type: "p",
        text: "Penzotti siguió sirviendo durante décadas. En 1894 hizo un viaje exploratorio a Centroamérica para la Sociedad Bíblica Americana, fue ordenado en la Iglesia Metodista Episcopal en 1903 y después dirigió la obra bíblica en esa región. Murió en Buenos Aires el 24 de julio de 1925.",
      },
      { type: "h2", text: "Los riesgos del oficio" },
      {
        type: "p",
        text: "La historia de Penzotti no fue excepcional. Los informes de las sociedades bíblicas describen dificultades parecidas en casi todos los países:",
      },
      {
        type: "ul",
        items: [
          "Leyes restrictivas: en varios países la religión católica era oficial y el culto protestante público estaba prohibido o limitado.",
          "Hostilidad social: algunos colportores fueron apedreados, expulsados de pueblos o vieron cómo se quemaban en la plaza las Biblias que habían vendido.",
          "Cárcel y juicios: las detenciones por propaganda religiosa eran frecuentes, aunque a menudo terminaban con la liberación.",
          "Enfermedades: la fiebre amarilla, el cólera y la malaria acechaban en puertos y selvas; Penzotti mismo tuvo que esperar meses en Arica por una cuarentena.",
          "Distancias enormes: semanas de viaje por cordilleras, ríos y desiertos, lejos de sus familias.",
        ],
      },
      {
        type: "p",
        text: "Conviene recordar también que muchos católicos los recibieron con amabilidad, que algunos sacerdotes compraron Biblias para sus parroquias y que las autoridades no siempre actuaron con dureza. La historia no es un relato de buenos y malos, sino de una sociedad que discutía qué lugar debía tener la libertad de conciencia. Para dialogar hoy con respeto, sirve la guía [protestantes y católicos: diferencias clave](/protestantismo/diferencias-entre-protestantes-y-catolicos).",
      },
      { type: "h2", text: "Otros nombres y otros caminos" },
      {
        type: "p",
        text: "Penzotti tuvo maestros y compañeros. El escocés Andrés Milne, agente de la Sociedad Bíblica Americana en el Río de la Plata durante décadas, lo acompañó en algunos de sus primeros viajes. Cientos de colportores latinoamericanos, cuyos nombres casi nadie recuerda, trabajaron en México, Centroamérica, el Caribe y los Andes. En España, el inglés George Borrow había recorrido el país en la década de 1830, como se cuenta en [protestantes en España](/protestantismo/protestantes-en-espana). Muchas de las primeras iglesias evangélicas del continente nacieron en casas donde alguien había comprado un Nuevo Testamento a un colportor.",
      },
      { type: "h2", text: "Qué nos enseñan hoy" },
      {
        type: "p",
        text: "Los colportores vivieron la Gran Comisión de una manera muy concreta: «Id por todo el mundo; predicad el evangelio a toda criatura» (Marcos 16:15, RV1909). Su ejemplo sigue hablando a las iglesias evangélicas de habla hispana:",
      },
      {
        type: "ul",
        items: [
          "Poner la Biblia en manos de las personas sigue siendo una de las formas más fecundas de evangelizar. Hoy puede ser tan sencillo como compartir la [Biblia RV1909](/biblia) en línea.",
          "La libertad religiosa que disfrutamos en muchos países costó cárcel y sacrificios. Vale la pena defenderla para todos, también para quienes no piensan como nosotros.",
          "El trabajo humilde y anónimo tiene un valor eterno ante Dios.",
          "La misión necesita perseverancia; puedes profundizar en ella con el estudio de [la Gran Comisión](/estudio-biblico/la-gran-comision).",
        ],
      },
      {
        type: "p",
        text: "Si quieres saber qué Biblias llevaban los colportores protestantes y cómo se fue revisando su texto, lee [la historia de la Biblia Reina-Valera](/biblia/historia-de-la-biblia-reina-valera).",
      },
    ],
  },
  {
    pillar: "biblia",
    slug: "historia-de-la-biblia-reina-valera",
    title: "Historia de la Biblia Reina-Valera: de 1569 a hoy",
    description:
      "Historia de la Biblia Reina-Valera: la Biblia del Oso de 1569, la revisión de Valera de 1602 y las de 1862, 1909 y 1960. Por qué usamos la RV1909.",
    keywords:
      "historia de la Biblia Reina-Valera, Reina-Valera 1909, Biblia del Oso 1569, revisiones de la Reina-Valera, diferencias entre Reina-Valera 1909 y 1960",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuál es la diferencia entre la Reina-Valera 1909 y la 1960?",
        a: "La 1960 es una revisión de la 1909 que actualizó el vocabulario y la ortografía al castellano de mediados del siglo XX y corrigió algunos pasajes. Ambas pertenecen a la misma tradición. La 1909 es de dominio público; la 1960 está protegida por derechos de autor de las Sociedades Bíblicas.",
      },
      {
        q: "¿Por qué este sitio usa la Reina-Valera 1909?",
        a: "Porque es una revisión fiel de la tradición Reina-Valera y su texto es de dominio público, lo que permite publicarla completa, citarla y compartirla libremente sin restricciones de derechos de autor.",
      },
      {
        q: "¿La Biblia del Oso era una Biblia católica o protestante?",
        a: "Era una traducción protestante hecha por Casiodoro de Reina, exmonje convertido a la Reforma. Incluía los libros deuterocanónicos intercalados en el Antiguo Testamento, como las Biblias de la época, pero sus prólogos y notas reflejan convicciones protestantes.",
      },
      {
        q: "¿Qué versión Reina-Valera es la más usada hoy?",
        a: "La revisión de 1960 es, con mucha diferencia, la más usada en las iglesias evangélicas de habla hispana. La 1909 sigue siendo apreciada por su dominio público y su lenguaje clásico, y otras revisiones, como la de 1995, tienen también sus lectores.",
      },
    ],
    sources: [
      {
        label: "Bridwell Library (SMU) — First Edition of the Bible in Spanish (1569)",
        url: "https://bridwell.omeka.net/exhibits/show/prothrobible/reformation/spanish",
      },
      {
        label: "Anales de Historia Contemporánea (Universidad de Murcia) — Lorenzo Lucena Pedrosa (1807-1881)",
        url: "https://revistas.um.es/analeshc/article/view/56341",
      },
      {
        label: "Bible Gateway — Reina-Valera 1960 (datos de copyright)",
        url: "https://www.biblegateway.com/versions/Reina-Valera-1960-RVR1960-Biblia/",
      },
      { label: "Wikipedia — Reina Valera", url: "https://en.wikipedia.org/wiki/Reina_Valera" },
    ],
    blocks: [
      {
        type: "p",
        text: "La Biblia Reina-Valera es la traducción protestante clásica en lengua española. Nació en 1569, cuando Casiodoro de Reina publicó en Basilea la llamada Biblia del Oso; fue revisada por Cipriano de Valera en Ámsterdam en 1602, y desde entonces ha tenido revisiones importantes en 1862, 1909, 1960 y otras más recientes. En este sitio usamos la revisión de 1909 porque es fiel a esa tradición y su texto es de dominio público. Aquí tienes la historia completa, versión por versión.",
      },
      { type: "h2", text: "1569: la Biblia del Oso" },
      {
        type: "p",
        text: "Casiodoro de Reina, exmonje del monasterio sevillano de San Isidoro del Campo, huyó de la Inquisición en 1557 y trabajó durante más de una década en el exilio para traducir toda la Biblia al castellano desde el hebreo y el griego. La obra se imprimió en Basilea en 1569. Su apodo viene de la marca de impresor de la portada: un oso que intenta alcanzar un panal de miel.",
      },
      {
        type: "p",
        text: "Para el Antiguo Testamento, Reina se apoyó en el texto hebreo, en la traducción latina de Santes Pagnino y en la Biblia de Ferrara, una versión judía al castellano de 1553. Para el Nuevo Testamento usó el griego y aprovechó las traducciones de [Francisco de Enzinas](/protestantismo/francisco-de-enzinas-nuevo-testamento) (1543) y de Juan Pérez de Pineda (1556). Los libros deuterocanónicos aparecían intercalados en el Antiguo Testamento. Su vida se cuenta en la biografía de [Casiodoro de Reina](/protestantismo/casiodoro-de-reina-biografia).",
      },
      { type: "h2", text: "1602: la revisión de Cipriano de Valera" },
      {
        type: "p",
        text: "Cipriano de Valera, compañero de Reina en San Isidoro, dedicó unos veinte años a revisar la traducción y la publicó en Ámsterdam en 1602 como segunda edición. Corrigió el texto cotejándolo con los originales y con otras versiones, y trasladó los libros deuterocanónicos a una sección aparte, entre los dos Testamentos. Desde entonces se habla de la Biblia Reina-Valera. Puedes conocer más en la biografía de [Cipriano de Valera](/protestantismo/cipriano-de-valera-biografia).",
      },
      {
        type: "p",
        text: "Durante los siglos XVII y XVIII, con la Biblia en lengua vulgar prohibida en España, el texto de Reina y Valera sobrevivió sobre todo en ediciones impresas fuera de la península. Su gran difusión llegaría en el siglo XIX, con las sociedades bíblicas.",
      },
      { type: "h2", text: "Las revisiones del siglo XIX" },
      {
        type: "p",
        text: "Con la independencia de las repúblicas americanas y la apertura gradual de España, aumentó la demanda de Biblias en castellano. La lengua había cambiado mucho desde 1602, así que se emprendieron nuevas revisiones:",
      },
      {
        type: "ul",
        items: [
          "1862: revisión preparada por el español Lorenzo Lucena Pedrosa, exiliado en Gibraltar y después profesor en Inglaterra, por encargo de la Sociedad para Promover el Conocimiento Cristiano. Fue reimpresa durante décadas por la Sociedad Bíblica Británica y Extranjera.",
          "1865: otra revisión, asociada a Ángel Herreros de Mora y adoptada por la Sociedad Bíblica Americana como su Biblia española de referencia durante décadas.",
        ],
      },
      {
        type: "p",
        text: "Siguiendo la política de las sociedades bíblicas, que desde la década de 1820 dejaron de imprimir los deuterocanónicos en sus Biblias, estas ediciones ya no los incluían, y además modernizaron la ortografía. Fueron las Biblias que llevaron los [colportores bíblicos en América Latina](/protestantismo/colportores-biblicos-en-america-latina) y las que leyeron las primeras generaciones de evangélicos del continente.",
      },
      { type: "h2", text: "1909: la revisión que usamos en este sitio" },
      {
        type: "p",
        text: "A comienzos del siglo XX, la Sociedad Bíblica Americana y la Sociedad Bíblica Británica y Extranjera promovieron conjuntamente una nueva revisión a partir del texto del siglo XIX. El resultado, conocido como Reina-Valera 1909 o Antigua Versión, se convirtió durante medio siglo en la Biblia común de los evangélicos de habla hispana. Conserva el sabor clásico de Reina, con formas como «vosotros» y algunas grafías antiguas, pero resulta comprensible para cualquier lector actual.",
      },
      { type: "h3", text: "Por qué elegimos la RV1909" },
      {
        type: "ul",
        items: [
          "Es de dominio público: podemos publicarla completa, citarla y compartirla libremente, sin pedir permisos.",
          "Es fiel a la tradición Reina-Valera, la más querida por las iglesias evangélicas de habla hispana.",
          "Su lenguaje, aunque algo antiguo, mantiene la dignidad y la musicalidad que facilitan la memorización.",
          "Permite a los lectores comparar con otras versiones sin perder la familiaridad del texto.",
        ],
      },
      {
        type: "p",
        text: "Por ejemplo, así suena en la 1909 un versículo muy citado: «Lámpara es a mis pies tu palabra, y lumbrera a mi camino» (Salmos 119:105, RV1909). Puedes leer la Biblia completa en la sección [Biblia](/biblia) o empezar por [Juan 3](/biblia/juan/3).",
      },
      { type: "h2", text: "1960 y las revisiones modernas" },
      {
        type: "p",
        text: "En 1960 las Sociedades Bíblicas en América Latina publicaron una nueva revisión, la Reina-Valera 1960, coordinada por un comité de traductores hispanoamericanos con el asesoramiento de expertos como Eugene Nida. Actualizó el vocabulario y la ortografía al castellano de mediados del siglo XX y hoy es, con mucha diferencia, la Biblia más usada en las iglesias evangélicas hispanas. Su texto está protegido por derechos de autor, renovados en 1988 por las Sociedades Bíblicas Unidas, y su nombre es marca registrada. Por esa razón no la citamos en este sitio.",
      },
      {
        type: "p",
        text: "Después vinieron otras revisiones, todas con derechos de autor vigentes:",
      },
      {
        type: "ul",
        items: [
          "Reina-Valera 1977, publicada por la editorial CLIE.",
          "Reina-Valera 1995, de las Sociedades Bíblicas Unidas.",
          "Reina-Valera Contemporánea (2009-2011), de las Sociedades Bíblicas Unidas, con un lenguaje más actual.",
          "Reina-Valera Actualizada (2015), revisión de ámbito bautista.",
          "Varias revisiones independientes impulsadas por grupos que defienden el Texto Recibido.",
        ],
      },
      { type: "h2", text: "Cómo reconocer cada revisión" },
      {
        type: "p",
        text: "Si tienes en casa una Biblia Reina-Valera y no sabes de qué año es, mira la página de créditos, al comienzo del libro. Allí suele figurar el año de la revisión y, en las ediciones modernas, el aviso de derechos de autor. También hay pistas en el propio texto. La 1909 conserva acentos y grafías que hoy ya no se usan, como en Romanos 3:28: «Así que, concluímos ser el hombre justificado por fe sin las obras de la ley» (Romanos 3:28, RV1909). Las revisiones posteriores ajustaron esa ortografía y parte del vocabulario.",
      },
      {
        type: "p",
        text: "Para el estudio personal es útil comparar varias versiones, sin dejar de tener una de referencia. En este sitio puedes leer la 1909 capítulo por capítulo y combinarla con la guía [cómo estudiar un pasaje bíblico](/estudio-biblico/como-estudiar-un-pasaje-biblico). Si encuentras una palabra antigua que no entiendes, un diccionario o una versión moderna te ayudarán a captar el sentido sin perder la belleza del texto clásico.",
      },
      { type: "h2", text: "Debates en torno a las revisiones" },
      {
        type: "p",
        text: "No todas las revisiones han sido recibidas igual. Algunos creyentes prefieren la 1909 o la 1960 por apego a su lenguaje; otros valoran las revisiones recientes por su claridad. También existe un debate técnico sobre el texto griego de base: unos defienden el Texto Recibido, usado por Reina y Valera, y otros prefieren los textos críticos basados en manuscritos más antiguos. En la práctica, las diferencias afectan a un número reducido de pasajes y ninguna doctrina cristiana fundamental depende de ellas. Para profundizar, lee [¿es confiable la Biblia?](/biblia/es-confiable-la-biblia).",
      },
      {
        type: "p",
        text: "Lo importante es que la tradición Reina-Valera ha cumplido la promesa que sus traductores tenían en mente: «Sécase la hierba, cáese la flor: mas la palabra del Dios nuestro permanece para siempre» (Isaías 40:8, RV1909). Para comenzar una lectura ordenada, prueba el [plan de lectura bíblica en un año](/devocionales/plan-de-lectura-biblica-en-un-ano).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "himnos-protestantes-clasicos-en-espanol",
    title: "Himnos protestantes clásicos en español: historia y autores",
    description:
      "Historia de los himnos evangélicos en español: Juan Bautista Cabrera, Pedro Castro, Castillo fuerte es nuestro Dios y himnarios como Himnos de Gloria.",
    keywords:
      "himnos protestantes en español, historia de los himnos evangélicos, Juan Bautista Cabrera himnos, Castillo fuerte es nuestro Dios historia, himnarios evangélicos clásicos",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Quién tradujo «Castillo fuerte es nuestro Dios» al español?",
        a: "La versión más cantada en las iglesias hispanas es la del español Juan Bautista Cabrera (1837-1916), exsacerdote católico que llegó a ser obispo de la Iglesia Española Reformada Episcopal. El original alemán es de Martín Lutero y se inspira en el Salmo 46.",
      },
      {
        q: "¿Puedo proyectar himnos antiguos en mi iglesia sin pedir permiso?",
        a: "Los textos cuyos autores y traductores murieron hace muchas décadas suelen estar en dominio público, pero conviene comprobar cada caso, porque muchas traducciones y arreglos del siglo XX tienen derechos vigentes. Las bases de datos de himnos indican el estado de cada texto y las iglesias pueden obtener licencias colectivas.",
      },
      {
        q: "¿Qué himnarios evangélicos en español son los más conocidos?",
        a: "Entre los más difundidos están Himnos de Gloria, preparado por Henry C. Ball en la década de 1920, su ampliación Himnos de Gloria y Triunfo, de Editorial Vida, y el Himnario Bautista de 1978. Cada denominación ha tenido además sus propios himnarios.",
      },
    ],
    sources: [
      { label: "Hymnary.org — Castillo fuerte es nuestro Dios (Juan Bautista Cabrera)", url: "https://hymnary.org/text/castillo_fuerte_es_nuestro_dios" },
      { label: "Hymnary.org — Pedro Castro (1840-1887)", url: "https://hymnary.org/person/Castro_Pedro1840" },
      { label: "Hymnary.org — Himnos de Gloria (H. C. Ball)", url: "https://hymnary.org/hymnal/HdG1949" },
      { label: "Hymnary.org — Thomas M. Westrup (1837-1909)", url: "https://hymnary.org/person/Westrup_TM" },
    ],
    blocks: [
      {
        type: "p",
        text: "Los himnos protestantes en español nacieron en el siglo XIX, cuando pastores españoles y latinoamericanos empezaron a traducir los grandes himnos de la Reforma y del avivamiento y a escribir otros propios. Juan Bautista Cabrera dio al mundo hispano su versión de «Castillo fuerte es nuestro Dios», Pedro Castro escribió decenas de cantos para las nuevas iglesias de España, y en América himnarios como Himnos de Gloria llevaron esa herencia a millones de creyentes. Este artículo recorre esa historia, presenta a sus autores y explica por qué estos himnos siguen alimentando la fe.",
      },
      { type: "h2", text: "Una iglesia que canta la Palabra" },
      {
        type: "p",
        text: "La Reforma del siglo XVI devolvió el canto a toda la congregación. Lutero escribió himnos en alemán para que el pueblo cantara la doctrina, y Calvino promovió los salmos métricos en francés. Detrás estaba una instrucción bíblica: «La palabra de Cristo habite en vosotros en abundancia en toda sabiduría, enseñándoos y exhortándoos los unos a los otros con salmos é himnos y canciones espirituales, con gracia cantando en vuestros corazones al Señor» (Colosenses 3:16, RV1909).",
      },
      {
        type: "p",
        text: "En el mundo hispano, sin embargo, la represión del siglo XVI, que se cuenta en [reformistas de Sevilla y Valladolid](/protestantismo/reformistas-de-sevilla-y-valladolid), impidió que surgiera una tradición de canto evangélico. Hubo que esperar al siglo XIX, con la llegada de la libertad religiosa en algunos países y el trabajo de las sociedades bíblicas y las misiones, para que las congregaciones evangélicas de habla hispana tuvieran sus propios himnarios.",
      },
      { type: "h2", text: "Los pioneros del siglo XIX" },
      { type: "h3", text: "Juan Bautista Cabrera (1837-1916)" },
      {
        type: "p",
        text: "Nació en Benisa, en la provincia de Alicante, el 23 de abril de 1837. Estudió en el seminario de Valencia, donde aprendió hebreo y griego, y fue ordenado sacerdote católico. En 1863, en medio de dificultades por sus convicciones, se trasladó a Gibraltar, donde abrazó la fe evangélica. Tras la revolución de 1868 regresó a España, pastoreó congregaciones reformadas y organizó la Iglesia Española Reformada Episcopal, de la que fue consagrado obispo en 1894.",
      },
      {
        type: "p",
        text: "Cabrera fue también un gran poeta y traductor de himnos. Su obra más conocida es la versión castellana del himno de Lutero «Ein feste Burg ist unser Gott», inspirado en el Salmo 46. Su texto, hoy de dominio público, comienza así: «Castillo fuerte es nuestro Dios, / defensa y buen escudo». Es probablemente el himno de la Reforma más cantado en las iglesias hispanas, sobre todo en torno al [día de la Reforma, el 31 de octubre](/protestantismo/dia-de-la-reforma-31-de-octubre).",
      },
      { type: "h3", text: "Pedro Castro (1840-1887)" },
      {
        type: "p",
        text: "Pedro Castro Iriarte se convirtió siendo joven mientras trabajaba en una imprenta de Madrid. Fue pastor y organizó iglesias en Valladolid y Madrid, y escribió prosa, poesía y cuentos para niños. Las bases de datos de himnología le atribuyen unos cuarenta y cinco textos, entre originales y traducciones. Varios aparecen todavía en himnarios evangélicos, como «Santa Biblia para mí», que tradujo, un canto de gratitud por la Escritura, y «Ven a Cristo, ven ahora», una invitación evangelística.",
      },
      { type: "h3", text: "Tomás M. Westrup (1837-1909)" },
      {
        type: "p",
        text: "De origen inglés, Westrup llegó a México con su familia a los quince años. Allí se convirtió en uno de los traductores de himnos más prolíficos del mundo hispano, con más de ciento setenta textos registrados. Junto con su hijo Enrique publicó un himnario en tres volúmenes. Muchos de los himnos traducidos del inglés que se cantan en México y Centroamérica pasaron por sus manos.",
      },
      { type: "h2", text: "Himnos traducidos de la Reforma y del avivamiento" },
      {
        type: "p",
        text: "Buena parte del repertorio clásico en español procede de traducciones. Los himnarios del siglo XIX y comienzos del XX incorporaron:",
      },
      {
        type: "ul",
        items: [
          "Himnos de la Reforma: además de «Castillo fuerte», salmos métricos y corales luteranos.",
          "Himnos ingleses del siglo XVIII: textos de Isaac Watts y de Carlos Wesley, centrados en la cruz, la gracia y la santidad, muy apreciados en la [tradición metodista y wesleyana](/protestantismo/tradicion-metodista-wesleyana).",
          "Cantos del avivamiento estadounidense del siglo XIX: himnos de Fanny Crosby y otros autores, de melodías sencillas y tono personal, ideales para la evangelización.",
          "Himnos escritos directamente en español por autores latinoamericanos y españoles, que fueron ganando espacio a lo largo del siglo XX.",
        ],
      },
      {
        type: "p",
        text: "Muchas de esas traducciones son de dominio público, pero no todas. Cuando un himno fue traducido o arreglado en el siglo XX, sus derechos pueden seguir vigentes. Por eso en este artículo describimos los himnos sin reproducir sus letras.",
      },
      { type: "h2", text: "Los grandes himnarios" },
      {
        type: "p",
        text: "En el siglo XX cada familia evangélica fue creando sus colecciones. Algunas se volvieron casi universales:",
      },
      {
        type: "ul",
        items: [
          "Himnos de Gloria: preparado por el misionero pentecostal Henry C. Ball, cuyos derechos más antiguos datan de 1921. Se difundió ampliamente entre las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) y otras iglesias pentecostales.",
          "Himnos de Gloria y Triunfo: la ampliación publicada por Editorial Vida, presente durante décadas en innumerables congregaciones.",
          "Himnario Bautista (1978): la colección de referencia en muchas iglesias bautistas de habla hispana.",
          "Himnarios denominacionales de metodistas, presbiterianos, luteranos, menonitas y otras iglesias, a menudo con himnos propios de cada país.",
        ],
      },
      { type: "h2", text: "Autores latinoamericanos del siglo XX" },
      {
        type: "p",
        text: "A medida que las iglesias evangélicas crecieron en América Latina, aparecieron himnólogos nacidos en el continente. En México, el pastor metodista Vicente Mendoza escribió y tradujo himnos que se siguen cantando en muchas denominaciones. En otros países, poetas y músicos evangélicos compusieron cantos con ritmos y giros propios de su tierra, desde la música andina hasta el bolero o los aires caribeños. Muchos de esos textos todavía tienen derechos vigentes, así que conviene consultar a las editoriales antes de reproducirlos.",
      },
      {
        type: "p",
        text: "Este proceso cambió la manera de cantar. Los himnos traducidos del inglés o del alemán siguieron presentes, pero las congregaciones empezaron a alabar también con palabras y melodías nacidas en su propia cultura. La guía sobre la [tradición pentecostal](/protestantismo/iglesia-pentecostal-explicada) muestra cómo esa creatividad musical se volvió una seña de identidad del protestantismo latinoamericano.",
      },
      { type: "h2", text: "Por qué siguen importando" },
      {
        type: "p",
        text: "En muchas iglesias los himnos clásicos conviven hoy con cantos contemporáneos. No se trata de enfrentar estilos, sino de valorar lo que los himnos aportan: letras ricas en doctrina, memoria compartida entre generaciones y una manera de aprender teología cantando. Como dice el salmista: «Cantad a Jehová canción nueva; cantad a Jehová, toda la tierra» (Salmos 96:1, RV1909). La iglesia necesita cantos nuevos y también los que la han acompañado durante siglos.",
      },
      {
        type: "ul",
        items: [
          "Elige himnos cuya letra exprese con claridad el evangelio, y explica brevemente su historia antes de cantarlos.",
          "Usa himnos en el culto familiar; la guía de [vida familiar cristiana](/vida-cristiana/vida-familiar-cristiana) ofrece ideas para el hogar.",
          "Respeta los derechos de autor: usa textos de dominio público o con licencia para proyectarlos o imprimirlos.",
          "Lee los salmos que inspiraron muchos himnos, como el [Salmo 46](/biblia/salmos/46), detrás de «Castillo fuerte».",
        ],
      },
      {
        type: "p",
        text: "La historia del canto evangélico en español es parte de la misma herencia que nos dio la Biblia en nuestra lengua, como cuenta [la historia de la Biblia Reina-Valera](/biblia/historia-de-la-biblia-reina-valera). Cantar estos himnos es unirse a generaciones de creyentes que alabaron a Dios en español, a veces en medio de la persecución.",
      },
    ],
  },
];
