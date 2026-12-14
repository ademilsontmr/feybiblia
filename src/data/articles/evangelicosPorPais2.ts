import type { ProtestantArticle } from "../articleTypes";

/**
 * Evangelical/Protestant history by country (Central America and the Caribbean, part 2).
 * Published 2026-11-29. Figures cite source and year in the text.
 */
export const evangelicosPorPais2Articles: ProtestantArticle[] = [
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-nicaragua-historia",
    title: "Evangélicos en Nicaragua: historia, moravos y situación actual",
    description:
      "Evangélicos en Nicaragua: los moravos de Bluefields desde 1849, las misiones del Pacífico, el auge pentecostal, CEPAD, cifras y la libertad religiosa hoy.",
    keywords:
      "evangélicos en Nicaragua, historia de la iglesia evangélica en Nicaragua, Iglesia Morava en Nicaragua, porcentaje de evangélicos en Nicaragua, libertad religiosa en Nicaragua",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuándo llegaron los primeros protestantes a Nicaragua?",
        a: "Hubo intentos anglicanos en la década de 1760 y un breve esfuerzo metodista en Bluefields en la de 1830, pero la obra estable comenzó con la Iglesia Morava, cuyos misioneros llegaron a Bluefields en marzo de 1849 desde Jamaica.",
      },
      {
        q: "¿Qué porcentaje de nicaragüenses es evangélico?",
        a: "El censo de 2005 registró cerca de un 22 % de evangélicos. La encuesta de Pew Research de 2013-2014 encontró un 40 % de protestantes, y una encuesta de CID-Gallup de septiembre de 2022, citada por el Departamento de Estado de EE. UU., un 38 % de evangélicos frente a un 41 % de católicos.",
      },
      {
        q: "¿Qué es CEPAD?",
        a: "Es una organización evangélica interdenominacional fundada en diciembre de 1972 por el médico bautista Gustavo Parajón para atender a las víctimas del terremoto de Managua. Después amplió su trabajo al desarrollo rural y, en los años ochenta, a la mediación por la paz.",
      },
      {
        q: "¿Hay libertad religiosa en Nicaragua?",
        a: "La Constitución la reconoce, pero informes del Departamento de Estado de EE. UU. y de la USCIRF documentan desde 2018 cierres de organizaciones religiosas, encarcelamiento de pastores y exilio de líderes, tanto católicos como evangélicos. El gobierno atribuye muchos cierres a incumplimientos administrativos.",
      },
    ],
    sources: [
      {
        label: "PROLADES — An Historical Profile of Religion in Nicaragua (Clifton L. Holland)",
        url: "https://ranchocolibri.net/prolades/cra/regions/cam/nic/nicaragua.html",
      },
      {
        label: "Departamento de Estado de EE. UU. — 2023 Report on International Religious Freedom: Nicaragua (vía ecoi.net)",
        url: "https://www.ecoi.net/en/document/2111931.html",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Los evangélicos son hoy casi cuatro de cada diez nicaragüenses: una encuesta de CID-Gallup de septiembre de 2022, citada por el Departamento de Estado de EE. UU., los situó en un 38 %, frente a un 41 % de católicos. Esa presencia tiene dos raíces muy distintas. Una nació en 1849 en Bluefields, en la costa caribeña, con la Iglesia Morava entre miskitos y creoles. La otra creció en el Pacífico hispanohablante durante el siglo XX, impulsada por misiones y, sobre todo, por el pentecostalismo. Aquí tienes esa historia, las cifras con sus fuentes, la difícil situación de la libertad religiosa desde 2018 y algunas pautas para encontrar una iglesia sana.",
      },
      { type: "h2", text: "La costa caribeña y la Iglesia Morava" },
      {
        type: "p",
        text: "Durante siglos, la Costa de Mosquitos tuvo más contacto con Jamaica y con Gran Bretaña que con Managua. Según PROLADES, hubo esfuerzos anglicanos en la década de 1760 y un intento metodista débil en Bluefields hacia 1830. El cambio decisivo vino de la [Iglesia Morava](/protestantismo/iglesia-morava-unitas-fratrum): en 1847 los misioneros Heinrich Pfeiffer y Abraham Reinke hicieron un viaje de exploración desde Jamaica, y el 14 de marzo de 1849 comenzó la misión estable en Bluefields, con Pfeiffer, Kandler y Eugene Lundberg entre sus fundadores.",
      },
      {
        type: "p",
        text: "Los primeros años fueron lentos y la obra se concentró en la población creole de habla inglesa. Todo cambió con el llamado Gran Despertar de 1881-1882: un avivamiento que, según los informes de los propios misioneros recogidos por los historiadores Karl Offen y Terry Rugeley, se extendió por toda la Reserva Mosquitia y duplicó con creces la membresía. Desde entonces la Iglesia Morava es la iglesia mayoritaria en muchas comunidades miskitas, y todavía hoy está concentrada en las dos regiones autónomas del Caribe. En 1904 llegaron también los adventistas, primero entre los creoles de la costa.",
      },
      { type: "h2", text: "El Pacífico hispanohablante (1900-1950)" },
      {
        type: "p",
        text: "La revolución liberal de José Santos Zelaya incorporó en la Constitución de 1893 la separación entre la Iglesia y el Estado, y en 1894 la Mosquitia quedó integrada en la república. Ese marco abrió la puerta a misiones en español. En 1900 llegó la Misión Centroamericana; en 1910, pentecostales independientes encabezados por Edward Barnes; y en 1912, Bruno Schoneich, cuyo trabajo retomaron después las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas), presentes desde 1919 según PROLADES.",
      },
      {
        type: "p",
        text: "En 1917 llegaron los bautistas del norte de Estados Unidos. Ese año se organizó la Primera Iglesia Bautista de Managua y la enfermera misionera Eleanor Blackmore fundó la escuela que hoy es el Colegio Bautista de Managua. La Convención Bautista de Nicaragua se constituyó formalmente en 1937 y es una de las denominaciones históricas más influyentes del país; puedes leer sobre esa familia en [la tradición bautista](/protestantismo/iglesia-bautista-explicada). Aun así, el peso seguía en el Caribe: PROLADES calcula que en 1936 unas tres cuartas partes de los miembros protestantes eran indígenas y creoles de la costa atlántica.",
      },
      { type: "h2", text: "Terremoto, revolución y auge pentecostal" },
      {
        type: "p",
        text: "La segunda mitad del siglo XX invirtió ese mapa. En 1965 había 26 denominaciones protestantes; hacia 1980, al menos 72, con unas 1,500 congregaciones, y el 70 % de los miembros vivía ya en el Pacífico y el centro del país. Los pentecostales sumaban en 1980 el 45 % de todos los protestantes. El crecimiento fue obra de pastores nicaragüenses, de la [Iglesia de Dios (Cleveland)](/protestantismo/iglesia-de-dios-cleveland-explicada), de las Asambleas de Dios y de muchas iglesias autóctonas, más que de misioneros extranjeros.",
      },
      {
        type: "p",
        text: "El terremoto que destruyó Managua en diciembre de 1972 marcó a las iglesias. El médico bautista Gustavo Parajón convocó a las denominaciones para formar CEPAD, un comité evangélico de ayuda y desarrollo que en cuatro días ya repartía auxilio y se convirtió en un modelo de cooperación entre iglesias. Durante la revolución sandinista y la guerra de los años ochenta, las iglesias evangélicas quedaron divididas entre quienes apoyaban al gobierno y quienes lo criticaban; CEPAD trabajó en desarrollo rural y en 1987 Parajón fue nombrado miembro de la comisión nacional de paz creada para poner fin al conflicto.",
      },
      { type: "h2", text: "Los evangélicos en Nicaragua en cifras" },
      {
        type: "ul",
        items: [
          "Censo de 1995 (según PROLADES): 534,284 protestantes, el 12,2 % de la población.",
          "Censo de 2005 (INIDE, citado por el Departamento de Estado): 59 % católicos y cerca de 22 % evangélicos.",
          "Pew Research (2013-2014): 50 % católicos, 40 % protestantes, 7 % sin afiliación.",
          "Borge y Asociados (2019): 43 % católicos y 41 % evangélicos.",
          "CID-Gallup (septiembre de 2022): 41 % católicos y 38 % evangélicos.",
        ],
      },
      {
        type: "p",
        text: "Las encuestas no coinciden del todo, y en un contexto de temor político conviene leerlas con cautela. Además, Nicaragua no aparece entre los países del informe de Latinobarómetro sobre religión de 2026 que ha difundido la prensa, así que no hay datos comparables más recientes. La tendencia, sin embargo, es clara: en tres décadas el protestantismo pasó de ser una minoría concentrada en el Caribe a representar a una parte muy grande de la población nacional.",
      },
      { type: "h2", text: "Iglesia y Estado desde 2018" },
      {
        type: "p",
        text: "A partir de las protestas de 2018, las relaciones entre el gobierno y las iglesias se deterioraron. El informe de libertad religiosa de 2023 del Departamento de Estado de EE. UU. señala que en la primera mitad de ese año al menos 315 organizaciones religiosas sin fines de lucro perdieron su permiso de operación, 233 de ellas evangélicas. En diciembre de 2023 la policía detuvo a once colaboradores del ministerio Puerta de la Montaña (Mountain Gateway), entre ellos nueve pastores; en marzo de 2024 fueron condenados a penas de entre 12 y 15 años por lavado de dinero, cargos que el ministerio negó. El 5 de septiembre de 2024 fueron excarcelados y trasladados a Guatemala dentro de un grupo de 135 presos políticos cuya liberación gestionó Estados Unidos.",
      },
      {
        type: "p",
        text: "El 29 de agosto de 2024 el Ministerio del Interior publicó otra lista de 169 organizaciones canceladas, 92 de ellas religiosas; según la prensa bautista estadounidense, entre las afectadas había entidades de la Iglesia Morava, la Iglesia Episcopal y la Iglesia Cristiana Reformada. El gobierno sostiene que los cierres responden a la falta de informes financieros; organizaciones como CSW y la USCIRF los consideran represión. Al mismo tiempo, el Departamento de Estado menciona una federación de iglesias evangélicas cercana al gobierno. Para el creyente, el llamado bíblico es orar y acompañar: «Acordaos de los presos, como presos juntamente con ellos» (Hebreos 13:3, RV1909).",
      },
      { type: "h2", text: "Desafíos de la iglesia nicaragüense" },
      {
        type: "ul",
        items: [
          "Mantener la vida congregacional con menos recursos legales, sin cuentas bancarias ni personería jurídica en muchos casos.",
          "Cuidar a pastores exiliados y a las familias que se quedan.",
          "Preservar la unidad entre iglesias con posturas políticas distintas, sin convertir el púlpito en tribuna partidaria.",
          "Formar líderes en el Caribe miskito y creole, con su lengua y su cultura.",
          "Discipular a una generación marcada por la migración hacia Costa Rica y Estados Unidos.",
        ],
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Nicaragua" },
      {
        type: "ul",
        items: [
          "Averigua si la congregación pertenece a una denominación reconocida (morava, bautista, Asambleas de Dios, Iglesia de Dios u otra) y cómo rinde cuentas su pastor.",
          "Fíjate en que la predicación abra la Biblia y explique el texto, no solo que motive.",
          "Valora a las iglesias que cuidan a los presos, a los enfermos y a las familias divididas por la migración.",
          "Desconfía de quien pida dinero con promesas de prosperidad o use la fe como plataforma política.",
          "Si emigraste, busca pronto una comunidad hispana en tu nuevo país.",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios. Si quieres comparar con países vecinos, lee [evangélicos en Honduras](/protestantismo/evangelicos-en-honduras-historia), [evangélicos en Costa Rica](/protestantismo/evangelicos-en-costa-rica-historia) y, si tu familia vive en el norte, [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-costa-rica-historia",
    title: "Evangélicos en Costa Rica: historia, Limón y crecimiento",
    description:
      "Evangélicos en Costa Rica: la iglesia de 1865, los bautistas antillanos de Limón, la Misión Latinoamericana, el auge pentecostal y las cifras más recientes.",
    keywords:
      "evangélicos en Costa Rica, historia del protestantismo en Costa Rica, iglesias evangélicas en Limón, porcentaje de evangélicos en Costa Rica, Alianza Evangélica Costarricense",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuál fue la primera iglesia protestante de Costa Rica?",
        a: "Según la cronología de PROLADES, la Iglesia del Buen Pastor (Church of the Good Shepherd), fundada en San José en 1865 para servir a residentes extranjeros. En 1896 se afilió a la Iglesia Anglicana.",
      },
      {
        q: "¿Cuántos evangélicos hay en Costa Rica?",
        a: "La encuesta del IDESPO de la Universidad Nacional, publicada en febrero de 2025, encontró un 30,8 % de evangélicos y un 49,8 % de católicos. Entre los jóvenes de 18 a 24 años, los evangélicos (41 %) ya superan a los católicos (35 %).",
      },
      {
        q: "¿Costa Rica tiene religión oficial?",
        a: "Sí. El artículo 75 de la Constitución declara la religión católica como la del Estado, aunque garantiza el libre ejercicio de otros cultos que no se opongan a la moral universal ni a las buenas costumbres.",
      },
      {
        q: "¿Qué es la Federación Alianza Evangélica Costarricense?",
        a: "Es la principal entidad que agrupa a iglesias y asociaciones evangélicas del país. Celebró su 75 aniversario en 2025, lo que sitúa su fundación en 1950.",
      },
    ],
    sources: [
      {
        label: "PROLADES — Cronología de agencias misioneras y denominaciones protestantes en Costa Rica (C. L. Holland)",
        url: "https://www.ranchocolibri.net/prolades/cri-estudio-nacional-2014-final/cri_cronologia_1845-2010.pdf",
      },
      {
        label: "Semanario Universidad — Jóvenes evangélicos ya superan a los católicos, según estudio de la UNA (2025)",
        url: "https://semanariouniversidad.com/pais/jovenes-evangelicos-ya-superan-a-los-catolicos-segun-estudio-de-la-una/",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Casi uno de cada tres costarricenses se identifica hoy como evangélico: un 30,8 %, según la encuesta del Instituto de Estudios Sociales en Población (IDESPO) de la Universidad Nacional publicada en 2025. Es un crecimiento notable en un país cuya Constitución todavía declara católico al Estado. La historia comienza con extranjeros en San José en 1865 y con trabajadores antillanos en Limón, sigue con misiones que hicieron de San José un centro de formación teológica para toda América Latina y desemboca en un fuerte crecimiento pentecostal. Esta guía la recorre y te da pistas para encontrar una iglesia sana.",
      },
      { type: "h2", text: "Extranjeros en San José (1848-1865)" },
      {
        type: "p",
        text: "Los primeros protestantes en Costa Rica fueron comerciantes, cafetaleros y técnicos ingleses, alemanes y estadounidenses. La cronología de PROLADES registra visitas de agentes de la Sociedad Bíblica Británica y Extranjera en 1845 y reuniones de una iglesia unida en casas desde 1848. En 1865 se fundó en San José la Iglesia del Buen Pastor, la primera iglesia protestante del país, para servir a esa comunidad extranjera; en 1896 se afilió a la Iglesia Anglicana. Durante décadas fue una iglesia de inmigrantes, sin trabajo en español.",
      },
      { type: "h2", text: "Limón: la raíz afrocaribeña" },
      {
        type: "p",
        text: "La segunda raíz llegó con los miles de trabajadores jamaicanos y de otras islas del Caribe que construyeron el ferrocarril al Atlántico y trabajaron en las bananeras. Ellos trajeron su fe. En 1887 llegó a Limón la Sociedad Misionera Bautista de Jamaica y América Central, y la iglesia bautista de Limón quedó constituida formalmente en diciembre de 1888. Siguieron la Iglesia Metodista Wesleyana en 1894, la Iglesia Anglicana en 1896, los adventistas en 1903 y el Ejército de Salvación en 1907, todos entre la población antillana de habla inglesa.",
      },
      {
        type: "p",
        text: "Estas congregaciones, con himnos en inglés, escuelas dominicales y una ética de trabajo y ahorro, fueron durante mucho tiempo el corazón del protestantismo costarricense. Sus raíces están en la [tradición metodista](/protestantismo/tradicion-metodista-wesleyana), la [tradición anglicana](/protestantismo/iglesia-anglicana-episcopal) y la [tradición bautista](/protestantismo/iglesia-bautista-explicada). Hoy muchas iglesias de Limón celebran cultos bilingües y siguen siendo un espacio de identidad para la comunidad afrocostarricense.",
      },
      { type: "h2", text: "Misiones en español y un centro regional" },
      {
        type: "p",
        text: "En 1891 la Misión Centroamericana comenzó en Limón y después se extendió al Valle Central entre la población hispanohablante; sus iglesias formaron en 1948 la Asociación de Iglesias Evangélicas Centroamericanas. La Iglesia Metodista Episcopal fue la primera denominación protestante fundada en el Valle Central, en las primeras décadas del siglo XX. En 1921 Harry y Susan Strachan fundaron la Campaña de Evangelización Latinoamericana, más tarde Misión Latinoamericana, con sede en San José; en 1945 sus iglesias se organizaron como Asociación de Iglesias Bíblicas Costarricenses.",
      },
      {
        type: "p",
        text: "La obra de los Strachan dio a Costa Rica un papel regional: en 1923 nació el Instituto Bíblico que con el tiempo se convirtió en el Seminario Bíblico Latinoamericano y hoy es la Universidad Bíblica Latinoamericana, donde se formaron pastores de todo el continente. Esa vocación por enseñar recuerda el encargo de Pablo: «esto encarga a los hombres fieles que serán idóneos para enseñar también a otros» (2 Timoteo 2:2, RV1909).",
      },
      { type: "h2", text: "El crecimiento pentecostal" },
      {
        type: "p",
        text: "El pentecostalismo llegó temprano pero creció tarde. En 1918 James Hare y su esposa, misioneros independientes de santidad pentecostal, trabajaron unos meses en Cartago, y volvieron en 1926. La [Iglesia de Dios (Cleveland)](/protestantismo/iglesia-de-dios-cleveland-explicada) empezó en Limón en 1937 y en el Valle Central en 1950. Las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) llegaron en 1942, la Iglesia de Dios Pentecostal Misión Internacional, desde Puerto Rico, en 1945, y la [Iglesia Cuadrangular](/protestantismo/iglesia-cuadrangular-explicada) en 1954. Los bautistas del sur apoyaron desde 1943 la Convención Bautista de Costa Rica.",
      },
      {
        type: "p",
        text: "A partir de los años setenta, el crecimiento se aceleró con iglesias pentecostales y [neopentecostales](/protestantismo/neopentecostalismo-explicado), muchas de ellas independientes, con alabanza contemporánea y fuerte presencia en radio y televisión. PROLADES, que en 1974 hizo el primer estudio nacional del crecimiento protestante, documentó en sus estudios posteriores la multiplicación de denominaciones y congregaciones.",
      },
      {
        type: "p",
        text: "La lista de llegadas de esas décadas muestra la variedad del pentecostalismo costarricense: la Iglesia Pentecostés de Santidad Internacional con el misionero John Parker en 1951, la Iglesia de Dios de la Profecía en 1960, la Asamblea Apostólica de la Fe en Cristo Jesús, nacida entre hispanos de California, en 1963, y el Movimiento Misionero Mundial, de origen puertorriqueño, en 1964. Cada una trajo su propio estilo de culto y de gobierno eclesiástico, y muchas congregaciones locales terminaron formando asociaciones nacionales propias.",
      },
      { type: "h3", text: "Otras familias protestantes" },
      {
        type: "p",
        text: "No todo el crecimiento fue pentecostal. En 1950 unos 30 [cuáqueros](/protestantismo/cuaqueros-sociedad-de-los-amigos) de Fairhope, Alabama, se establecieron en las montañas de Puntarenas y fundaron la colonia agrícola de Monteverde. En 1958 la Iglesia Morava llegó desde Nicaragua, en 1964 se formó una asociación de iglesias luteranas para Costa Rica y Panamá, en 1965 llegó la Iglesia del Nazareno y desde 1967 se reunieron asambleas de los Hermanos, conocidas como Salas Evangélicas. Esa diversidad explica por qué el mundo evangélico costarricense es amplio y, a veces, difícil de coordinar.",
      },
      { type: "h2", text: "Cifras y vida pública" },
      {
        type: "ul",
        items: [
          "Pew Research (2013-2014): 62 % católicos, 25 % protestantes, 9 % sin afiliación.",
          "IDESPO-UNA (encuesta publicada en febrero de 2025): 49,8 % católicos, 30,8 % evangélicos, 16 % creyentes sin religión.",
          "En la misma encuesta, entre jóvenes de 18 a 24 años, 41 % evangélicos frente a 35 % católicos.",
          "Latinobarómetro (informe de 2026): 54 % de católicos en Costa Rica.",
        ],
      },
      {
        type: "p",
        text: "La Federación Alianza Evangélica Costarricense, que celebró en 2025 sus 75 años, reúne a buena parte de las asociaciones y denominaciones. El artículo 75 de la Constitución mantiene la confesionalidad católica del Estado, lo que genera debates sobre la igualdad de trato a las demás iglesias. Los evangélicos también han ganado peso electoral: en 2018 un candidato evangélico llegó a la segunda vuelta presidencial, y en enero de ese año el Tribunal Supremo de Elecciones reprendió tanto a la Conferencia Episcopal como a la Alianza Evangélica por mezclar mensajes religiosos y electorales. La propia Alianza afirma que su papel es pastoral y no partidario.",
      },
      { type: "h2", text: "Desafíos de la iglesia costarricense" },
      {
        type: "ul",
        items: [
          "Retener a los jóvenes que crecen en iglesias evangélicas y darles formación bíblica sólida.",
          "Responder al aumento de personas que creen en Dios pero no pertenecen a ninguna iglesia.",
          "Cuidar la integridad de líderes y ministerios ante la tentación del espectáculo o la política.",
          "Acoger a los migrantes nicaragüenses, que son una parte importante de muchas congregaciones.",
          "Valorar la herencia afrocaribeña de Limón como parte de la historia común.",
        ],
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Costa Rica" },
      {
        type: "ul",
        items: [
          "Pregunta si la iglesia está afiliada a una asociación o denominación y quién supervisa al pastor.",
          "Escucha varias predicaciones: deben explicar la Escritura y llevarte a Cristo, no solo inspirarte.",
          "Busca grupos pequeños, discipulado y espacios donde puedas hacer preguntas.",
          "Observa cómo maneja la iglesia el dinero y si informa con transparencia a sus miembros.",
          "Si vives en Limón o en el Caribe, considera también las iglesias históricas bilingües.",
        ],
      },
      {
        type: "p",
        text: "Puedes profundizar en [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica). Para comparar con la región, lee [evangélicos en Nicaragua](/protestantismo/evangelicos-en-nicaragua-historia), [evangélicos en Panamá](/protestantismo/evangelicos-en-panama-historia) y [evangélicos en Guatemala](/protestantismo/evangelicos-en-guatemala-historia).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-republica-dominicana-historia",
    title: "Evangélicos en República Dominicana: historia y presente",
    description:
      "Evangélicos en República Dominicana: los inmigrantes de 1824, la Iglesia Evangélica Dominicana, el auge pentecostal, cifras de 2026 y cómo elegir iglesia.",
    keywords:
      "evangélicos en República Dominicana, historia de la iglesia evangélica dominicana, protestantismo en República Dominicana, porcentaje de evangélicos en República Dominicana, iglesias evangélicas dominicanas",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cómo llegó el protestantismo a República Dominicana?",
        a: "En 1824, durante el gobierno haitiano de Jean-Pierre Boyer, llegaron unos 6,000 afroamericanos libertos de Estados Unidos, muchos de ellos protestantes, que se asentaron en Samaná, Puerto Plata y Santo Domingo. Entre ellos había ministros de la Iglesia Metodista Episcopal Africana.",
      },
      {
        q: "¿Qué porcentaje de dominicanos es evangélico?",
        a: "Según el informe de Latinobarómetro sobre religión publicado en noviembre de 2026, el 31 % de los dominicanos se identifica como evangélico, el 45 % como católico y el 20 % dice no tener religión. Pew Research había encontrado en 2013-2014 un 23 % de protestantes.",
      },
      {
        q: "¿Qué es la Iglesia Evangélica Dominicana?",
        a: "Es una iglesia unida nacida de la cooperación de presbiterianos, metodistas y Hermanos Unidos durante la ocupación estadounidense. La fecha más citada de fundación es 1922; más tarde se le unieron los metodistas wesleyanos y los moravos.",
      },
    ],
    sources: [
      {
        label: "PROLADES — A Chronology of Protestant Beginnings: Dominican Republic (Platt y Holland)",
        url: "https://www.ranchocolibri.net/prolades/encyclopedia/historical/drp-chron.pdf",
      },
      {
        label: "Diario Libre — Composición religiosa en RD muestra aumento de evangélicos (2026)",
        url: "https://www.diariolibre.com/actualidad/nacional/2026/11/12/composicion-religiosa-en-rd-muestra-aumento-de-evangelicos/3718641",
      },
      {
        label: "Departamento de Estado de EE. UU. — 2023 Report on International Religious Freedom: Dominican Republic (vía ecoi.net)",
        url: "https://www.ecoi.net/en/document/2111854.html",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "En República Dominicana, casi uno de cada tres adultos se identifica hoy como evangélico: un 31 %, según el informe de Latinobarómetro sobre religión publicado en noviembre de 2026, frente a un 45 % de católicos y un 20 % sin religión. Es uno de los cambios religiosos más rápidos del Caribe. La historia empieza en 1824 con inmigrantes afroamericanos en Samaná y Puerto Plata, pasa por las misiones de la época de la ocupación estadounidense y se acelera con el pentecostalismo dominicano y puertorriqueño. Aquí la encontrarás resumida, junto con el marco legal actual y consejos para elegir iglesia.",
      },
      { type: "h2", text: "Samaná y Puerto Plata: los primeros protestantes" },
      {
        type: "p",
        text: "Hubo contactos protestantes desde el siglo XVI: según la cronología de Daryl Platt y Clifton Holland, en 1601 las autoridades eclesiásticas quemaron en público unas 300 Biblias de origen protestante. Pero la presencia estable llegó en 1824, cuando toda la isla estaba bajo gobierno haitiano. Por invitación del presidente Jean-Pierre Boyer llegaron unos 6,000 afroamericanos libertos de Estados Unidos, entre ellos dos ministros ordenados de la Iglesia Metodista Episcopal Africana. Se asentaron en Samaná, Puerto Plata y Santo Domingo, y allí se celebraron los primeros cultos protestantes del país.",
      },
      {
        type: "p",
        text: "En 1834 los metodistas británicos enviaron a John Tindall a Puerto Plata, y ese mismo año llegaron bautistas de habla inglesa desde las islas Turcas. Las comunidades de Samaná conservaron durante generaciones su inglés, sus himnos y sus iglesias metodistas, en una historia emparentada con la de las [iglesias protestantes afroamericanas](/protestantismo/iglesias-protestantes-afroamericanas) de Estados Unidos. Con la independencia de 1865, según la misma cronología, quedó establecida la libertad religiosa en la república.",
      },
      { type: "h2", text: "Misiones en español y la ocupación estadounidense" },
      {
        type: "p",
        text: "La obra en español comenzó con el misionero independiente Samuel E. Mills, que en 1889 trabajó en Monte Cristi y Santiago; en 1907 la Iglesia Metodista Libre asumió su labor. Ese mismo año llegaron los adventistas, y la Iglesia Morava trabajaba entre obreros antillanos. La ocupación militar de Estados Unidos (1916-1924) trajo una cooperación misionera nueva: en 1919 presbiterianos, metodistas y Hermanos Unidos formaron la Junta para la Obra Cristiana en Santo Domingo, que dio origen a la Iglesia Evangélica Dominicana, fundada según la fecha más citada en 1922.",
      },
      {
        type: "p",
        text: "La Iglesia Evangélica Dominicana se unió después con los metodistas wesleyanos y, en 1960, con los moravos, y se volvió independiente de las juntas extranjeras en 1955. Es un caso poco común de iglesia unida en América Latina, que combina elementos de la [tradición presbiteriana](/protestantismo/iglesia-presbiteriana-explicada) y de la [tradición metodista](/protestantismo/tradicion-metodista-wesleyana). Ha mantenido colegios, clínicas y programas sociales en varias provincias.",
      },
      { type: "h2", text: "El pentecostalismo dominicano" },
      {
        type: "p",
        text: "El pentecostalismo llegó desde Puerto Rico. En 1916 el evangelista Salomón Feliciano, vinculado a las Asambleas de Dios, comenzó a trabajar en San Pedro de Macorís. En 1930 misioneros puertorriqueños iniciaron la obra de las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas), hoy organizadas en el Concilio Evangélico Asambleas de Dios, que en enero de 2026 celebró su 88.ª convención nacional. La Iglesia de Dios de la Profecía llegó en 1933, la Asamblea Cristiana, también puertorriqueña, en 1934, y la [Iglesia de Dios (Cleveland)](/protestantismo/iglesia-de-dios-cleveland-explicada) en 1940.",
      },
      {
        type: "p",
        text: "El mayor crecimiento se dio en las décadas de 1960 y 1970, tras el fin de la dictadura de Trujillo en 1961, y continuó con iglesias pentecostales autóctonas y [redes neopentecostales](/protestantismo/neopentecostalismo-explicado) en Santo Domingo, Santiago y los barrios populares. Los lazos con Puerto Rico siguen siendo intensos: pastores, programas de radio y familias circulan entre ambas islas, como explica nuestro artículo sobre [evangélicos en Puerto Rico](/protestantismo/evangelicos-en-puerto-rico-historia). En las últimas décadas también han crecido las congregaciones de inmigrantes haitianos.",
      },
      { type: "h3", text: "Otras familias evangélicas" },
      {
        type: "p",
        text: "Junto a los pentecostales, la cronología de PROLADES registra otras llegadas: la Iglesia Episcopal con obra en inglés desde 1896, las asambleas de los Hermanos, conocidas como Templos Bíblicos, desde 1920, los bautistas del sur en 1962, la Alianza Cristiana y Misionera en 1969, la Iglesia del Nazareno en 1972 y la Iglesia Cristiana Reformada en 1981, esta última con trabajo entre inmigrantes haitianos. Hoy conviven en el país iglesias históricas, bautistas de varias convenciones y una multitud de congregaciones independientes.",
      },
      { type: "h2", text: "Marco legal y organizaciones evangélicas" },
      {
        type: "p",
        text: "La Constitución garantiza la libertad de conciencia y de culto, pero el concordato firmado con la Santa Sede en 1954 reconoce a la Iglesia católica como religión de la nación y le otorga privilegios que no tienen las demás. Según el informe de libertad religiosa de 2023 del Departamento de Estado de EE. UU., los grupos no católicos deben registrarse como asociaciones sin fines de lucro para pedir exenciones aduaneras, y solo pueden celebrar matrimonios con validez civil las iglesias autorizadas por la Junta Central Electoral. La Ley 44-00, que dispone la lectura de la Biblia en las escuelas, sigue generando debate y, según ese mismo informe, apenas se aplica.",
      },
      {
        type: "p",
        text: "Entre las organizaciones que representan a las iglesias destacan la Confraternidad Evangélica Dominicana y el Consejo Dominicano de Unidad Evangélica (CODUE), que en 2025 reeligió a su presidente en su XXXII asamblea ordinaria. Ambas se pronuncian con frecuencia sobre temas de familia, educación y ética pública, lo que les da visibilidad y también las expone a críticas.",
      },
      { type: "h2", text: "Los evangélicos en República Dominicana en cifras" },
      {
        type: "ul",
        items: [
          "Pew Research (2013-2014): 57 % católicos, 23 % protestantes, 18 % sin afiliación.",
          "Departamento de Estado de EE. UU. (informe de 2023, a partir de Pew y Latinobarómetro): más del 50 % católicos y entre 20 % y 30 % evangélicos.",
          "Latinobarómetro (informe de 2026): 45 % católicos, 31 % evangélicos y 20 % sin religión; en 1995 los católicos eran el 64 %.",
        ],
      },
      { type: "h2", text: "Desafíos de la iglesia dominicana" },
      {
        type: "ul",
        items: [
          "Pasar del crecimiento numérico a un discipulado que transforme la vida familiar y laboral.",
          "Formar pastores con preparación bíblica, sobre todo en iglesias independientes.",
          "Mantener la credibilidad cuando líderes religiosos se acercan a campañas políticas.",
          "Ministrar a inmigrantes haitianos con dignidad, en un clima social tenso.",
          "Llegar a la creciente población que dice no tener religión, especialmente entre jóvenes.",
        ],
      },
      {
        type: "p",
        text: "Jesús dijo a sus discípulos: «Vosotros sois la luz del mundo: una ciudad asentada sobre un monte no se puede esconder» (Mateo 5:14, RV1909). Una iglesia que ya representa a un tercio del país es visible quiera o no; su testimonio se juega en la honestidad de sus miembros y en el servicio a su barrio.",
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en República Dominicana" },
      {
        type: "ul",
        items: [
          "Pregunta a qué concilio o denominación pertenece la iglesia y si el pastor tiene supervisión.",
          "Escucha si se predica la Biblia de forma ordenada o solo se repiten consignas.",
          "Observa si hay escuela bíblica, discipulado y atención a los niños y jóvenes.",
          "Desconfía de quienes prometen prosperidad a cambio de ofrendas especiales.",
          "Busca una comunidad que sirva a su entorno: hospitales, cárceles, inmigrantes, familias pobres.",
        ],
      },
      {
        type: "p",
        text: "Amplía estos criterios en [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica). Si vives en Nueva York, Miami o Puerto Rico, te servirá [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos), y para comparar con otra isla caribeña, [evangélicos en Cuba](/protestantismo/evangelicos-en-cuba-historia).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-panama-historia",
    title: "Evangélicos en Panamá: historia, Canal y crecimiento",
    description:
      "Evangélicos en Panamá: anglicanos del ferrocarril, iglesias antillanas, la Zona del Canal, la Iglesia Cuadrangular, cifras de 2026 y cómo elegir iglesia.",
    keywords:
      "evangélicos en Panamá, historia de la iglesia evangélica en Panamá, protestantismo en la Zona del Canal, porcentaje de evangélicos en Panamá, iglesias evangélicas en Panamá",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cómo llegó el protestantismo a Panamá?",
        a: "Con los extranjeros que cruzaban el istmo y con los trabajadores antillanos. Hubo cultos anglicanos desde 1849, una congregación episcopal en Taboga en 1851 y obra entre inmigrantes caribeños desde el siglo XIX. La construcción del Canal multiplicó las iglesias a partir de 1904.",
      },
      {
        q: "¿Qué porcentaje de panameños es evangélico?",
        a: "El informe de Latinobarómetro publicado en 2026 sitúa a los evangélicos en un 34 % y a los católicos en un 46 %. Una encuesta del Instituto Nacional de Estadística y Censo de 2022, citada por el Departamento de Estado, daba 22 % evangélicos y 65 % católicos, y Pew Research encontró 19 % de protestantes en 2013-2014.",
      },
      {
        q: "¿Panamá tiene religión oficial?",
        a: "No. La Constitución reconoce que la religión católica es la de la mayoría de los panameños, pero no la declara religión del Estado, y garantiza la libertad de cultos. En las escuelas públicas se enseña religión católica, aunque los padres pueden pedir que sus hijos no asistan.",
      },
    ],
    sources: [
      {
        label: "PROLADES — An Historical Profile of Religion in Panama (Clifton L. Holland)",
        url: "https://ranchocolibri.net/prolades/cra/regions/cam/pan/panama.html",
      },
      {
        label: "Infobae — Honduras, el país con mayor proporción evangélica de América Latina, según informe (2026)",
        url: "https://www.infobae.com/america/america-latina/2026/11/09/honduras-se-convierte-en-el-pais-con-mayor-proporcion-evangelica-de-america-latina-segun-informe/",
      },
      {
        label: "Departamento de Estado de EE. UU. — 2023 Report on International Religious Freedom: Panama (vía ecoi.net)",
        url: "https://www.ecoi.net/en/document/2111937.html",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Panamá es uno de los países donde el catolicismo más ha retrocedido en América Latina: según el informe de Latinobarómetro publicado en 2026, los católicos pasaron del 89 % en 1995 al 46 %, mientras que los evangélicos llegan ya al 34 %. Detrás de esa cifra hay una historia singular, ligada al tránsito interoceánico: anglicanos del ferrocarril, iglesias de trabajadores antillanos, capillas de la Zona del Canal y, más tarde, iglesias pentecostales en español. Aquí tienes esa historia, el panorama actual y consejos para encontrar una iglesia sana.",
      },
      { type: "h2", text: "Primeros contactos y el ferrocarril" },
      {
        type: "p",
        text: "El primer intento protestante en el istmo fue la colonia escocesa del Darién: en 1698 unos 1,200 presbiterianos escoceses intentaron fundar un enclave comercial y lo abandonaron a finales de 1699. La presencia estable empezó con la fiebre del oro de California. Desde 1849 hubo cultos anglicanos ocasionales para los viajeros, en 1851 se formó una congregación episcopal en Taboga y en 1853 se estableció una misión anglicana en el istmo. Con el ferrocarril de Panamá llegaron trabajadores caribeños, y la compañía ayudó a financiar Christ Church-by-the-Sea en Colón, construida en 1864-1865.",
      },
      { type: "h2", text: "Las iglesias antillanas" },
      {
        type: "p",
        text: "Los inmigrantes del Caribe fueron el corazón del primer protestantismo panameño. Según PROLADES, ya en la década de 1820 había metodistas wesleyanos entre los afrocaribeños de Bocas del Toro; en los años setenta del siglo XIX llegó la Iglesia Metodista Libre Unida de Inglaterra, y en los ochenta comenzaron a trabajar bautistas y metodistas wesleyanos de Jamaica entre los inmigrantes antillanos. Eran iglesias de habla inglesa, con fuerte vida comunitaria, que acompañaban a familias trabajadoras en condiciones duras. Sus herederas son las congregaciones de la [tradición anglicana](/protestantismo/iglesia-anglicana-episcopal) y la [tradición bautista](/protestantismo/iglesia-bautista-explicada) que todavía existen en Colón, Bocas del Toro y la capital.",
      },
      { type: "h2", text: "La era del Canal (1904-1979)" },
      {
        type: "p",
        text: "La construcción del Canal multiplicó las iglesias. En 1904 llegaron el Ejército de Salvación y los adventistas; en 1905, los bautistas del sur de Estados Unidos; en 1906, la Iglesia Metodista Episcopal y la Iglesia de Dios (Anderson); y en 1913, los metodistas libres. Según PROLADES, en 1911 unos 10,000 residentes de la Zona del Canal eran atendidos por 39 iglesias, y en 1914 se organizaron las Iglesias Unidas de la Zona del Canal, congregaciones interdenominacionales para la población estadounidense. Muchos trabajadores antillanos, en cambio, vivían en una zona segregada y formaban sus propias congregaciones.",
      },
      {
        type: "p",
        text: "En 1935 la Zona del Canal tenía 14,816 habitantes y 54 congregaciones, una densidad de iglesias poco común. Esa realidad cambió con los tratados Torrijos-Carter de 1977: la Zona del Canal dejó de existir en 1979 y el Canal pasó a manos panameñas el 31 de diciembre de 1999. Con la salida de buena parte de la población estadounidense, varias congregaciones de habla inglesa se redujeron, mientras crecían las iglesias en español de las ciudades de Panamá y Colón.",
      },
      {
        type: "p",
        text: "Panamá tuvo además un papel en la historia misionera de todo el continente: del 10 al 19 de febrero de 1916 se celebró en la Zona del Canal el Congreso sobre la Obra Cristiana en América Latina, que reunió a las principales juntas misioneras protestantes. La misma diversidad de pueblos que pasaban por el istmo anticipa la visión de Juan: una multitud «de todas gentes y linajes y pueblos y lenguas» delante del trono (Apocalipsis 7:9, RV1909).",
      },
      { type: "h2", text: "Hacia el español y los pueblos indígenas" },
      {
        type: "p",
        text: "El salto a la población hispanohablante lo dio sobre todo la [Iglesia Cuadrangular](/protestantismo/iglesia-cuadrangular-explicada). En 1928 llegó la familia de Arthur Edwards, enviada por la Iglesia Internacional del Evangelio Cuadrangular; en 1937 se fundó la iglesia de Calle Q en la capital y en 1938 un instituto bíblico. Hacia 1981 la Cuadrangular tenía unos 21,700 miembros bautizados en 206 congregaciones. En la década de 1940 los bautistas del sur ampliaron su trabajo en español; su obra, iniciada en 1905, dio origen a la Convención Bautista de Panamá, constituida en 1959.",
      },
      {
        type: "p",
        text: "Entre los pueblos indígenas, la obra comenzó en 1913 con misioneros independientes británicos y estadounidenses entre los gunas (kunas) de San Blas. En 1952 llegaron la Misión Nuevas Tribus y la Gospel Missionary Union, y en los años cincuenta varios grupos menonitas trabajaron con otros pueblos originarios. Según PROLADES, en 1980 las mayores denominaciones eran la Cuadrangular, la Episcopal, la Adventista y la Convención Bautista, y hacia 2000 las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) habían pasado a ser la mayor.",
      },
      { type: "h2", text: "Del 7 % al 34 %: las cifras" },
      {
        type: "ul",
        items: [
          "CID-Gallup (enero de 1996), citado por PROLADES: 86,4 % católicos y 7,3 % protestantes.",
          "Pew Research (2013-2014): 70 % católicos, 19 % protestantes, 7 % sin afiliación.",
          "Instituto Nacional de Estadística y Censo (encuesta de 2022), citado por el Departamento de Estado: 65 % católicos, 22 % evangélicos, 6 % sin religión.",
          "Latinobarómetro (informe de 2026): 46 % católicos, 34 % evangélicos, 14 % sin religión.",
        ],
      },
      {
        type: "p",
        text: "Las diferencias entre encuestas son grandes y dependen del método y de cómo se formula la pregunta, así que conviene no tomar ninguna cifra como definitiva. Todas, sin embargo, muestran un crecimiento evangélico sostenido desde los años ochenta, sobre todo en los barrios urbanos.",
      },
      { type: "h2", text: "Libertad religiosa y vida pública en Panamá" },
      {
        type: "p",
        text: "La Constitución panameña garantiza la libertad de cultos y reconoce el catolicismo como religión de la mayoría, sin declararlo oficial. Las iglesias obtienen personería jurídica a través del Ministerio de Gobierno. Según el informe de 2023 del Departamento de Estado, algunos grupos no católicos consideran ambiguo que la enseñanza religiosa en las escuelas públicas sea católica, aunque los padres pueden eximir a sus hijos. La Alianza Evangélica de Panamá actúa como voz de muchas iglesias en temas de familia y ética pública, y su participación en debates nacionales ha crecido junto con el número de evangélicos.",
      },
      { type: "h2", text: "Desafíos de la iglesia panameña" },
      {
        type: "ul",
        items: [
          "Unir dos historias: las iglesias antillanas de habla inglesa y las congregaciones hispanas más recientes.",
          "Acompañar a los migrantes que cruzan el Darién en condiciones extremas.",
          "Fortalecer la formación teológica en iglesias que crecieron muy rápido.",
          "Servir a los pueblos guna, emberá y ngäbe respetando su lengua y su cultura.",
          "Mantener la independencia profética frente a la política y frente al consumismo de una economía de servicios.",
        ],
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Panamá" },
      {
        type: "ul",
        items: [
          "Pregunta a qué denominación o red pertenece la iglesia y si sus finanzas se informan a los miembros.",
          "Comprueba que la predicación explique la Biblia y anuncie a Cristo con claridad.",
          "Busca discipulado, grupos de estudio y oportunidades reales de servicio.",
          "Si hablas inglés o tienes raíces antillanas, visita también alguna congregación histórica de Colón o de la capital.",
          "Examina las enseñanzas con calma, como pide Pablo: «Examinadlo todo; retened lo bueno» (1 Tesalonicenses 5:21, RV1909).",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios. Para comparar con la región, lee [evangélicos en Costa Rica](/protestantismo/evangelicos-en-costa-rica-historia), [evangélicos en El Salvador](/protestantismo/evangelicos-en-el-salvador-historia) y [evangélicos en Colombia](/protestantismo/evangelicos-en-colombia-historia), país del que Panamá formó parte hasta 1903.",
      },
    ],
  },
];
