import type { ProtestantArticle } from "../articleTypes";

/**
 * Evangelical/Protestant history by country (Latin America and the Caribbean).
 * Published 2026-11-29. Figures cite source and year in the text.
 */
export const evangelicosPorPaisArticles: ProtestantArticle[] = [
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-mexico-historia",
    title: "Evangélicos en México: historia, iglesias y situación actual",
    description:
      "Historia de los evangélicos en México: Leyes de Reforma, misiones, pentecostalismo, Chiapas, la ley de 1992, cifras del Censo 2020 y cómo elegir iglesia.",
    keywords:
      "evangélicos en México, historia del protestantismo en México, cuántos evangélicos hay en México, primera iglesia evangélica en México, iglesias cristianas evangélicas en México",
    published: "2026-11-29",
    readMinutes: 7,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en México?",
        a: "El Censo de Población y Vivienda 2020 del INEGI registró un 11.2 % de la población como protestante o cristiana evangélica, una categoría amplia del censo. La encuesta de Pew Research de 2024 situó a los protestantes de cualquier rama en torno al 9 % de los adultos.",
      },
      {
        q: "¿Cuál fue la primera iglesia evangélica de México?",
        a: "Según la cronología de PROLADES, la primera congregación protestante organizada fue una iglesia luterana alemana en la Ciudad de México (1861). En 1864 se organizó en Monterrey una iglesia bautista dirigida por James Hickey y Thomas Westrup, de las primeras de habla hispana.",
      },
      {
        q: "¿Las iglesias evangélicas son legales en México?",
        a: "Sí. Desde la reforma constitucional de enero de 1992 y la Ley de Asociaciones Religiosas y Culto Público de julio de ese año, las iglesias pueden registrarse como asociaciones religiosas ante la Secretaría de Gobernación y tener personalidad jurídica.",
      },
      {
        q: "¿Por qué hay tantos evangélicos en Chiapas?",
        a: "Chiapas es el estado con mayor proporción de población protestante o evangélica según el Censo 2020. Influyeron la traducción bíblica a lenguas indígenas, el trabajo de iglesias presbiterianas y pentecostales y la conversión de comunidades enteras, a veces en medio de conflictos y expulsiones.",
      },
    ],
    sources: [
      { label: "INEGI — Censo de Población y Vivienda 2020", url: "https://www.inegi.org.mx/programas/ccpv/2020/" },
      {
        label: "PROLADES — A Chronology of Protestant Origins in Mexico (Holland y Platt, 2020)",
        url: "https://www.ranchocolibri.net/prolades/historical/chron-mex.pdf",
      },
      {
        label: "Pew Research Center — Catholicism Has Declined in Latin America Over the Past Decade (2026)",
        url: "https://www.pewresearch.org/religion/2026/01/21/catholicism-has-declined-in-latin-america-over-the-past-decade/",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Los evangélicos en México son hoy una minoría grande y en crecimiento: el Censo 2020 del INEGI contó un 11.2 % de la población como protestante o cristiana evangélica, frente a un 77.7 % de católicos. Su historia empieza con colportores que vendían Biblias en la primera mitad del siglo XIX, se abre paso gracias a las Leyes de Reforma, se multiplica con el pentecostalismo del siglo XX y llega a nuestros días con miles de congregaciones, desde templos presbiterianos centenarios hasta iglesias en comunidades indígenas de Chiapas. Esta guía recorre esa historia, las cifras actuales y los desafíos, y termina con consejos prácticos para encontrar una iglesia sana.",
      },
      { type: "h2", text: "Biblias antes que templos (1820-1860)" },
      {
        type: "p",
        text: "La primera presencia protestante en el México independiente no fue una iglesia, sino un libro. En 1827 el escocés James (Diego) Thomson recorrió el país como agente de la Sociedad Bíblica Británica y Extranjera, distribuyendo Escrituras en español; su historia se cuenta en [Diego Thomson y las sociedades bíblicas](/protestantismo/diego-thomson-y-las-sociedades-biblicas). Durante décadas, la ley solo permitía el culto católico, así que la fe evangélica circuló sobre todo en hogares y en la lectura privada de la Biblia.",
      },
      {
        type: "p",
        text: "En 1855 llegó a Monterrey Melinda Rankin, una maestra presbiteriana estadounidense que abrió escuelas en Nuevo León y, con sus colaboradores, sembró congregaciones en Coahuila, Zacatecas, Tamaulipas y San Luis Potosí hasta 1872. Rankin es un buen recordatorio de que muchas iglesias latinoamericanas nacieron del trabajo paciente de mujeres, maestros y [colportores](/protestantismo/colportores-biblicos-en-america-latina), más que de grandes campañas.",
      },
      { type: "h2", text: "Las Leyes de Reforma y las primeras misiones" },
      {
        type: "p",
        text: "El cambio legal llegó con el liberalismo. La Constitución de 1857 y las Leyes de Reforma de Benito Juárez, entre ellas la ley de libertad de cultos de 1860, separaron a la Iglesia del Estado y abrieron la puerta a otras confesiones. La cronología de PROLADES ubica en 1861 la primera congregación protestante organizada, una iglesia luterana alemana en la capital, y en 1864 una iglesia bautista en Monterrey dirigida por James Hickey y Thomas Westrup.",
      },
      {
        type: "p",
        text: "En la década de 1870 llegaron las grandes juntas misioneras de Estados Unidos: los congregacionalistas a Guadalajara (1872), los presbiterianos del norte a Zacatecas y la Ciudad de México (1872), los metodistas episcopales del norte con William Butler y los del sur con el obispo Keener (1873). Después vendrían los bautistas del sur (1880), los adventistas (en la década de 1890) y los nazarenos (1903). De esas raíces vienen la Iglesia Nacional Presbiteriana de México y la Iglesia Metodista de México, dos de las denominaciones históricas más antiguas del país. Si te interesan sus diferencias, revisa la [tradición presbiteriana](/protestantismo/iglesia-presbiteriana-explicada) y la [tradición metodista](/protestantismo/tradicion-metodista-wesleyana).",
      },
      { type: "h2", text: "El siglo XX: Revolución, restricciones y pentecostalismo" },
      {
        type: "p",
        text: "La Revolución y la Constitución de 1917 trajeron un régimen muy restrictivo para todas las iglesias, no solo para la católica: no tenían personalidad jurídica, los templos eran propiedad de la nación y los ministros no podían votar ni hacer política. Los evangélicos, que habían apoyado en buena parte la causa liberal, vivieron esa etapa con ambigüedad: más libertad frente al antiguo monopolio religioso, pero también vigilancia estatal sobre su vida interna.",
      },
      {
        type: "p",
        text: "Mientras tanto, el pentecostalismo llegó por la frontera norte. En 1914 Romana de Valenzuela, convertida en Estados Unidos, volvió a su pueblo natal en Chihuahua para evangelizar a su familia; de ahí surgió la Iglesia Apostólica de la Fe en Cristo Jesús, organizada en 1928. Es una iglesia pentecostal unicitaria: no acepta la formulación clásica de la [Trinidad](/protestantismo/que-es-la-trinidad), un punto en el que se separa de la mayoría de los evangélicos. En 1917 Miguel Guillén y Felipe Douglas Millisted fundaron en Tamaulipas la primera iglesia de las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) en México, hoy una de las denominaciones evangélicas más numerosas del país.",
      },
      {
        type: "p",
        text: "A partir de 1936 el Instituto Lingüístico de Verano inició en México su primer campo de traducción, y la Biblia empezó a llegar en lenguas indígenas. Ese trabajo explica, en parte, por qué el sur del país, con Chiapas a la cabeza, tiene hoy la mayor proporción de evangélicos.",
      },
      { type: "h2", text: "Chiapas: crecimiento y persecución" },
      {
        type: "p",
        text: "La historia evangélica de México también tiene páginas de sufrimiento. Desde la década de 1970, en San Juan Chamula y otros municipios de los Altos de Chiapas, miles de indígenas convertidos fueron expulsados de sus comunidades por negarse a participar en las fiestas y cargos religiosos tradicionales. Los estudios dan cifras distintas, que van de unos 20,000 a más de 30,000 desplazados a lo largo de los años. Detrás hubo motivos religiosos, pero también económicos y políticos, y entre los expulsados hubo también católicos que se enfrentaron a los caciques locales.",
      },
      {
        type: "p",
        text: "Los expulsados formaron colonias en las afueras de San Cristóbal de las Casas y organizaciones para defender sus derechos. Pedro escribió a creyentes dispersos: «Carísimos, no os maravilléis cuando sois examinados por fuego, lo cual se hace para vuestra prueba, como si alguna cosa peregrina os aconteciese» (1 Pedro 4:12, RV1909).",
      },
      { type: "h2", text: "La reforma de 1992 y el mapa actual" },
      {
        type: "p",
        text: "El 28 de enero de 1992 se publicó la reforma constitucional en materia religiosa y el 15 de julio de ese año la Ley de Asociaciones Religiosas y Culto Público. Desde entonces las iglesias pueden registrarse como asociaciones religiosas ante la Secretaría de Gobernación, tener bienes y personalidad jurídica, siempre bajo el principio de separación entre el Estado y las iglesias.",
      },
      {
        type: "p",
        text: "Hoy el mundo evangélico mexicano incluye iglesias históricas (presbiterianas, metodistas, bautistas, luteranas, [anglicanas](/protestantismo/iglesia-anglicana-episcopal)), pentecostales (Asambleas de Dios, Iglesia de Dios, Iglesia Apostólica y cientos de concilios independientes), congregaciones neopentecostales urbanas e iglesias indígenas autónomas. Existen confraternidades interdenominacionales, como la Confraternidad Nacional de Iglesias Cristianas Evangélicas (Confraternice), pero ninguna representa a todos.",
      },
      { type: "h3", text: "Lo que dicen las cifras" },
      {
        type: "ul",
        items: [
          "INEGI, Censo 2020: 77.7 % católicos y 11.2 % protestantes o cristianos evangélicos.",
          "Pew Research, encuesta de 2013-2014: 81 % católicos y 9 % protestantes.",
          "Pew Research, encuesta de 2024: 67 % católicos, alrededor de 9 % protestantes y 20 % sin afiliación religiosa.",
        ],
      },
      {
        type: "p",
        text: "Las cifras no coinciden del todo porque miden cosas distintas (censo de toda la población frente a encuestas de adultos, con preguntas diferentes). Pero el patrón es claro: el catolicismo baja, los evangélicos crecen más despacio de lo que se suele decir y el grupo que más aumenta es el de personas sin religión.",
      },
      { type: "h2", text: "Desafíos de la iglesia evangélica mexicana" },
      {
        type: "ul",
        items: [
          "Fragmentación: muchas congregaciones nacen de divisiones, y la cooperación entre denominaciones sigue siendo difícil.",
          "Prosperidad: algunos ministerios prometen bendición material a cambio de ofrendas; conviene leer [qué dice la Biblia sobre la teología de la prosperidad](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia).",
          "Segunda generación: hijos de familias evangélicas que se alejan de la iglesia en la universidad o al migrar.",
          "Formación pastoral: muchos pastores sirven sin preparación teológica formal y con trabajos de tiempo completo.",
          "Libertad religiosa en comunidades indígenas: todavía se reportan conflictos y expulsiones en algunas regiones.",
        ],
      },
      {
        type: "p",
        text: "La migración también une a México con otras iglesias: millones de mexicanos viven su fe en Estados Unidos (ver [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos)), y la comunidad evangélica latinoamericana en Europa crece también (ver [protestantes en España](/protestantismo/protestantes-en-espana)).",
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en México" },
      {
        type: "p",
        text: "En una ciudad mexicana es fácil encontrar una iglesia evangélica en cada colonia; lo difícil es elegir bien. Jesús dio un criterio sencillo: «Por sus frutos los conoceréis» (Mateo 7:16, RV1909). Algunas preguntas prácticas:",
      },
      {
        type: "ul",
        items: [
          "¿La predicación explica la Biblia y anuncia a Cristo, o gira en torno al pastor, al dinero o a las experiencias?",
          "¿La iglesia pertenece a una denominación o a un concilio con supervisión, o depende de una sola persona?",
          "¿Está registrada como asociación religiosa? No garantiza sana doctrina, pero sí cierta transparencia legal.",
          "¿Hay una confesión de fe escrita que puedas leer, y afirma la Trinidad y la salvación por gracia?",
          "¿Existen grupos pequeños, escuela dominical y cuidado pastoral real?",
        ],
      },
      {
        type: "p",
        text: "Visita dos o tres congregaciones antes de decidir y habla con el pastor. La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) te ayuda a ordenar las preguntas, y si no conoces las familias denominacionales, empieza por [las principales denominaciones protestantes](/protestantismo/principales-denominaciones-protestantes).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-guatemala-historia",
    title: "Evangélicos en Guatemala: historia y presente de la iglesia",
    description:
      "De la invitación de Justo Rufino Barrios en 1882 al país más evangélico de Centroamérica: misiones, pentecostalismo, cifras actuales y cómo elegir iglesia.",
    keywords:
      "evangélicos en Guatemala, historia de la iglesia evangélica en Guatemala, porcentaje de evangélicos en Guatemala, protestantismo en Guatemala, primer misionero evangélico en Guatemala",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Qué porcentaje de guatemaltecos es evangélico?",
        a: "La encuesta de Pew Research de 2013-2014 encontró un 41 % de protestantes y un 50 % de católicos. El informe de Latinobarómetro sobre religión publicado en 2026 sitúa a los evangélicos en torno al 43 %, prácticamente empatados o por encima de los católicos según la encuesta.",
      },
      {
        q: "¿Quién fue el primer misionero evangélico en Guatemala?",
        a: "El colportor bautista inglés Frederick Crowe trabajó en la capital entre 1843 y 1846, cuando fue expulsado. La primera misión estable fue la del pastor presbiteriano John Clark Hill, que llegó en 1882 por invitación del presidente Justo Rufino Barrios.",
      },
      {
        q: "¿Qué es la Alianza Evangélica de Guatemala?",
        a: "Es la principal entidad de cooperación entre iglesias evangélicas del país. Nació como Sínodo de la Iglesia Evangélica en 1935, ratificado por las denominaciones en 1937, y adoptó el nombre de Alianza Evangélica en 1951.",
      },
    ],
    sources: [
      {
        label: "PROLADES — An Historical Profile of Protestantism in Guatemala (Clifton L. Holland)",
        url: "https://ranchocolibri.net/prolades/cra/regions/cam/gte/guate.html",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
      { label: "Latinobarómetro — La religión en América Latina 1995-2025/2026", url: "https://www.latinobarometro.org/" },
      {
        label: "Latin American Research Review — Protestantism in Rural Guatemala, 1872-1954",
        url: "https://www.cambridge.org/core/journals/latin-american-research-review/article/protestantism-in-rural-guatemala-18721954/E342AF8513DE4E56EB33342AF6E89EB3",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Guatemala es uno de los países con mayor proporción de evangélicos de América Latina: la encuesta de Pew Research de 2013-2014 encontró un 41 % de adultos protestantes, y el informe de Latinobarómetro publicado en 2026 los sitúa en torno al 43 %. Ese peso no se construyó de golpe. Empezó con un presidente liberal que fue a buscar un misionero a Nueva York, siguió con misiones pequeñas en pueblos mayas, explotó en la segunda mitad del siglo XX entre terremotos y guerra, y hoy se expresa en templos de barrio, megaiglesias y congregaciones que predican en k'iche', q'eqchi' o mam. Aquí tienes la historia, el panorama actual y consejos para encontrar una iglesia sana en el país.",
      },
      { type: "h2", text: "Un comienzo político: Barrios y John Clark Hill" },
      {
        type: "p",
        text: "Antes hubo intentos aislados. El colportor bautista inglés Frederick Crowe llegó a la capital en 1843 y fue expulsado en 1846. El giro vino con la Revolución Liberal de 1871: el decreto 93 del 15 de marzo de 1873 estableció la libertad de cultos y rompió el monopolio legal de la Iglesia católica.",
      },
      {
        type: "p",
        text: "En 1882 el presidente Justo Rufino Barrios viajó a Nueva York y pidió a la junta de misiones presbiteriana un misionero permanente. El pastor John Clark Hill llegó ese mismo año; con apoyo oficial abrió una escuela, una congregación de habla inglesa (raíz de la actual Union Church) y la primera congregación evangélica en español. El patrocinio era más político que espiritual: Barrios quería debilitar el poder del clero. Tras su muerte en 1885 se acabaron los subsidios, y Hill, que nunca aprendió bien el español, dejó el país en 1887.",
      },
      {
        type: "p",
        text: "La obra continuó con Edward M. Haymaker, que llegó en 1887 y sirvió en Guatemala hasta su muerte en 1944. En 1888 se organizó formalmente la Iglesia Central Presbiteriana, punto de partida de la actual Iglesia Evangélica Nacional Presbiteriana. Para entender esa tradición, lee [la iglesia presbiteriana explicada](/protestantismo/iglesia-presbiteriana-explicada).",
      },
      { type: "h2", text: "Las misiones se reparten el país (1899-1937)" },
      {
        type: "p",
        text: "Al presbiterianismo se sumaron otras misiones que, con el tiempo, acordaron trabajar en regiones distintas para no duplicar esfuerzos:",
      },
      {
        type: "ul",
        items: [
          "1899: la Misión Centroamericana envió a Edward Bishop a la capital; su templo de Cinco Calles se construyó en 1903.",
          "1901: misioneros de la Misión Pentecostal de Nashville (de santidad, no pentecostal en el sentido actual) empezaron en Cobán y Zacapa; en 1915 se unieron a la [Iglesia del Nazareno](/protestantismo/movimiento-de-santidad-nazareno).",
          "1902: los [Amigos (cuáqueros)](/protestantismo/cuaqueros-sociedad-de-los-amigos) de California iniciaron obra en el oriente del país.",
          "1922: la Iglesia Metodista Primitiva asumió la obra en Totonicapán, en el altiplano k'iche'.",
          "1934 y 1937: llegaron la Iglesia de Dios (Cleveland) y las Asambleas de Dios, que se convertirían en grandes denominaciones pentecostales.",
        ],
      },
      {
        type: "p",
        text: "En 1935 las iglesias formaron un Sínodo Evangélico, ratificado en 1937, que en 1951 se reorganizó como Alianza Evangélica de Guatemala. Fue una forma temprana de cooperación que muchos países de la región no tuvieron.",
      },
      { type: "h2", text: "Crecimiento acelerado: de 1960 a hoy" },
      {
        type: "p",
        text: "Según los datos que recopila Clifton Holland para PROLADES, el periodo de mayor crecimiento fue 1960-1964, con un aumento de la membresía cercano al 18 % anual, impulsado en parte por la campaña Evangelismo a Fondo de 1962. En 1962 también nació, como iglesia en una casa de la capital, la Misión Cristiana Elim, fundada por el doctor Otoniel Ríos; a finales de los setenta comenzaron ministerios como Fraternidad Cristiana. En 1980 los evangélicos eran, según esas estimaciones, alrededor del 14 % de la población; en 1990 una encuesta de CID-Gallup los situó en un 26 %.",
      },
      {
        type: "p",
        text: "Dos acontecimientos marcaron esos años. El terremoto del 4 de febrero de 1976 trajo una ola de ayuda humanitaria de iglesias y organizaciones evangélicas, y muchas comunidades conocieron así el evangelio. Luego, el conflicto armado interno, sobre todo en el altiplano, empujó a muchas familias a buscar refugio y comunidad en congregaciones pequeñas. Los historiadores discuten cuánto pesó cada factor; lo cierto es que el crecimiento fue sobre todo pentecostal, con pastores locales y templos sencillos.",
      },
      { type: "h2", text: "Evangélicos y vida pública" },
      {
        type: "p",
        text: "Guatemala fue el primer país latinoamericano gobernado por presidentes evangélicos. El general Efraín Ríos Montt, miembro de una iglesia neopentecostal, encabezó el gobierno militar de 1982-1983, en la etapa más violenta del conflicto; la Alianza Evangélica tomó distancia de él, y años después fue juzgado por genocidio en un proceso cuya sentencia de 2013 fue anulada. Jorge Serrano Elías, también evangélico, ganó las elecciones de 1990-1991 y dejó el cargo en 1993, tras intentar disolver el Congreso. Estas experiencias dejaron una lección que muchos pastores guatemaltecos repiten: la fe de un gobernante no garantiza un buen gobierno, y la iglesia pierde voz profética cuando se identifica con un partido.",
      },
      { type: "h2", text: "El panorama evangélico actual en Guatemala" },
      {
        type: "p",
        text: "El mundo evangélico guatemalteco es muy diverso. Conviven iglesias históricas (presbiterianas, metodistas primitivas, nazarenas, cuáqueras, bautistas), grandes denominaciones pentecostales (Asambleas de Dios, Iglesia de Dios, Príncipe de Paz, fundada en 1956 por José María Muñoz), megaiglesias neopentecostales en la capital y miles de congregaciones independientes. Una parte importante de las iglesias rurales predica en idiomas mayas, gracias a décadas de traducción bíblica.",
      },
      {
        type: "ul",
        items: [
          "Pew Research (2013-2014): 50 % católicos, 41 % protestantes.",
          "Latinobarómetro (informe de 2026): evangélicos alrededor del 43 %, entre los tres países más evangélicos de la región junto con Honduras y El Salvador.",
          "SEPAL (2001), citado por PROLADES: unas 18,000 congregaciones evangélicas.",
        ],
      },
      { type: "h2", text: "Desafíos para la iglesia" },
      {
        type: "p",
        text: "El tamaño trae sus propios problemas. Entre los que más mencionan pastores y estudiosos:",
      },
      {
        type: "ul",
        items: [
          "La teología de la prosperidad en algunos ministerios mediáticos, que confunde bendición con éxito económico; ver [teología de la prosperidad: qué dice la Biblia](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia).",
          "Nominalismo: personas que se identifican como evangélicas pero ya no congregan.",
          "Una fe que no siempre transforma la ética pública: violencia, corrupción y pobreza siguen siendo altas en un país con tantos creyentes.",
          "Rotación entre iglesias y divisiones frecuentes.",
          "Migración: muchas familias viven separadas entre Guatemala y Estados Unidos.",
        ],
      },
      {
        type: "p",
        text: "Jesús advirtió que el árbol se conoce por su fruto (Mateo 7:16-20). Para una iglesia tan grande, la pregunta ya no es cuántos asisten, sino qué tipo de discípulos forma.",
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Guatemala" },
      {
        type: "ul",
        items: [
          "Busca predicación expositiva: que el pastor abra la Biblia y explique el texto, no que lo use como trampolín para sus ideas.",
          "Pregunta a qué denominación o red pertenece la iglesia y quién supervisa al pastor.",
          "Fíjate en cómo se habla del dinero: la ofrenda es adoración, no una inversión para recibir milagros.",
          "Valora las iglesias que sirven a su comunidad: escuelas, atención a víctimas de violencia, apoyo a familias de migrantes.",
          "Si vives en el área rural, una congregación pequeña en tu idioma puede cuidarte mejor que un templo grande lejano.",
        ],
      },
      {
        type: "p",
        text: "Para profundizar, revisa [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) y la guía de la [tradición pentecostal](/protestantismo/iglesia-pentecostal-explicada). Si tu familia migró, estas guías pueden ayudarte a acompañarla: [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos) y [protestantes en España](/protestantismo/protestantes-en-espana).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-colombia-historia",
    title: "Evangélicos en Colombia: historia, persecución y presente",
    description:
      "Evangélicos en Colombia: misiones desde 1856, la persecución en La Violencia, la Constitución de 1991, cifras actuales y cómo elegir una iglesia sana.",
    keywords:
      "evangélicos en Colombia, historia de la iglesia evangélica en Colombia, persecución de protestantes en La Violencia, cuántos cristianos evangélicos hay en Colombia, libertad religiosa en Colombia",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en Colombia?",
        a: "Colombia no pregunta la religión en su censo. La encuesta de Pew Research de 2013-2014 encontró un 13 % de protestantes y un 79 % de católicos. La encuesta de Pew de 2024 situó a los católicos en el 60 % y a las personas sin religión en el 23 %, ya por encima de los protestantes.",
      },
      {
        q: "¿Hubo persecución contra los evangélicos en Colombia?",
        a: "Sí. Durante La Violencia (1948-1958) hubo templos destruidos, escuelas cerradas y creyentes asesinados. Un informe evangélico publicado en 1957 hablaba de 49 templos destruidos, 34 confiscados y 89 líderes muertos por motivos religiosos; la jerarquía católica de entonces negaba que existiera una persecución.",
      },
      {
        q: "¿Qué ley protege la libertad religiosa en Colombia?",
        a: "El artículo 19 de la Constitución de 1991 garantiza la libertad de cultos, y la Ley Estatutaria 133 de 1994 la desarrolla y establece que todas las confesiones e iglesias son igualmente libres ante la ley.",
      },
      {
        q: "¿Qué es la CEDEC?",
        a: "La Confederación Evangélica de Colombia es una alianza de denominaciones y organizaciones evangélicas creada en 1950. En los años de La Violencia documentó y denunció los ataques contra las iglesias evangélicas.",
      },
    ],
    sources: [
      {
        label: "PROLADES — A Chronology of Protestant Beginnings in Colombia: 1629-1996",
        url: "https://www.ranchocolibri.net/prolades/historical/chron-col.pdf",
      },
      {
        label: "Christianity Today — The Fate of Protestants in Colombia, Part II (1957)",
        url: "https://www.christianitytoday.com/1957/11/fate-of-protestants-in-colombia-part-ii/",
      },
      { label: "Función Pública — Ley 133 de 1994 (libertad religiosa y de cultos)", url: "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=331" },
      {
        label: "Pew Research Center — Catholicism Has Declined in Latin America Over the Past Decade (2026)",
        url: "https://www.pewresearch.org/religion/2026/01/21/catholicism-has-declined-in-latin-america-over-the-past-decade/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "La historia de los evangélicos en Colombia es la de una minoría que creció a contracorriente. Durante buena parte del siglo XX el catolicismo fue religión oficial, y en los años de La Violencia (1948-1958) ser protestante podía costar el templo, la escuela de los hijos o la vida. Hoy la Constitución de 1991 garantiza la igualdad de todas las iglesias, y las congregaciones evangélicas, en su mayoría pentecostales, están presentes en cada ciudad. Colombia no mide la religión en su censo; la encuesta de Pew Research de 2013-2014 encontró un 13 % de protestantes. Esta guía recorre esa historia, explica el panorama actual y ofrece consejos para encontrar una iglesia sana.",
      },
      { type: "h2", text: "Primeros pasos: Biblias, Pratt y las islas" },
      {
        type: "p",
        text: "Como en otros países, la Biblia llegó antes que los misioneros. En la década de 1820 el escocés Diego Thomson promovió en Bogotá la distribución de las Escrituras (ver [Diego Thomson y las sociedades bíblicas](/protestantismo/diego-thomson-y-las-sociedades-biblicas)). En 1856 la Sociedad Bíblica Británica y Extranjera abrió una agencia en Bogotá y, ese mismo año, llegó el misionero presbiteriano Henry Barrington Pratt, considerado el iniciador del protestantismo de misión en el país. Pratt dedicaría después años a una traducción de la Biblia al español conocida como Versión Moderna.",
      },
      {
        type: "p",
        text: "En 1860 la Sociedad Misionera Bautista de Jamaica comenzó a trabajar en San Andrés y Providencia, entre la población de habla inglesa. Por eso el archipiélago tiene hoy una de las tradiciones bautistas más antiguas de Colombia; puedes conocer esa familia en [la iglesia bautista explicada](/protestantismo/iglesia-bautista-explicada).",
      },
      { type: "h2", text: "La Constitución de 1886 y el avance lento" },
      {
        type: "p",
        text: "La Constitución de 1886 y el Concordato de 1887 devolvieron al catolicismo un lugar privilegiado en la educación y la vida pública. Las misiones evangélicas avanzaron despacio y a menudo en zonas rurales: la Unión Misionera Evangélica en Cali y Buenaventura (1908), la Alianza Cristiana y Misionera en Ipiales y Cali (1923), presbiterianos cumberland en Cali (1927). Entre los pioneros nacionales destaca Segundo Pazmiño, colportor en Nariño desde 1918, que según PROLADES vendió más de 20,000 Biblias y sufrió persecución por su fe.",
      },
      {
        type: "p",
        text: "El pentecostalismo llegó en la década de 1930. En 1932 los esposos Wegner empezaron obra en Sogamoso, que en 1942 se unió a las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas); en 1938 los Larsen comenzaron en Bucaramanga una obra pentecostal unicitaria que dio origen a la Iglesia Pentecostal Unida de Colombia, hoy una de las mayores del país. Esta iglesia no acepta la doctrina clásica de la [Trinidad](/protestantismo/que-es-la-trinidad), lo que la separa de la mayoría de los evangélicos. En 1942 la [Iglesia Cuadrangular](/protestantismo/iglesia-cuadrangular-explicada) se estableció en Barrancabermeja.",
      },
      { type: "h2", text: "La Violencia: una iglesia perseguida (1948-1958)" },
      {
        type: "p",
        text: "Tras el asesinato de Jorge Eliécer Gaitán en 1948, el enfrentamiento entre liberales y conservadores desató una ola de violencia que dejó cientos de miles de muertos. Los evangélicos, a quienes muchos identificaban con el liberalismo, quedaron en medio. En 1950 nació la Confederación Evangélica de Colombia (CEDEC), que se dedicó en buena parte a documentar los ataques.",
      },
      {
        type: "p",
        text: "Un reportaje publicado en 1957 en la revista Christianity Today, basado en fuentes evangélicas, contabilizaba 49 templos destruidos total o parcialmente, 34 confiscados, 89 líderes asesinados por motivos religiosos y unas 200 escuelas protestantes cerradas. El texto relacionaba esos cierres con un acuerdo con la Santa Sede sobre los llamados territorios de misión, que limitó el trabajo protestante en una gran parte del país. La jerarquía católica de la época negó que hubiera persecución, aunque una de sus oficinas reconoció que católicos habían ejercido violencia contra protestantes. Hoy los historiadores siguen estudiando esas cifras con cuidado, pero nadie discute que hubo sufrimiento real.",
      },
      {
        type: "p",
        text: "Muchos creyentes respondieron con perdón y perseverancia. Pablo escribió una instrucción que entonces se volvió muy concreta: «No seas vencido de lo malo; mas vence con el bien el mal» (Romanos 12:21, RV1909).",
      },
      { type: "h2", text: "De la tolerancia a la igualdad: 1958-1994" },
      {
        type: "p",
        text: "Con el Frente Nacional y el Concilio Vaticano II las tensiones disminuyeron. En 1944 se había fundado en Medellín el Seminario Bíblico de Colombia, y en 1968 la campaña Evangelismo a Fondo movilizó a las iglesias en todo el país. El gran cambio legal llegó con la Constitución de 1991: su artículo 19 garantiza la libertad de cultos, y la Ley Estatutaria 133 de 1994 establece que todas las confesiones e iglesias son igualmente libres ante la ley. En 2018 el Decreto 437 creó una política pública de libertad religiosa.",
      },
      {
        type: "p",
        text: "En las décadas siguientes surgieron iglesias urbanas muy grandes. La Misión Carismática Internacional, fundada en 1983 en Bogotá por César y Claudia Castellanos como un grupo de ocho personas, difundió el modelo de células conocido como G12 en muchos países. Para entender este tipo de movimientos, lee [neopentecostalismo explicado](/protestantismo/neopentecostalismo-explicado).",
      },
      { type: "h2", text: "El conflicto armado y las iglesias" },
      {
        type: "p",
        text: "Durante el conflicto con guerrillas y paramilitares, pastores rurales fueron amenazados, desplazados o asesinados por negarse a colaborar con los grupos armados o por predicar contra el reclutamiento de jóvenes. Al mismo tiempo, muchas congregaciones recibieron a familias desplazadas y participaron en iniciativas de reconciliación. Esa doble experiencia, de víctimas y de servidores, marca todavía a muchas iglesias colombianas.",
      },
      { type: "h2", text: "El panorama actual y sus desafíos" },
      {
        type: "ul",
        items: [
          "Pew Research (2013-2014): 79 % católicos, 13 % protestantes; casi tres de cada cuatro protestantes habían sido criados católicos.",
          "Pew Research (2024): 60 % católicos y 23 % sin afiliación religiosa, un grupo que ya supera a los protestantes.",
          "Predominio pentecostal y carismático, con presencia de iglesias históricas (presbiterianas, bautistas, luteranas, menonitas, de la Alianza).",
        ],
      },
      {
        type: "p",
        text: "Los retos más visibles son la teología de la prosperidad en algunos ministerios mediáticos (ver [qué dice la Biblia sobre la prosperidad](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia)), la falta de rendición de cuentas en iglesias que dependen de un solo líder, la secularización entre los jóvenes urbanos y la tentación de convertir la fe en plataforma partidista. La participación política de los evangélicos colombianos es variada: hay creyentes en partidos de distintas orientaciones, y la iglesia sirve mejor cuando forma ciudadanos íntegros que cuando se casa con un candidato.",
      },
      { type: "h2", text: "Memoria y perdón" },
      {
        type: "p",
        text: "La generación que vivió La Violencia está desapareciendo, y con ella muchos recuerdos de templos quemados y familias que huyeron de sus veredas. Conservar esa memoria no sirve para alimentar resentimientos contra los católicos de hoy, que en su inmensa mayoría no tienen nada que ver con aquellos hechos, sino para recordar el precio de la libertad religiosa y para enseñar a los jóvenes que la fe evangélica en Colombia no nació cómoda. Muchas congregaciones rurales guardan testimonios escritos o grabados de sus fundadores; si tu iglesia tiene esa historia, vale la pena recogerla.",
      },
      {
        type: "p",
        text: "Esa memoria también tiene una lección para el presente: una iglesia que fue minoría perseguida está llamada a defender la libertad de conciencia de todos, incluidos quienes no comparten su fe. Y una iglesia que creció en medio del conflicto armado tiene algo que decir sobre la reconciliación, porque conoce por experiencia el poder del evangelio para cambiar a víctimas y victimarios.",
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Colombia" },
      {
        type: "ul",
        items: [
          "Pregunta si la iglesia tiene una declaración de fe y si pertenece a una denominación o a una confederación como CEDEC.",
          "Escucha varias predicaciones: ¿explican la Biblia y anuncian a Cristo crucificado y resucitado?",
          "Observa la vida comunitaria: grupos pequeños, discipulado, cuidado de los necesitados.",
          "Desconfía de promesas de riqueza o sanidad a cambio de pactos económicos.",
          "En zonas rurales, pregunta por la historia de la congregación: muchas tienen testimonios de fidelidad en tiempos difíciles.",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios. Si emigras, encontrarás miles de colombianos evangélicos en otros países: ver [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos) y [protestantes en España](/protestantismo/protestantes-en-espana).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-argentina-historia",
    title: "Evangélicos en Argentina: historia, avivamiento y presente",
    description:
      "De las iglesias de inmigrantes al avivamiento de los años ochenta: historia de los evangélicos en Argentina, cifras del CONICET 2019 y cómo elegir iglesia.",
    keywords:
      "evangélicos en Argentina, historia de los evangélicos en Argentina, avivamiento argentino, cuántos evangélicos hay en Argentina, iglesias evangélicas en Argentina",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en Argentina?",
        a: "La Segunda Encuesta Nacional sobre Creencias y Actitudes Religiosas (CEIL-CONICET, 2019) encontró un 15,3 % de evangélicos, frente al 9 % de la encuesta de 2008. Los católicos bajaron al 62,9 % y las personas sin religión subieron al 18,9 %.",
      },
      {
        q: "¿Qué fue el avivamiento argentino?",
        a: "Es el nombre que se da al periodo de crecimiento evangélico, sobre todo pentecostal y carismático, que va aproximadamente de comienzos de los años ochenta a fines de los noventa, con evangelistas como Carlos Annacondia, cuya campaña de 1984 en La Plata se considera un punto de inflexión.",
      },
      {
        q: "¿Cuándo es el Día de las Iglesias Evangélicas en Argentina?",
        a: "El 31 de octubre, aniversario de la Reforma. Lo estableció la Ley 27.741, sancionada en 2024; ese año se celebró por primera vez.",
      },
      {
        q: "¿Qué son ACIERA y FAIE?",
        a: "Son dos federaciones evangélicas. ACIERA, fundada en 1982, reúne sobre todo a iglesias evangélicas conservadoras y pentecostales; FAIE agrupa a iglesias protestantes históricas como luteranas, metodistas, valdenses y presbiterianas. También existe una federación pentecostal, FECEP.",
      },
    ],
    sources: [
      {
        label: "CONICET — Segunda Encuesta Nacional sobre Creencias y Actitudes Religiosas en Argentina (2019)",
        url: "https://www.conicet.gov.ar/wp-content/uploads/Infograf%C3%ADa-Encuesta-Religi%C3%B3n-1.pdf",
      },
      {
        label: "PROLADES — A Chronology of Protestant Beginnings in Argentina",
        url: "https://www.ranchocolibri.net/prolades/encyclopedia/historical/arg-chron.pdf",
      },
      {
        label: "Pew Research Center — Catholicism Has Declined in Latin America Over the Past Decade (2026)",
        url: "https://www.pewresearch.org/religion/2026/01/21/catholicism-has-declined-in-latin-america-over-the-past-decade/",
      },
      {
        label: "La Nación — Por qué se celebra por primera vez el Día de las Iglesias Evangélicas (2024)",
        url: "https://www.lanacion.com.ar/sociedad/por-que-se-celebra-por-primera-vez-el-dia-de-las-iglesias-evangelicas-y-cuantas-hay-en-el-pais-nid28102024/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "En Argentina, uno de cada siete adultos se identifica como evangélico: la encuesta del CEIL-CONICET de 2019 encontró un 15,3 %, casi el doble que en 2008. Pero el protestantismo argentino tiene una historia particular. Durante el siglo XIX fue sobre todo una fe de inmigrantes británicos, alemanes, escandinavos o valdenses que rezaban en su propio idioma. En el siglo XX se volvió una fe popular y criolla, primero con pequeñas misiones y luego con el gran crecimiento pentecostal que culminó en el llamado avivamiento argentino de los años ochenta y noventa. Esta guía explica esa evolución, la situación actual y cómo elegir una iglesia sana.",
      },
      { type: "h2", text: "Iglesias de trasplante: la fe de los inmigrantes" },
      {
        type: "p",
        text: "El primer protestante con cargo público en el país fue el escocés Diego Thomson, que llegó a Buenos Aires en 1818 para difundir el método lancasteriano de enseñanza y distribuir Biblias; su historia está en [Diego Thomson y las sociedades bíblicas](/protestantismo/diego-thomson-y-las-sociedades-biblicas). Después, la llegada de comerciantes y colonos europeos creó lo que los historiadores llaman iglesias de trasplante: anglicanas, presbiterianas escocesas, luteranas alemanas y escandinavas, valdenses del Piamonte, reformadas suizas y húngaras.",
      },
      {
        type: "p",
        text: "Estas comunidades daban culto en su lengua y no buscaban, en general, evangelizar a la población criolla. Su aporte fue otro: escuelas, hospitales, una presencia protestante estable y la defensa de la libertad de conciencia en una república que, desde la Constitución de 1853, garantizaba la libertad de cultos aunque el Estado sostuviera al catolicismo. Si quieres conocer esas tradiciones, revisa [la iglesia luterana explicada](/protestantismo/iglesia-luterana-explicada) y [la tradición reformada](/protestantismo/tradicion-reformada-calvinista).",
      },
      { type: "h2", text: "Iglesias de misión y los primeros pentecostales" },
      {
        type: "p",
        text: "Hacia fines del siglo XIX llegaron misiones que sí predicaban en castellano: la [Alianza Cristiana y Misionera](/protestantismo/alianza-cristiana-y-misionera-explicada) en 1895, los bautistas del sur en 1903, los Discípulos de Cristo en 1904, los nazarenos en 1909, además de los adventistas, los hermanos libres y los metodistas. Los anglicanos de la Sociedad Misionera Sudamericana trabajaron en el Chaco y la Patagonia, herederos del esfuerzo de Allen Gardiner, que murió de hambre con sus compañeros en Tierra del Fuego en 1851.",
      },
      {
        type: "p",
        text: "El pentecostalismo llegó temprano. En octubre de 1909 tres misioneros italianos venidos de Chicago, Luigi Franciscon, Giacomo Lombardi y Lucia Menna, comenzaron a predicar en la provincia de Buenos Aires; de su obra nacieron las Asambleas Cristianas. En enero de 1910 la canadiense Alice Wood empezó en Gualeguaychú (Entre Ríos) un trabajo que en 1914 se afilió a las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas). Durante décadas, sin embargo, los pentecostales fueron grupos pequeños y poco visibles.",
      },
      { type: "h2", text: "1954: la campaña de Tommy Hicks" },
      {
        type: "p",
        text: "El primer gran punto de inflexión fue la campaña del evangelista pentecostal estadounidense Tommy Hicks en Buenos Aires en 1954. Los líderes locales dudaban de que se llenara un estadio grande; Hicks consiguió el permiso a través del presidente Juan Domingo Perón, y las reuniones reunieron a cientos de miles de personas, aunque las cifras de asistencia y conversiones que circularon entonces eran exageradas. La campaña también mostró las tensiones entre denominaciones: no todas las iglesias la apoyaron. Su efecto más duradero fue dar visibilidad pública a un pentecostalismo que hasta entonces vivía en los márgenes.",
      },
      { type: "h2", text: "El avivamiento argentino (1980-2000)" },
      {
        type: "p",
        text: "El segundo punto de inflexión llegó con el fin de la dictadura. Tras la derrota en la guerra de Malvinas de 1982, muchos argentinos buscaban esperanza. Carlos Annacondia, un empresario convertido en 1979, realizó su primera campaña en 1981 en Bernal, en el Gran Buenos Aires, y su campaña de 1984 en La Plata, que duró ocho meses, se convirtió en un símbolo. Le siguieron otros evangelistas y pastores, y en los noventa el movimiento se extendió con figuras como Claudio Freidzon. El mensaje central era la victoria de Cristo sobre el pecado y los poderes del mal, con fuerte énfasis en la oración, la sanidad y la liberación.",
      },
      {
        type: "p",
        text: "Ese crecimiento se dio sobre todo en los barrios populares y en las villas, donde surgieron miles de iglesias pequeñas. Según la encuesta de Pew Research de 2013-2014, el 71 % de los protestantes argentinos se identificaba como pentecostal. Para entender ese estilo de fe, lee [la iglesia pentecostal explicada](/protestantismo/iglesia-pentecostal-explicada) y [el movimiento carismático](/protestantismo/movimiento-carismatico-protestante).",
      },
      { type: "h2", text: "Federaciones y reconocimiento público" },
      {
        type: "p",
        text: "El mundo evangélico argentino se organiza en varias federaciones. La Alianza Cristiana de Iglesias Evangélicas de la República Argentina (ACIERA) nació en 1982 y reúne a iglesias conservadoras y pentecostales; según la propia ACIERA, citada por La Nación en 2024, hay más de 25.000 iglesias evangélicas en el país. La Federación Argentina de Iglesias Evangélicas (FAIE) agrupa a iglesias históricas, y la FECEP reúne a congregaciones pentecostales. En 2024 la Ley 27.741 estableció el 31 de octubre como Día de las Iglesias Evangélicas y Protestantes (ver [Día de la Reforma](/protestantismo/dia-de-la-reforma-31-de-octubre)).",
      },
      { type: "h2", text: "Los evangélicos en Argentina en cifras" },
      {
        type: "ul",
        items: [
          "CEIL-CONICET (2019): 62,9 % católicos, 15,3 % evangélicos, 18,9 % sin religión. Los evangélicos sobresalen en la Patagonia y el noreste.",
          "Pew Research (2013-2014): 71 % católicos y 15 % protestantes.",
          "Pew Research (2024): 58 % católicos y 24 % sin afiliación religiosa, un grupo que ya supera a los protestantes.",
        ],
      },
      { type: "h2", text: "Desafíos actuales" },
      {
        type: "ul",
        items: [
          "Secularización: Argentina es uno de los países de la región donde más crece la población sin religión.",
          "Personalismo: muchas iglesias dependen de un pastor carismático, sin ancianos ni rendición de cuentas.",
          "Prosperidad y espectáculo: una parte del mensaje evangélico se centró en el éxito material; ver [teología de la prosperidad](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia).",
          "Formación bíblica: el crecimiento rápido dejó una generación de líderes con poca preparación teológica.",
          "Unidad: las diferencias entre iglesias históricas, pentecostales y neopentecostales siguen pesando.",
        ],
      },
      {
        type: "p",
        text: "Pablo pidió a los efesios estar «Solícitos a guardar la unidad del Espíritu en el vínculo de la paz» (Efesios 4:3, RV1909). Para una iglesia tan diversa, esa unidad no es uniformidad, sino un evangelio común.",
      },
      { type: "h2", text: "Una fe de barrio" },
      {
        type: "p",
        text: "Detrás de las cifras hay una realidad muy concreta: miles de pequeñas iglesias en barrios populares, garajes convertidos en templos y pastores que trabajan toda la semana en otro oficio. Para muchas familias, la congregación es una red de apoyo frente a la pobreza, las adicciones y la violencia, y un lugar donde los jóvenes encuentran sentido. La encuesta del CEIL-CONICET de 2019 encontró que dos de cada diez evangélicos tienen entre 18 y 29 años, una proporción que muestra una fe con fuerte presencia juvenil. El desafío es que ese crecimiento se traduzca en discípulos que conozcan la Biblia, sostengan su fe en la universidad y en el trabajo, y sirvan a su barrio con integridad.",
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Argentina" },
      {
        type: "ul",
        items: [
          "Averigua si la iglesia pertenece a una denominación o federación y si tiene una confesión de fe clara.",
          "Valora la predicación que explica la Biblia por encima de los testimonios espectaculares.",
          "Pregunta por el gobierno de la iglesia: ¿hay [diáconos y ancianos](/protestantismo/diaconos-y-ancianos-en-la-iglesia) o solo un pastor?",
          "Observa cómo trata la iglesia a los pobres del barrio y a los nuevos.",
        ],
      },
      {
        type: "p",
        text: "Puedes profundizar en [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica). Muchos argentinos evangélicos viven hoy fuera del país; si es tu caso, mira [protestantes en España](/protestantismo/protestantes-en-espana) y [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-chile-historia",
    title: "Evangélicos en Chile: historia, pentecostalismo y Censo 2024",
    description:
      "Historia de los evangélicos en Chile: de Valparaíso y la ley de 1865 al avivamiento de 1909, la ley de culto de 1999, el Censo 2024 y cómo elegir una iglesia.",
    keywords:
      "evangélicos en Chile, historia de los evangélicos en Chile, porcentaje de evangélicos en Chile censo 2024, pentecostalismo chileno, iglesias evangélicas en Chile",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en Chile según el Censo 2024?",
        a: "El Censo 2024 del INE registró que un 16,3 % de las personas de 15 años o más se identifica como evangélica o protestante (2.466.607 personas), frente a un 15,1 % en 2002. Los católicos bajaron al 54 % y quienes no tienen religión subieron al 25,8 %.",
      },
      {
        q: "¿Por qué el 31 de octubre es feriado en Chile?",
        a: "La Ley 20.299, de 2008, declaró feriado el 31 de octubre para conmemorar el Día Nacional de las Iglesias Evangélicas y Protestantes, en el aniversario de la Reforma.",
      },
      {
        q: "¿Qué es la Ley 19.638?",
        a: "Es la ley que establece normas sobre la constitución jurídica de las iglesias y organizaciones religiosas, publicada el 14 de octubre de 1999. Se la conoce como ley de culto y permitió a las iglesias evangélicas obtener personalidad jurídica de derecho público.",
      },
    ],
    sources: [
      {
        label: "INE Chile — Resultados del Censo 2024 (cuarta entrega, 2025)",
        url: "https://www.ine.gob.cl/sala-de-prensa/prensa/general/noticia/2025/06/30/censo-2024-aumenta-la-escolaridad-a-12-1-a%C3%B1os-superando-el-umbral-de-educaci%C3%B3n-obligatoria-en-chile",
      },
      { label: "Memoria Chilena — Las iglesias evangélicas en Chile (1819-2002)", url: "https://www.memoriachilena.gob.cl/602/w3-article-712.html" },
      {
        label: "Memoria Chilena — Ley interpretativa de libertad de cultos (1865)",
        url: "https://www.memoriachilena.gob.cl/602/w3-article-94949.html",
      },
      {
        label: "PROLADES — A Chronology of Protestant Beginnings in Chile: 1811-2003",
        url: "https://www.ranchocolibri.net/prolades/encyclopedia/historical/chi-chron.pdf",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Chile tiene una de las historias evangélicas más originales del continente. Aquí el pentecostalismo no llegó importado: nació en 1909 dentro de una iglesia metodista de Valparaíso y se extendió con predicadores chilenos, sin dinero extranjero, por cerros, poblaciones y campos. Hoy, según el Censo 2024 del INE, el 16,3 % de las personas de 15 años o más se identifica como evangélica o protestante, unos 2,5 millones de personas. Esta guía recorre esa historia, desde los primeros cultos en el puerto hasta el feriado evangélico del 31 de octubre, y ofrece consejos para encontrar una iglesia sana.",
      },
      { type: "h2", text: "El puerto de Valparaíso y la ley de 1865" },
      {
        type: "p",
        text: "La Constitución de 1833 declaraba la religión católica oficial y excluía el culto público de cualquier otra. Aun así, el protestantismo entró por el comercio. En 1821 el escocés Diego Thomson llegó invitado por Bernardo O'Higgins para difundir el método lancasteriano de educación (ver [Diego Thomson y las sociedades bíblicas](/protestantismo/diego-thomson-y-las-sociedades-biblicas)). Desde 1825 hubo cultos anglicanos entre marinos y residentes extranjeros en Valparaíso, y en 1845 llegó el congregacionalista estadounidense David Trumbull, que fundó en 1847 la Union Church; su capilla de 1855 es considerada el primer templo protestante construido en la costa del Pacífico sudamericano.",
      },
      {
        type: "p",
        text: "Trumbull fue además un defensor tenaz de la libertad religiosa. La ley interpretativa del 27 de julio de 1865 permitió a los no católicos practicar su culto en edificios de propiedad particular y sostener escuelas para sus hijos. No era libertad plena, pero abrió una puerta. En el sur, los colonos alemanes llegados desde 1846 formaron congregaciones [luteranas](/protestantismo/iglesia-luterana-explicada).",
      },
      { type: "h2", text: "Misiones en castellano" },
      {
        type: "p",
        text: "En la segunda mitad del siglo XIX los presbiterianos organizaron congregaciones de habla hispana, y desde fines de ese siglo los metodistas episcopales extendieron su obra con escuelas como el Santiago College. Llegaron también bautistas, adventistas y la Alianza Cristiana y Misionera. Las leyes laicas de la década de 1880, que crearon el matrimonio civil y los cementerios laicos, aliviaron la situación de los disidentes. La separación formal entre la Iglesia y el Estado llegó con la Constitución de 1925.",
      },
      { type: "h2", text: "1909: el avivamiento de Valparaíso" },
      {
        type: "p",
        text: "El misionero metodista Willis C. Hoover pastoreaba la iglesia metodista de Valparaíso cuando, en 1909, su congregación vivió un avivamiento con oración intensa, conversiones, hablar en lenguas y otras manifestaciones. La conferencia metodista vio esas prácticas con recelo y la ruptura fue inevitable: según Memoria Chilena, el 12 de septiembre de 1909 nació la Iglesia Metodista Pentecostal, con Hoover como pastor principal. Puedes leer la historia completa en [la Iglesia Metodista Pentecostal de Chile](/protestantismo/iglesia-metodista-pentecostal-de-chile).",
      },
      {
        type: "p",
        text: "Lo notable del pentecostalismo chileno es que conservó mucho del metodismo (bautismo de niños, organización conferencial, himnos) y se volvió profundamente nacional. Sus pastores solían ser obreros sin estudios formales, formados en la práctica de la predicación callejera. Con el tiempo hubo divisiones, de donde nacieron la Iglesia Evangélica Pentecostal y muchas otras corporaciones. En 1975 se inauguró en Santiago la Catedral Evangélica, conocida como Catedral de Jotabeche, y desde ese año se celebra un Te Deum evangélico al que asisten las autoridades del país.",
      },
      {
        type: "p",
        text: "El libro de los Hechos recuerda que los primeros creyentes, dispersados por la persecución, «iban por todas partes anunciando la palabra» (Hechos 8:4, RV1909). Esa imagen describe bien a los evangélicos chilenos que salían en grupos a predicar en plazas y esquinas, una costumbre que todavía se ve los domingos.",
      },
      { type: "h2", text: "Reconocimiento legal: 1999 y 2008" },
      {
        type: "p",
        text: "Durante casi todo el siglo XX, las iglesias evangélicas solo podían organizarse como corporaciones de derecho privado, mientras la Iglesia católica conservaba un estatuto de derecho público. La Ley 19.638, publicada el 14 de octubre de 1999 y conocida como ley de culto, estableció normas sobre la constitución jurídica de iglesias y organizaciones religiosas y les permitió inscribirse con personalidad jurídica de derecho público. En 2008, la Ley 20.299 declaró feriado el 31 de octubre, Día Nacional de las Iglesias Evangélicas y Protestantes (ver [Día de la Reforma](/protestantismo/dia-de-la-reforma-31-de-octubre)).",
      },
      { type: "h2", text: "Los evangélicos en Chile en cifras" },
      {
        type: "ul",
        items: [
          "Censo 2024 (INE, personas de 15 años o más): 54 % católicos, 16,3 % evangélicos o protestantes, 25,8 % sin religión.",
          "Evolución censal evangélica: 13,2 % en 1992, 15,1 % en 2002 y 16,3 % en 2024.",
          "Pew Research (2024): 46 % católicos, 19 % protestantes y 33 % sin afiliación religiosa.",
        ],
      },
      {
        type: "p",
        text: "La lectura es clara: el mundo evangélico chileno se estabilizó, mientras el gran cambio es el crecimiento de quienes no tienen religión, que pasaron del 8,3 % en 2002 al 25,8 % en 2024.",
      },
      { type: "h2", text: "Desafíos de la iglesia evangélica chilena" },
      {
        type: "ul",
        items: [
          "Secularización acelerada, sobre todo entre jóvenes urbanos y universitarios.",
          "Transmisión generacional: hijos de familias pentecostales que dejan de congregarse.",
          "Formación teológica de pastores en iglesias que tradicionalmente valoraban más la experiencia que el estudio.",
          "Fragmentación institucional: miles de corporaciones evangélicas pequeñas, con pocos espacios comunes.",
          "Presencia pública: el desafío de hablar con voz propia sin identificarse con un sector político.",
          "Prosperidad: algunos ministerios nuevos importan promesas de éxito material; ver [teología de la prosperidad](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia).",
        ],
      },
      { type: "h2", text: "Una cultura evangélica propia" },
      {
        type: "p",
        text: "Durante buena parte del siglo XX, ser evangélico en Chile significaba pertenecer a una minoría popular, a menudo mirada con desdén. Los creyentes se reconocían por la Biblia bajo el brazo, los himnos cantados con guitarras en la calle y una ética estricta: no beber, no fumar, cuidar a la familia y trabajar con honradez. Esa identidad dio dignidad a muchos obreros y campesinos que encontraron en la iglesia un lugar donde su voz contaba: cualquier hermano podía llegar a predicar y, con el tiempo, a pastorear.",
      },
      {
        type: "p",
        text: "Hoy esa cultura convive con un país más secular, más urbano y más diverso. Muchas iglesias pentecostales tradicionales enfrentan el reto de mantener su fervor sin quedar encerradas en costumbres del pasado, mientras surgen congregaciones nuevas con estilos de culto contemporáneos. La pregunta de fondo es la misma que se hacían los primeros pentecostales de Valparaíso: cómo vivir una fe llena del Espíritu y, a la vez, ordenada por la Palabra. Pablo lo resumió para la iglesia de Corinto: «Empero hágase todo decentemente y con orden» (1 Corintios 14:40, RV1909).",
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Chile" },
      {
        type: "p",
        text: "En Chile conviven iglesias pentecostales tradicionales, bautistas, presbiterianas, metodistas, anglicanas, de la Alianza y congregaciones nuevas. Para elegir con sabiduría:",
      },
      {
        type: "ul",
        items: [
          "Pregunta qué cree la iglesia y si tiene una confesión de fe; la diferencia entre una iglesia pentecostal y una bautista no es solo de estilo.",
          "Asiste a varios cultos y fíjate si la Biblia ocupa el centro de la predicación.",
          "Averigua si la iglesia está inscrita según la Ley 19.638 y si rinde cuentas de sus finanzas.",
          "Busca una comunidad donde puedas servir y ser discipulado, no solo asistir.",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios, y [qué pasa en un culto evangélico](/vida-cristiana/que-pasa-en-un-culto-evangelico) ayuda a quien visita por primera vez. Si emigras, revisa [protestantes en España](/protestantismo/protestantes-en-espana) y [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-puerto-rico-historia",
    title: "Evangélicos en Puerto Rico: historia, iglesias y misión",
    description:
      "Evangélicos en Puerto Rico: la iglesia de Ponce de 1873, las misiones tras 1898, el pentecostalismo boricua, cifras de Pew y cómo elegir iglesia.",
    keywords:
      "evangélicos en Puerto Rico, historia del protestantismo en Puerto Rico, iglesias evangélicas en Puerto Rico, pentecostales en Puerto Rico, primera iglesia protestante de Puerto Rico",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Qué porcentaje de puertorriqueños es protestante?",
        a: "La encuesta de Pew Research de 2013-2014 encontró que el 33 % de los adultos en Puerto Rico se identificaba como protestante y el 56 % como católico. Es una de las proporciones protestantes más altas del mundo hispanohablante.",
      },
      {
        q: "¿Cuál fue la primera iglesia protestante de Puerto Rico?",
        a: "La Iglesia de la Santísima Trinidad, en Ponce, de tradición anglicana. Sus primeros cultos se celebraron en 1873, cuando la isla aún era colonia española, y a menudo se la menciona como la iglesia protestante más antigua de América Latina.",
      },
      {
        q: "¿Quién llevó el pentecostalismo a Puerto Rico?",
        a: "Juan L. Lugo, un puertorriqueño convertido en Hawái, llegó a la isla en 1916 junto con Salomón Feliciano y comenzó a predicar en Santurce y luego en Ponce. De su obra nació la Iglesia de Dios Pentecostal.",
      },
    ],
    sources: [
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
      {
        label: "PROLADES — Cronología de los comienzos de la obra protestante en Puerto Rico (2012)",
        url: "https://www.ranchocolibri.net/prolades/hs-usa/AETH/Puerto%20Rico/pri-chron-revised-bilingual-v2.pdf",
      },
      {
        label: "Christian History Institute — Juan Lugo led Puerto Rico's Pentecostal surge",
        url: "https://christianhistoryinstitute.org/dailystory/permalink/juan-lugo-led-peurto-ricos-pentecostal-surge",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Puerto Rico es uno de los lugares del mundo hispano donde la fe evangélica tiene más peso: según la encuesta de Pew Research de 2013-2014, un 33 % de los adultos se identificaba como protestante. Su historia es distinta a la del resto de América Latina porque está ligada a un cambio de soberanía. Bajo España, el protestantismo fue casi imposible; después de 1898, con la llegada de Estados Unidos, las misiones se multiplicaron. Pero lo más característico vino después: un pentecostalismo puertorriqueño que, desde 1916, creó iglesias propias y envió misioneros a Nueva York, al Caribe y a medio continente. Esta guía resume esa historia y ofrece consejos para elegir iglesia en la isla.",
      },
      { type: "h2", text: "Bajo España: la iglesia de Ponce" },
      {
        type: "p",
        text: "Durante casi cuatro siglos la isla solo permitió el culto católico. Hubo cultos protestantes breves durante ocupaciones extranjeras, como la británica de 1598 o la holandesa de 1625, pero no dejaron comunidad. La Revolución española de 1868 decretó la tolerancia religiosa, y en ese breve espacio residentes de origen británico y caribeño levantaron en Ponce la Iglesia de la Santísima Trinidad, de tradición [anglicana](/protestantismo/iglesia-anglicana-episcopal). Sus primeros cultos se celebraron en 1873 en un edificio de madera y metal. Con la restauración monárquica su situación legal volvió a ser precaria, pero la congregación sobrevivió. Suele citarse como la iglesia protestante más antigua de América Latina.",
      },
      { type: "h2", text: "1898: llegan las misiones" },
      {
        type: "p",
        text: "Tras la guerra hispano-estadounidense de 1898, misioneros presbiterianos, bautistas, metodistas, episcopales, discípulos de Cristo y luteranos, entre otros, llegaron casi al mismo tiempo que el ejército. Para no competir entre sí, las juntas misioneras acordaron repartirse la isla por regiones, de modo que en muchos pueblos la primera iglesia evangélica fue la de una sola denominación. Por eso todavía hoy algunas zonas tienen una fuerte presencia bautista, otras presbiteriana o metodista. Puedes conocer estas familias en [las principales denominaciones protestantes](/protestantismo/principales-denominaciones-protestantes).",
      },
      {
        type: "p",
        text: "Las misiones fundaron escuelas, hospitales e institutos de formación. En 1905 se creó una federación de iglesias evangélicas que, tras varios cambios de nombre, en 1954 adoptó el de Concilio Evangélico de Puerto Rico. El 11 de septiembre de 1919 nació el Seminario Evangélico de Puerto Rico, de la unión de varios institutos teológicos de distintas tradiciones; todavía lo sostienen iglesias bautistas, metodistas, luteranas y presbiterianas, entre otras.",
      },
      {
        type: "p",
        text: "La relación con Estados Unidos dejó también una tensión que los historiadores puertorriqueños han estudiado: para algunos, el protestantismo llegó asociado a la americanización; otros subrayan que muy pronto pastores y laicos boricuas tomaron el liderazgo y formaron iglesias con identidad propia.",
      },
      { type: "h2", text: "1916: el pentecostalismo boricua" },
      {
        type: "p",
        text: "El cambio más profundo llegó con Juan L. Lugo, un puertorriqueño que había conocido el pentecostalismo entre trabajadores emigrados a Hawái. En 1916 volvió a la isla con Salomón Feliciano; comenzó a predicar en Santurce y luego en Ponce, donde se organizó la primera iglesia pentecostal de la isla. De esa obra nació la Iglesia de Dios Pentecostal, que estuvo afiliada a las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) entre 1921 y 1956 y luego siguió como denominación puertorriqueña autónoma, con un instituto bíblico, el Instituto Mizpa, que hoy es la Universidad Pentecostal Mizpa.",
      },
      {
        type: "p",
        text: "Otro fruto característico es el Movimiento Misionero Mundial, constituido en Puerto Rico el 4 de febrero de 1963 por el pastor Luis M. Ortiz, que antes había servido como misionero en Cuba entre 1944 y 1960. Hoy está presente en decenas de países. Puerto Rico se convirtió así en un centro que envía misioneros, no solo en uno que los recibe. La promesa de Jesús describe bien esa vocación: «me sereís testigos en Jerusalem, y en toda Judea, y Samaria, y hasta lo último de la tierra» (Hechos 1:8, RV1909).",
      },
      { type: "h2", text: "La diáspora: Nueva York y más allá" },
      {
        type: "p",
        text: "La gran migración puertorriqueña del siglo XX llevó estas iglesias a Nueva York, Chicago, Filadelfia y Florida. Muchas de las primeras congregaciones pentecostales hispanas de la costa este de Estados Unidos fueron fundadas por boricuas, y todavía hoy pastores puertorriqueños lideran redes de iglesias en el continente. Esa historia se cuenta en [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos).",
      },
      { type: "h2", text: "El panorama evangélico actual en Puerto Rico" },
      {
        type: "ul",
        items: [
          "Pew Research (2013-2014): 56 % católicos, 33 % protestantes y 8 % sin afiliación religiosa.",
          "El 38 % de los protestantes de la isla había sido criado católico, según la misma encuesta.",
          "Conviven iglesias históricas, pentecostales puertorriqueñas, denominaciones pentecostales internacionales y congregaciones independientes y carismáticas.",
        ],
      },
      {
        type: "p",
        text: "Para conocer el estilo de culto pentecostal, muy presente en la isla, lee [la iglesia pentecostal explicada](/protestantismo/iglesia-pentecostal-explicada) y [la Iglesia de Dios (Cleveland)](/protestantismo/iglesia-de-dios-cleveland-explicada), una denominación distinta de la Iglesia de Dios Pentecostal pero con raíces similares.",
      },
      { type: "h2", text: "Desafíos para las iglesias de la isla" },
      {
        type: "ul",
        items: [
          "Emigración: la pérdida de población, acelerada tras los huracanes y las crisis económicas, vació muchas congregaciones, sobre todo en pueblos pequeños.",
          "Envejecimiento de las iglesias históricas y relevo pastoral.",
          "Secularización de los jóvenes, cada vez más cercana al patrón de Estados Unidos.",
          "Prosperidad y espectáculo en algunos ministerios mediáticos; ver [teología de la prosperidad](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia).",
          "Participación pública: las iglesias opinan con frecuencia en debates sociales; el reto es hacerlo con verdad y caridad, sin convertirse en brazo de un partido.",
        ],
      },
      { type: "h2", text: "Una fe que cruza el mar" },
      {
        type: "p",
        text: "La historia evangélica puertorriqueña está hecha de viajes. Juan L. Lugo conoció el evangelio lejos de su isla y volvió para predicarlo; Luis M. Ortiz sirvió años en Cuba antes de fundar un movimiento misionero desde Puerto Rico; y millones de boricuas llevaron su fe a Nueva York, Chicago u Orlando. Esa movilidad hizo de las iglesias de la isla un puente entre América Latina y Estados Unidos: forman pastores, envían misioneros y reciben de vuelta a quienes regresan.",
      },
      {
        type: "p",
        text: "También ha hecho de la iglesia un lugar de resistencia en tiempos difíciles. En las emergencias de los últimos años, muchas congregaciones abrieron sus templos para repartir agua, alimentos y consuelo, y acompañaron a los ancianos que se quedaron solos cuando sus hijos emigraron. Esa diaconía silenciosa es, quizá, el mejor testimonio del protestantismo puertorriqueño: una fe que no solo canta con fervor los domingos, sino que se arremanga el lunes.",
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Puerto Rico" },
      {
        type: "ul",
        items: [
          "Averigua a qué denominación o concilio pertenece la iglesia y si el pastor rinde cuentas a alguien.",
          "Escucha si la predicación explica la Escritura o se limita a motivar.",
          "Pregunta por la escuela bíblica, los grupos pequeños y el discipulado de nuevos creyentes.",
          "Observa cómo sirve la iglesia a su comunidad, especialmente en emergencias y a los ancianos que se quedan solos.",
          "Si te mudas al continente, pide a tu pastor que te conecte con una congregación de confianza allá.",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios. Y si tu camino te lleva a Europa, [protestantes en España](/protestantismo/protestantes-en-espana) explica cómo es la vida de iglesia allí.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-peru-historia",
    title: "Evangélicos en el Perú: historia, libertad religiosa y presente",
    description:
      "Historia de los evangélicos en el Perú: el caso Penzotti, la reforma de 1915, el CONEP, la violencia de Sendero, el Censo 2017 y cómo elegir una iglesia sana.",
    keywords:
      "evangélicos en el Perú, historia de la iglesia evangélica en el Perú, Francisco Penzotti, cuántos evangélicos hay en el Perú, libertad religiosa en el Perú",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en el Perú?",
        a: "En el Censo 2017 del INEI, alrededor del 14 % de la población respondió «cristiano/evangélico» y algo más del 76 % «católico». La encuesta de Pew Research de 2013-2014 encontró un 17 % de protestantes, y la de 2024 confirmó que los protestantes son el segundo grupo religioso del país.",
      },
      {
        q: "¿Quién fue Francisco Penzotti?",
        a: "Un colportor de la Sociedad Bíblica Americana, de origen italiano, que difundió la Biblia en el Perú. Estuvo preso en el Callao desde julio de 1890 hasta el 28 de marzo de 1891, acusado de infringir el artículo 4 de la Constitución, que prohibía el culto público no católico. Su caso impulsó el debate sobre la libertad religiosa.",
      },
      {
        q: "¿Qué es el CONEP?",
        a: "El Concilio Nacional Evangélico del Perú, fundado en 1940. Agrupa a denominaciones y organizaciones evangélicas y adoptó desde su origen el término «evangélico» como identidad común.",
      },
      {
        q: "¿Qué ley regula la libertad religiosa en el Perú?",
        a: "La Ley 29635, Ley de Libertad Religiosa, publicada en el diario oficial El Peruano el 21 de diciembre de 2010, junto con su reglamento vigente.",
      },
    ],
    sources: [
      {
        label: "PROLADES — A Chronology of Protestant Beginnings: Peru (Clifton L. Holland)",
        url: "https://www.ranchocolibri.net/prolades/encyclopedia/historical/per-chron.pdf",
      },
      {
        label: "Pew Research Center — Catholicism Has Declined in Latin America Over the Past Decade (2026)",
        url: "https://www.pewresearch.org/religion/2026/01/21/catholicism-has-declined-in-latin-america-over-the-past-decade/",
      },
      { label: "Consejo Mundial de Iglesias — Concilio Nacional Evangélico del Perú", url: "https://www.oikoumene.org/member-churches/latin-america/peru" },
      {
        label: "Christianity Today — Evangelical Politics, Peruvian Style (1990)",
        url: "https://www.christianitytoday.com/1990/07/south-america-evangelical-politics-peruvian-style/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "En el Perú, los evangélicos son el segundo grupo religioso del país: en el Censo 2017 del INEI alrededor del 14 % de la población se declaró «cristiano/evangélico». Llegar ahí costó más de un siglo. Hasta 1915 la Constitución prohibía el culto público de cualquier religión distinta de la católica, y un colportor de Biblias pasó ocho meses preso por predicar en el Callao. En el siglo XX las iglesias crecieron en la sierra, la selva y las barriadas de Lima, y sufrieron la violencia del conflicto armado. Esta guía recorre esa historia, explica el panorama actual y da consejos para encontrar una iglesia sana.",
      },
      { type: "h2", text: "Biblias y capellanías (1812-1880)" },
      {
        type: "p",
        text: "Según la cronología de PROLADES, la Sociedad Bíblica Británica y Extranjera distribuía Escrituras desde 1812, y en 1822 llegó Diego Thomson, invitado a organizar escuelas con el método lancasteriano en los primeros años de la república (ver [Diego Thomson y las sociedades bíblicas](/protestantismo/diego-thomson-y-las-sociedades-biblicas)). Durante décadas, la presencia protestante se limitó a capillas para extranjeros: cultos anglicanos en Lima desde 1849 y luteranos suecos en el Callao desde 1858. Eran comunidades toleradas porque no predicaban en castellano.",
      },
      { type: "h2", text: "El caso Penzotti y la libertad de cultos" },
      {
        type: "p",
        text: "El cambio vino de la mano de un colportor. Francisco Penzotti, nacido en Italia en 1851 y convertido en una iglesia metodista de Montevideo, llegó al Callao en 1888 como agente de la Sociedad Bíblica Americana, junto con el colportor J. B. Arancet. En 1889 fundó la iglesia metodista del Callao, y por celebrar sus cultos fue detenido en julio de 1890, acusado de infringir el artículo 4 de la Constitución, que reconocía al catolicismo como religión del Estado y prohibía el culto público de otras fes. Permaneció preso hasta el 28 de marzo de 1891. Logias, liberales y gobiernos extranjeros se interesaron por su caso, que generó debate dentro y fuera del país y se convirtió en símbolo de la lucha por la libertad religiosa; la historia de estos pioneros se cuenta en [colportores bíblicos en América Latina](/protestantismo/colportores-biblicos-en-america-latina).",
      },
      {
        type: "p",
        text: "Pablo, preso por el evangelio, escribió que «la palabra de Dios no está presa» (2 Timoteo 2:9, RV1909). El caso Penzotti lo ilustra: la cárcel dio más visibilidad a la Biblia que nunca. En 1915 una reforma constitucional suprimió la prohibición del culto público no católico, y la Constitución de 1933 reconoció la libertad de las demás religiones para ejercer sus cultos.",
      },
      { type: "h2", text: "Misiones y una iglesia nacional (1890-1940)" },
      {
        type: "p",
        text: "En 1891 la junta misionera metodista envió a Thomas B. Wood, el mismo pastor bajo cuyo ministerio Penzotti se había convertido en Montevideo. Llegaron después la Unión Evangélica de Sudamérica, de raíz británica, en la que trabajó el escocés John Ritchie, gran impulsor de la Iglesia Evangélica Peruana, hoy una de las denominaciones más extendidas en el interior del país; los nazarenos en 1914; y las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) en 1919. En 1916 llegó John A. Mackay, misionero presbiteriano de la Iglesia Libre de Escocia, que fundó en Lima un colegio, hoy el Colegio San Andrés, y fue un influyente pensador del protestantismo latinoamericano.",
      },
      {
        type: "p",
        text: "En 1940 las iglesias fundaron el Concilio Nacional Evangélico del Perú (CONEP). Según el investigador Juan Fonseca, ese año el término «evangélico» se consolidó como identidad común de las distintas denominaciones protestantes del país.",
      },
      { type: "h2", text: "La violencia de 1980-2000" },
      {
        type: "p",
        text: "El conflicto armado interno golpeó con dureza a las iglesias de la sierra, sobre todo en Ayacucho. La Comisión de la Verdad y Reconciliación (CVR) concluyó en 2003 que las iglesias evangélicas fueron víctimas de la violencia tanto de los grupos subversivos como de miembros de las Fuerzas Armadas. Entre los casos que documentó está la ejecución extrajudicial de creyentes evangélicos en Callqui (Huanta) en agosto de 1984. La CVR señaló también que muchos líderes evangélicos, sin formación académica, asumieron un rol pastoral en las zonas más afectadas, acompañando a viudas, huérfanos y desplazados.",
      },
      { type: "h2", text: "Vida pública y marco legal" },
      {
        type: "p",
        text: "En 1990 la presencia evangélica se hizo visible en la política: el pastor bautista Carlos García, que había presidido el CONEP, fue electo segundo vicepresidente, y al menos una docena de evangélicos llegaron al Congreso. En ese momento, según la revista Christianity Today, los evangélicos eran alrededor del 5 % de la población. La experiencia dejó lecciones mixtas, y muchos líderes insisten desde entonces en distinguir entre el testimonio de la iglesia y la carrera política de sus miembros.",
      },
      {
        type: "p",
        text: "La Ley 29635 de Libertad Religiosa, publicada el 21 de diciembre de 2010, reconoce la libertad de religión y establece un registro de entidades religiosas. Las iglesias evangélicas valoraron el avance, aunque han pedido igualdad plena de trato con la Iglesia católica, que mantiene un acuerdo con el Estado desde 1980.",
      },
      { type: "h2", text: "Los evangélicos en Perú en cifras" },
      {
        type: "ul",
        items: [
          "INEI, Censo 2017: algo más del 76 % católicos y alrededor del 14 % cristianos/evangélicos.",
          "Pew Research (2013-2014): 76 % católicos y 17 % protestantes; unos dos tercios de los protestantes fueron criados católicos.",
          "Pew Research (2024): 67 % católicos y 12 % sin afiliación; los protestantes son el segundo grupo del país.",
        ],
      },
      { type: "h2", text: "Desafíos de la iglesia evangélica peruana" },
      {
        type: "ul",
        items: [
          "Formación pastoral en la sierra y la Amazonía, donde muchos pastores sirven sin sueldo ni estudios formales.",
          "Prosperidad en algunos ministerios urbanos; ver [teología de la prosperidad](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia).",
          "Divisiones frecuentes y poca cooperación entre denominaciones.",
          "Migración interna y externa: familias que dejan su comunidad de fe al mudarse a Lima o al extranjero.",
          "Lenguas originarias: el desafío de discipular en quechua, aimara y lenguas amazónicas.",
        ],
      },
      { type: "h2", text: "Lecciones del camino peruano" },
      {
        type: "p",
        text: "La historia evangélica del Perú enseña al menos tres cosas. Primero, que la libertad religiosa se conquistó con paciencia, y no por la fuerza: colportores encarcelados, debates en la prensa y reformas legales lentas. Segundo, que la iglesia arraigó cuando el liderazgo pasó a manos peruanas, en la sierra y en la selva, con pastores que hablaban la lengua del pueblo. Y tercero, que en los años más oscuros de la violencia muchas congregaciones pequeñas fueron refugio y consuelo para comunidades enteras. Recordar esa herencia ayuda a las iglesias urbanas de hoy a no olvidar a sus hermanos del interior, que muchas veces sostienen la fe con muy pocos recursos.",
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en el Perú" },
      {
        type: "ul",
        items: [
          "Pregunta a qué denominación pertenece la iglesia y si forma parte del CONEP o de otra red con supervisión.",
          "Busca predicación bíblica: los creyentes de Berea «recibieron la palabra con toda solicitud, escudriñando cada día las Escrituras, si estas cosas eran así» (Hechos 17:11, RV1909).",
          "Fíjate en el trato del dinero y en la transparencia de las finanzas.",
          "Valora la vida comunitaria: grupos pequeños, escuela dominical y ayuda mutua.",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios, y [las principales denominaciones protestantes](/protestantismo/principales-denominaciones-protestantes) te ayuda a entender los nombres. Si emigras, revisa [protestantes en España](/protestantismo/protestantes-en-espana) y [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-el-salvador-historia",
    title: "Evangélicos en El Salvador: historia, guerra y crecimiento",
    description:
      "Evangélicos en El Salvador: misiones desde 1896, pentecostalismo temprano, la guerra civil, las grandes iglesias, cifras actuales y cómo elegir iglesia.",
    keywords:
      "evangélicos en El Salvador, historia de la iglesia evangélica en El Salvador, porcentaje de evangélicos en El Salvador, iglesias evangélicas salvadoreñas, protestantismo en El Salvador",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Qué porcentaje de salvadoreños es evangélico?",
        a: "La encuesta de Pew Research de 2013-2014 encontró un 36 % de protestantes y un 50 % de católicos. El informe de Latinobarómetro publicado en 2026 sitúa a los evangélicos en torno al 42 %, entre los tres países más evangélicos de América Latina.",
      },
      {
        q: "¿Cuándo llegaron los primeros misioneros evangélicos a El Salvador?",
        a: "La Misión Centroamericana envió sus primeros misioneros en 1896 y fundó su primera iglesia en 1898 cerca de San Salvador. Les siguieron los cuáqueros (1902), el pentecostal canadiense Frederick Mebius (1904-1905) y los bautistas estadounidenses (1911).",
      },
      {
        q: "¿Por qué crecieron tanto las iglesias evangélicas durante la guerra?",
        a: "Los estudiosos señalan varios factores: comunidades pequeñas que ofrecían refugio y apoyo en medio de la violencia, un liderazgo local sin barreras de formación formal, un mensaje de conversión personal y esperanza, y el desplazamiento masivo de población hacia las ciudades.",
      },
    ],
    sources: [
      {
        label: "PROLADES — Historical Profile of Protestantism in El Salvador (Clifton L. Holland)",
        url: "https://ranchocolibri.net/prolades/cra/regions/cam/els/salvador.html",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
      { label: "Latinobarómetro — La religión en América Latina 1995-2025/2026", url: "https://www.latinobarometro.org/" },
    ],
    blocks: [
      {
        type: "p",
        text: "El Salvador pasó en pocas décadas de ser un país casi enteramente católico a uno donde los evangélicos rondan dos de cada cinco adultos: la encuesta de Pew Research de 2013-2014 encontró un 36 % de protestantes, y el informe de Latinobarómetro publicado en 2026 los sitúa en torno al 42 %. Gran parte de ese cambio ocurrió durante y después de la guerra civil de 1980-1992. Pero la historia empieza antes, con misioneros que llegaron en 1896 y con uno de los primeros movimientos pentecostales de América Latina. Aquí tienes ese recorrido, el panorama actual y consejos para encontrar una iglesia sana.",
      },
      { type: "h2", text: "Los primeros misioneros (1896-1916)" },
      {
        type: "p",
        text: "La Misión Centroamericana, una agencia evangélica estadounidense, envió sus primeros misioneros en 1896 y fundó su primera iglesia en 1898, en Ilopango, cerca de la capital. En 1935 sus congregaciones formaron la Iglesia Evangélica de El Salvador, una de las más antiguas del país. Llegaron después los [cuáqueros](/protestantismo/cuaqueros-sociedad-de-los-amigos) de California (1902), los bautistas estadounidenses (1911), que organizaron la Asociación Bautista de El Salvador en 1934, y los [adventistas](/protestantismo/iglesia-adventista-del-septimo-dia), cuya primera iglesia se fundó en San Salvador en 1916.",
      },
      {
        type: "p",
        text: "Lo más llamativo fue la llegada temprana del pentecostalismo. Entre 1904 y 1905, el misionero canadiense Frederick E. Mebius empezó una red de iglesias apostólicas libres, uno de los primeros movimientos pentecostales del continente. Según PROLADES, hacia 1930 su obra tenía unas 25 congregaciones y unos 750 miembros. Si te interesa esa tradición, lee [la iglesia pentecostal explicada](/protestantismo/iglesia-pentecostal-explicada).",
      },
      { type: "h2", text: "Asambleas de Dios: la denominación más grande" },
      {
        type: "p",
        text: "A fines de la década de 1920, a petición del salvadoreño Francisco Ramírez Arbizú, las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) comenzaron a trabajar en el país, y el misionero Ralph Williams orientó su crecimiento inicial. Williams insistió en que las iglesias se sostuvieran y dirigieran a sí mismas, con pastores salvadoreños formados en institutos bíblicos sencillos. El modelo funcionó: según PROLADES, en 1978 las Asambleas de Dios tenían 531 iglesias y más de 22,000 miembros, y eran la mayor denominación evangélica del país. La [Iglesia de Dios (Cleveland)](/protestantismo/iglesia-de-dios-cleveland-explicada) llegó en 1940 y también creció con fuerza.",
      },
      { type: "h2", text: "La guerra civil y la explosión evangélica (1980-1992)" },
      {
        type: "p",
        text: "La guerra civil, que se prolongó hasta los Acuerdos de Paz de enero de 1992, causó decenas de miles de muertos y desplazó a cientos de miles de personas. En ese contexto las iglesias evangélicas crecieron como nunca. Las encuestas recopiladas por PROLADES muestran la tendencia: 16,4 % de protestantes en 1988, 25 % en 2004 y 34,4 % en 2008.",
      },
      {
        type: "p",
        text: "Las iglesias vivieron la guerra de maneras distintas. Muchas congregaciones pentecostales evitaron hablar de política y se concentraron en la oración, la conversión y el cuidado de sus miembros. Otras, como la Iglesia Luterana Salvadoreña, cuyo obispo Medardo Gómez la dirigió desde 1986, y algunas iglesias bautistas, trabajaron con refugiados y desplazados y denunciaron violaciones de derechos humanos, lo que les costó amenazas. Ambas actitudes buscaban, a su manera, ser fieles en medio del horror. Jesús dijo: «Bienaventurados los pacificadores: porque ellos serán llamados hijos de Dios» (Mateo 5:9, RV1909).",
      },
      { type: "h2", text: "Las grandes iglesias urbanas" },
      {
        type: "p",
        text: "En 1977 Sergio Solórzano fundó en San Salvador la Misión Cristiana Elim, que creció mediante una extensa red de grupos en casas y se convirtió en una de las congregaciones más grandes del continente; desde 1997 la pastorea Mario Vega. Hacia 1978 Edgar López Bertrand, conocido como «Hermano Toby», fundó el Tabernáculo Bíblico Bautista Amigos de Israel. Junto a ellas existen cientos de denominaciones pequeñas y miles de congregaciones de barrio; en 1993 el Consejo Nacional Evangélico (CONESAL) reportaba 98 denominaciones y unas 4,200 congregaciones.",
      },
      { type: "h2", text: "Iglesias, pandillas y vida pública" },
      {
        type: "p",
        text: "En las últimas décadas, la violencia de las pandillas marcó la vida de muchas comunidades. Investigadores como el sociólogo Robert Brenneman han documentado que la conversión y el compromiso con una iglesia evangélica fueron, para algunos jóvenes, una de las pocas salidas aceptadas por las propias pandillas. Muchas congregaciones sostienen ministerios en cárceles y barrios difíciles. En la vida pública hay evangélicos con posiciones políticas muy distintas; la tarea de la iglesia es acompañar a las víctimas, decir la verdad y orar por las autoridades, sin convertirse en vocera de ningún gobierno ni de su oposición.",
      },
      { type: "h2", text: "Los evangélicos en El Salvador en cifras" },
      {
        type: "ul",
        items: [
          "Pew Research (2013-2014): 50 % católicos, 36 % protestantes, 12 % sin afiliación religiosa.",
          "Encuestas recopiladas por PROLADES: 16,4 % protestantes en 1988 y 34,4 % en 2008.",
          "Latinobarómetro (informe de 2026): evangélicos alrededor del 42 %.",
        ],
      },
      {
        type: "p",
        text: "Las encuestas no siempre coinciden. Una encuesta de la Universidad Francisco Gavidia realizada a comienzos de 2025 llegó a situar a los evangélicos en un 47 % y a los católicos en un 37 %, por encima de lo que muestran otros estudios. Las diferencias dependen de la muestra y de cómo se formula la pregunta, pero todas apuntan en la misma dirección: en una sola generación, El Salvador dejó de ser un país casi enteramente católico.",
      },
      { type: "h2", text: "Desafíos para la iglesia salvadoreña" },
      {
        type: "ul",
        items: [
          "Formar discípulos y no solo asistentes: crecer en número sin crecer en madurez es un riesgo real.",
          "Prosperidad y caudillismo pastoral en algunos ministerios; ver [teología de la prosperidad](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia).",
          "Divisiones entre iglesias y escasa cooperación.",
          "Migración: comunidades enteras con familiares en Estados Unidos; muchas iglesias salvadoreñas tienen congregaciones hermanas allá.",
          "Secularización juvenil, más lenta que en el Cono Sur, pero visible en las ciudades.",
        ],
      },
      { type: "h2", text: "Lo que enseña la historia salvadoreña" },
      {
        type: "p",
        text: "La experiencia salvadoreña desmiente la idea de que las iglesias evangélicas crecieron solo por dinero extranjero. Desde muy temprano, las Asambleas de Dios y otras denominaciones apostaron por congregaciones que se sostuvieran a sí mismas, con pastores salvadoreños formados en institutos bíblicos sencillos. Ese modelo permitió que, cuando la guerra hizo difícil la presencia misionera, las iglesias siguieran creciendo con sus propios líderes.",
      },
      {
        type: "p",
        text: "La guerra también dejó cicatrices: familias divididas, comunidades desplazadas y heridas que todavía necesitan sanidad. Muchas iglesias salvadoreñas han hecho de la oración por la paz y del acompañamiento a las víctimas una parte central de su ministerio. El salmista ofrece una promesa para quienes siembran en medio del dolor: «Los que sembraron con lágrimas, con regocijo segarán» (Salmos 126:5, RV1909). La tarea pendiente es que esa cosecha se vea no solo en templos llenos, sino en una sociedad más justa y reconciliada.",
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en El Salvador" },
      {
        type: "ul",
        items: [
          "Pregunta qué cree la iglesia, a qué denominación pertenece y quién supervisa al pastor.",
          "Busca predicación que explique la Biblia y lleve a Cristo, no solo testimonios o motivación.",
          "Valora los grupos pequeños bien guiados: son una fortaleza de muchas iglesias salvadoreñas.",
          "Fíjate en la transparencia con el dinero y en el trato a los más pobres.",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios. Si tienes familia fuera del país, revisa [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos) y [protestantes en España](/protestantismo/protestantes-en-espana).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-honduras-historia",
    title: "Evangélicos en Honduras: historia y el país más evangélico",
    description:
      "Evangélicos en Honduras: Islas de la Bahía, misiones desde 1896, la Mosquitia, el crecimiento pentecostal, cifras recientes y cómo elegir iglesia.",
    keywords:
      "evangélicos en Honduras, historia de la iglesia evangélica en Honduras, Honduras país más evangélico, porcentaje de evangélicos en Honduras, Confraternidad Evangélica de Honduras",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Honduras tiene más evangélicos que católicos?",
        a: "Según el informe de Latinobarómetro sobre religión publicado en 2026, el 44 % de los hondureños se identifica como evangélico y el 38 % como católico, lo que lo convierte en el país con mayor porcentaje evangélico de América Latina en esa encuesta. La encuesta de Pew Research de 2013-2014 había encontrado un 41 % de protestantes y un 46 % de católicos.",
      },
      {
        q: "¿Dónde comenzó el protestantismo en Honduras?",
        a: "En la costa caribeña y las Islas de la Bahía, entre población de habla inglesa: hubo un misionero anglicano en Black River en 1768, una sociedad metodista en las islas en 1844-1845 y misioneros bautistas desde Belice en 1846. La obra en español empezó en 1896 con la Misión Centroamericana.",
      },
      {
        q: "¿Qué es la Confraternidad Evangélica de Honduras?",
        a: "Es la principal organización que agrupa a iglesias evangélicas del país. Según la prensa hondureña fue fundada en 1987, promueve la unidad entre iglesias, impulsa el servicio social y representa a sus miembros ante las autoridades.",
      },
    ],
    sources: [
      {
        label: "PROLADES — Historical Profile of Protestantism in Honduras (Clifton L. Holland)",
        url: "https://ranchocolibri.net/prolades/cra/regions/cam/hon/honduras.html",
      },
      { label: "Latinobarómetro — La religión en América Latina 1995-2025/2026", url: "https://www.latinobarometro.org/" },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Honduras es hoy, según el informe de Latinobarómetro publicado en 2026, el país de América Latina con mayor proporción de evangélicos: un 44 % de la población, frente a un 38 % de católicos. Hace cuarenta años, un estudio citado por PROLADES estimaba a los protestantes en un 12 %. Detrás de ese cambio hay una historia poco conocida que empieza en inglés, en las Islas de la Bahía y la costa caribeña, continúa con misiones en español desde 1896 y se acelera con el pentecostalismo. Esta guía resume esa historia, describe el panorama actual y ofrece consejos para encontrar una iglesia sana.",
      },
      { type: "h2", text: "Un comienzo en inglés: el Caribe hondureño" },
      {
        type: "p",
        text: "El primer protestantismo hondureño fue caribeño y de habla inglesa. En 1768 el misionero anglicano Christian Frederick Post llegó al asentamiento de Black River, en la costa norte. En 1844-1845 se formó la primera sociedad metodista en las Islas de la Bahía, y hacia 1860 los metodistas wesleyanos tenían allí casi mil miembros. En 1846 llegaron misioneros bautistas desde Belice. Entre 1905 y 1914 un avivamiento sumó cientos de convertidos a las iglesias bautistas de las islas. Esas congregaciones, con raíces en la [tradición metodista](/protestantismo/tradicion-metodista-wesleyana) y la [tradición bautista](/protestantismo/iglesia-bautista-explicada), siguen siendo parte de la identidad isleña.",
      },
      {
        type: "p",
        text: "Los adventistas llegaron en 1887 y, según PROLADES, para 1986 eran la mayor denominación protestante del país. En 1930 la [Iglesia Morava](/protestantismo/iglesia-morava-unitas-fratrum) comenzó a trabajar en la Mosquitia, sobre todo entre el pueblo miskito, donde todavía es la iglesia predominante en muchas comunidades.",
      },
      { type: "h2", text: "La obra en español (1896-1950)" },
      {
        type: "p",
        text: "En 1896 la Misión Centroamericana empezó a evangelizar a la población de habla hispana. En 1898 los Hermanos Libres comenzaron en la zona de San Pedro Sula con Christopher Knapp, y hacia 1986 tenían unas 164 congregaciones. Entre 1912 y 1915 los [cuáqueros](/protestantismo/cuaqueros-sociedad-de-los-amigos) se extendieron desde Guatemala hacia el occidente del país; dos misioneras, Cora Wildman y Maude Burns, llegaron a Ocotepeque en 1915.",
      },
      {
        type: "p",
        text: "El pentecostalismo llegó en 1931 con el canadiense Frederick Mebius, que ayudó a fundar las primeras iglesias pentecostales en el occidente. En 1940 llegaron los primeros misioneros de las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas), y en 1944 la [Iglesia de Dios (Cleveland)](/protestantismo/iglesia-de-dios-cleveland-explicada) comenzó en las Islas de la Bahía; en 1951 el hondureño Josué Rubio abrió su primera congregación en Tegucigalpa. En 1952 llegó la [Iglesia Cuadrangular](/protestantismo/iglesia-cuadrangular-explicada), y en la década de 1960 se extendió desde Guatemala la Iglesia Príncipe de Paz.",
      },
      { type: "h2", text: "Del 12 % al 44 %: el gran crecimiento" },
      {
        type: "p",
        text: "Un estudio de PROCADES y Visión Mundial citado por PROLADES estimaba unos 450,000 protestantes en 1986, alrededor del 11,7 % de la población. En 1997 una encuesta de CID-Gallup los situó en el 21 %; en 2013-2014 Pew Research encontró un 41 %; y en el informe de Latinobarómetro de 2026, un 44 %. El crecimiento fue sobre todo pentecostal y neopentecostal, en barrios urbanos y aldeas rurales, con pastores locales y templos sencillos.",
      },
      {
        type: "p",
        text: "Varios factores ayudan a entenderlo: la urbanización acelerada, la violencia y la crisis social, que empujaron a muchas familias a buscar comunidad y orden moral; el liderazgo laico de las iglesias pentecostales; y un mensaje directo de conversión y esperanza. Pablo resumió así la fuerza del evangelio: «Luego la fe es por el oir; y el oir por la palabra de Dios» (Romanos 10:17, RV1909).",
      },
      { type: "h2", text: "Unidad y presencia pública" },
      {
        type: "p",
        text: "La Confraternidad Evangélica de Honduras, fundada en 1987 según la prensa hondureña, agrupa a buena parte de las iglesias y representa a sus miembros ante las autoridades. Con el crecimiento, las iglesias evangélicas ganaron voz pública: participan en debates sobre la familia, la educación y la seguridad, y han sido convocadas en momentos de crisis política. Esa visibilidad es una oportunidad y un riesgo. El profeta Miqueas recuerda lo que Dios pide: «solamente hacer juicio, y amar misericordia, y humillarte para andar con tu Dios» (Miqueas 6:8, RV1909). La credibilidad de la iglesia depende más de esa justicia y humildad que de su cercanía al poder de turno.",
      },
      { type: "h2", text: "Los evangélicos en Honduras en cifras" },
      {
        type: "ul",
        items: [
          "PROCADES y Visión Mundial (1986), citado por PROLADES: unos 450,000 protestantes, cerca del 11,7 %.",
          "CID-Gallup (1997): 63 % católicos y 21 % protestantes.",
          "Pew Research (2013-2014): 46 % católicos, 41 % protestantes, 10 % sin afiliación religiosa.",
          "Latinobarómetro (informe de 2026): 44 % evangélicos y 38 % católicos.",
        ],
      },
      {
        type: "p",
        text: "Las cifras varían según la encuesta y la manera de preguntar, y conviene leerlas con prudencia. Pero todas muestran la misma dirección: en apenas una generación, Honduras pasó de ser un país abrumadoramente católico a uno donde evangélicos y católicos tienen un peso parecido, con los evangélicos ligeramente por delante en los datos más recientes.",
      },
      { type: "h2", text: "Desafíos de la iglesia hondureña" },
      {
        type: "ul",
        items: [
          "Profundidad: una iglesia mayoritaria necesita discipulado serio, no solo asistencia a cultos.",
          "Prosperidad y abusos en algunos ministerios; ver [teología de la prosperidad](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia).",
          "Violencia y migración: muchas congregaciones pierden jóvenes y familias que se van al norte.",
          "Formación de pastores, sobre todo en zonas rurales.",
          "Pueblos garífuna, miskito y otros: el reto de una iglesia que respete su lengua y cultura.",
        ],
      },
      { type: "h2", text: "Dos historias que se encuentran" },
      {
        type: "p",
        text: "El protestantismo hondureño tiene dos raíces que durante mucho tiempo vivieron separadas. Una es caribeña, de habla inglesa, con iglesias metodistas, bautistas y anglicanas en las Islas de la Bahía y la costa, y con la Iglesia Morava entre los miskitos. La otra es mestiza y de habla hispana, nacida de las misiones del siglo XX y del gran crecimiento pentecostal. Hoy ambas forman parte de la misma iglesia nacional, aunque con culturas, idiomas y estilos de culto distintos. Reconocer esa diversidad ayuda a evitar la idea de que existe una sola forma correcta de ser evangélico en Honduras.",
      },
      { type: "h2", text: "Una mayoría con responsabilidad" },
      {
        type: "p",
        text: "Ser el grupo religioso más numeroso, según algunas encuestas, cambia la posición de la iglesia evangélica hondureña. Ya no puede presentarse solo como minoría que pide espacio: tiene que preguntarse qué aporta a un país con altos niveles de pobreza, violencia y migración. Santiago lo dice con claridad: «Mas sed hacedores de la palabra, y no tan solamente oidores, engañándoos a vosotros mismos» (Santiago 1:22, RV1909). La prueba de una iglesia mayoritaria no está en su número, sino en la honestidad de sus miembros, el cuidado de los débiles y la integridad de sus líderes.",
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Honduras" },
      {
        type: "ul",
        items: [
          "Pregunta a qué denominación pertenece la iglesia y si el pastor rinde cuentas a alguien.",
          "Escucha si la predicación explica la Biblia o se centra en promesas de bendición material.",
          "Busca una comunidad con discipulado, escuela dominical y ministerio a jóvenes.",
          "Observa si la iglesia ayuda a su barrio: víctimas de violencia, madres solas, familias de migrantes.",
          "Pide referencias a creyentes maduros de tu zona antes de comprometerte.",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios. Si tu familia vive fuera, puede ayudarte leer [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos) y [protestantes en España](/protestantismo/protestantes-en-espana).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-cuba-historia",
    title: "Evangélicos en Cuba: historia, revolución y casas culto",
    description:
      "Evangélicos en Cuba: pioneros cubanos de 1883, misiones, la revolución de 1959, el crecimiento desde los noventa, las casas culto y sus desafíos.",
    keywords:
      "evangélicos en Cuba, historia del protestantismo en Cuba, iglesias evangélicas en Cuba, casas culto en Cuba, libertad religiosa en Cuba",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en Cuba?",
        a: "No existe una cifra independiente y fiable: el informe del Departamento de Estado de EE. UU. sobre libertad religiosa de 2022 señala que no hay una fuente autorizada sobre el tamaño de los grupos religiosos. En 2010, el presidente del Consejo de Iglesias de Cuba estimó a los evangélicos en más de 800,000, frente a unos 70,000 décadas atrás.",
      },
      {
        q: "¿Qué es una casa culto?",
        a: "Es una vivienda particular donde se reúne una congregación de forma regular. En Cuba son muy comunes porque construir templos nuevos es casi imposible; algunas estimaciones hablan de entre 20,000 y 30,000 casas culto evangélicas en la isla.",
      },
      {
        q: "¿Qué es el Consejo de Iglesias de Cuba?",
        a: "Es una organización ecuménica fundada en mayo de 1941 como Concilio Cubano de Iglesias Evangélicas. Cambió de nombre varias veces y adoptó el actual en 1996. En 2019 un grupo de denominaciones evangélicas formó aparte la Alianza de Iglesias Evangélicas Cubanas, porque no se sentía representado por el Consejo.",
      },
    ],
    sources: [
      {
        label: "PROLADES — A Chronology of Protestant Beginnings: Cuba (Clifton L. Holland, 2008)",
        url: "https://www.ranchocolibri.net/prolades/encyclopedia/historical/cuba-chron.pdf",
      },
      {
        label: "Departamento de Estado de EE. UU. — 2022 Report on International Religious Freedom: Cuba (vía ecoi.net)",
        url: "https://www.ecoi.net/en/document/2091873.html",
      },
      { label: "EcuRed — Consejo de Iglesias de Cuba", url: "https://www.ecured.cu/Consejo_de_Iglesias_de_Cuba" },
      {
        label: "NPR — Cubans Flock To Evangelism To Fill Spiritual Vacuum (2010)",
        url: "https://www.npr.org/2010/10/08/130108154/cubans-flock-to-evangelism-to-fill-spiritual-vacuum",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "La historia de los evangélicos en Cuba tiene una particularidad: el protestantismo cubano no lo empezaron sobre todo misioneros extranjeros, sino cubanos, varios de ellos vinculados a la emigración en Florida, que volvieron con una Biblia bajo el brazo. Después vinieron las misiones de Estados Unidos, la revolución de 1959, décadas de restricciones y, desde los años noventa, un crecimiento notable en casas particulares. No hay censos religiosos fiables en la isla, pero en 2010 el propio presidente del Consejo de Iglesias de Cuba estimaba a los evangélicos en más de 800,000. Esta guía recorre esa historia y termina con orientaciones para encontrar y apoyar una iglesia sana.",
      },
      { type: "h2", text: "Pioneros cubanos (1880-1898)" },
      {
        type: "p",
        text: "Hubo contactos tempranos, como la visita de Diego Thomson en 1837 como agente bíblico (ver [Diego Thomson y las sociedades bíblicas](/protestantismo/diego-thomson-y-las-sociedades-biblicas)) y cultos anglicanos en inglés desde 1871. Pero el protestantismo cubano propiamente dicho nació en la década de 1880, ligado en buena parte a cubanos que habían conocido el protestantismo en la emigración, en lugares como Cayo Hueso, durante las guerras de independencia. En 1882 la Sociedad Bíblica Americana se estableció en Cuba con el colportor Joaquín de Palma, y en 1883 se le sumaron Alberto J. Díaz y Pedro Duarte. Ese mismo año Díaz fundó en La Habana la iglesia Getsemaní, considerada la primera iglesia protestante en suelo cubano; empezó bajo el obispo episcopal de Florida y más tarde se hizo bautista.",
      },
      {
        type: "p",
        text: "También en 1883 los predicadores cubanos Enrique B. Someillán y Aurelio Silvera iniciaron la obra metodista, cuya primera iglesia se organizó en La Habana en 1888; en 1884 el colportor presbiteriano Andrew J. McKim se convirtió en el primer misionero protestante permanente, y en 1886 los bautistas del sur empezaron a apoyar la obra de Díaz. Estos pioneros vieron en el evangelio y la libertad de conciencia una parte del sueño de una Cuba libre. Para conocer sus tradiciones, revisa [la iglesia bautista explicada](/protestantismo/iglesia-bautista-explicada) y [la tradición metodista](/protestantismo/tradicion-metodista-wesleyana).",
      },
      { type: "h2", text: "La república y las misiones (1898-1959)" },
      {
        type: "p",
        text: "Tras la guerra de 1898 y la independencia de 1902 llegaron muchas denominaciones estadounidenses: presbiterianos, metodistas, bautistas, episcopales, cuáqueros, la Iglesia de Dios, los nazarenos, los pentecostales y otras. Abrieron colegios, seminarios y templos en las ciudades y el campo. En 1941 las iglesias fundaron el Concilio Cubano de Iglesias Evangélicas, en el templo presbiteriano de La Habana; con los años pasó a llamarse Consejo de Iglesias Evangélicas, luego Consejo Ecuménico y, desde 1996, Consejo de Iglesias de Cuba. Para 1959 el protestantismo era una minoría respetada, con fuerte presencia educativa, aunque pequeña en número.",
      },
      { type: "h2", text: "La revolución: éxodo y restricciones" },
      {
        type: "p",
        text: "La revolución de 1959 cambió todo. Muchos misioneros y pastores salieron del país en los primeros años, los colegios religiosos fueron nacionalizados en 1961 y la Constitución de 1976 definió al Estado como guiado por el marxismo-leninismo, con una educación oficialmente atea. En los campos de las Unidades Militares de Ayuda a la Producción (UMAP), entre 1965 y 1968, fueron internados también jóvenes creyentes, entre ellos pastores y seminaristas. Durante décadas, ser cristiano cerraba puertas en la universidad y en el trabajo.",
      },
      {
        type: "p",
        text: "Las iglesias reaccionaron de formas distintas. Algunas, sobre todo dentro del movimiento ecuménico, buscaron un diálogo con el gobierno y una teología comprometida con la revolución; otras, muchas de ellas pentecostales y bautistas, optaron por una fe más reservada, centrada en el culto y la familia. Ambas experiencias forman parte de la historia del protestantismo cubano y explican tensiones que llegan hasta hoy.",
      },
      { type: "h2", text: "Desde los noventa: casas culto y crecimiento" },
      {
        type: "p",
        text: "La crisis económica de los años noventa, conocida como Período Especial, coincidió con una apertura religiosa: el Partido Comunista admitió creyentes en sus filas y la reforma constitucional de 1992 dejó de definir al Estado como ateo y lo declaró laico. Muchos cubanos buscaron en las iglesias esperanza, comunidad y ayuda material. Como construir templos nuevos es casi imposible, el crecimiento se dio en las casas culto, viviendas donde se reúne la congregación; las estimaciones hablan de entre 20,000 y 30,000.",
      },
      {
        type: "p",
        text: "En 2010 el reverendo Marcial Hernández, entonces presidente del Consejo de Iglesias, dijo a NPR que los evangélicos habían pasado de unos 70,000 a más de 800,000 en una población de 11 millones. El informe del Departamento de Estado de 2013 señalaba que bautistas y pentecostales eran probablemente las denominaciones protestantes más grandes: las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) reportaban unos 110,000 miembros y las cuatro convenciones bautistas, más de 100,000 en conjunto. El informe de 2022 advierte que no hay fuentes independientes que permitan verificar estas cifras.",
      },
      {
        type: "p",
        text: "La carta a los Hebreos anima a no abandonar la reunión de los creyentes: «No dejando nuestra congregación, como algunos tienen por costumbre, mas exhortándonos» (Hebreos 10:25, RV1909). Para muchos cubanos, esa congregación es una sala de estar con sillas prestadas.",
      },
      { type: "h2", text: "Tensiones recientes" },
      {
        type: "p",
        text: "En 2019, durante el debate de la nueva Constitución, muchas iglesias evangélicas se pronunciaron públicamente sobre la definición del matrimonio, y ese mismo año siete denominaciones fundaron en Placetas la Alianza de Iglesias Evangélicas Cubanas, al considerar que el Consejo de Iglesias no las representaba ante las autoridades. Las iglesias siguen sin una ley de culto: la Oficina de Asuntos Religiosos del Partido Comunista regula sus actividades, y muchas congregaciones nuevas no tienen reconocimiento legal. Organismos internacionales de libertad religiosa han documentado presiones sobre pastores y casas culto.",
      },
      { type: "h2", text: "Desafíos de la iglesia cubana" },
      {
        type: "ul",
        items: [
          "Emigración masiva: muchas iglesias han perdido pastores, líderes y familias enteras en los últimos años.",
          "Escasez material: falta de transporte, alimentos, Biblias y literatura.",
          "Formación teológica limitada por la falta de recursos y de seminarios suficientes.",
          "Dependencia de ayuda exterior, con el riesgo de que el dinero divida congregaciones.",
          "Influencia de la teología de la prosperidad a través de medios digitales; ver [qué dice la Biblia sobre la prosperidad](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia).",
          "Unidad entre iglesias del Consejo, de la Alianza y congregaciones independientes.",
        ],
      },
      { type: "h2", text: "Cómo encontrar o apoyar una iglesia sana en Cuba" },
      {
        type: "ul",
        items: [
          "Si vives en la isla, pregunta a qué denominación pertenece la casa culto y quién supervisa al pastor; las denominaciones históricas y las grandes pentecostales suelen tener estructuras de rendición de cuentas.",
          "Valora la predicación bíblica y la vida comunitaria por encima del tamaño o de la ayuda material que ofrezca la iglesia.",
          "Si visitas Cuba, respeta la prudencia de los hermanos: no publiques nombres ni fotos sin su permiso.",
          "Si apoyas desde fuera, hazlo a través de iglesias o denominaciones conocidas, que rindan cuentas del uso de los recursos.",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios. Muchas congregaciones cubanas tienen hoy iglesias hermanas en Miami, Madrid o Ciudad de México; para conocer esa diáspora, revisa [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos) y [protestantes en España](/protestantismo/protestantes-en-espana).",
      },
    ],
  },
];
