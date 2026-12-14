import type { ProtestantArticle } from "../articleTypes";

/**
 * Evangelical/Protestant history by country (South America, part 3): Bolivia, Venezuela, Ecuador, Paraguay, Uruguay.
 * Published 2026-11-29. Figures cite source and year in the text.
 */
export const evangelicosPorPais3Articles: ProtestantArticle[] = [
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-bolivia-historia",
    title: "Evangélicos en Bolivia: historia, misiones y situación actual",
    description:
      "Historia de los evangélicos en Bolivia: colportores, bautistas canadienses, metodistas, la ley de 1906, la Ley 1161, cifras de Pew y cómo elegir iglesia.",
    keywords:
      "evangélicos en Bolivia, historia del protestantismo en Bolivia, cuántos evangélicos hay en Bolivia, iglesias evangélicas en Bolivia, ley de libertad religiosa Bolivia",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en Bolivia?",
        a: "La encuesta de Pew Research Center publicada en 2014 encontró un 16 % de protestantes entre los adultos bolivianos, frente a un 77 % de católicos y un 4 % sin afiliación religiosa. No hay cifra censal: el Censo de Población y Vivienda de 2024 no incluyó una pregunta sobre religión.",
      },
      {
        q: "¿Desde cuándo hay libertad de cultos en Bolivia?",
        a: "El Congreso boliviano votó una ley de libertad religiosa el 24 de agosto de 1906, que permitió el culto público de iglesias no católicas. La Constitución de 2009 declaró además que el Estado es independiente de la religión.",
      },
      {
        q: "¿Qué es la Ley 1161?",
        a: "Es la Ley de Libertad Religiosa, Organizaciones Religiosas y de Creencias Espirituales, de abril de 2019. Establece un marco de derechos y deberes, y encarga al Ministerio de Relaciones Exteriores el registro de las organizaciones religiosas.",
      },
      {
        q: "¿Qué es ANDEB?",
        a: "La Asociación Nacional de Evangélicos de Bolivia, fundada en 1966 según la cronología de PROLADES. Es la entidad que suele representar a las iglesias evangélicas ante el Estado y la sociedad.",
      },
    ],
    sources: [
      {
        label: "PROLADES — A Chronology of Protestant Beginnings: Bolivia (Daryl Platt y Clifton L. Holland)",
        url: "https://www.ranchocolibri.net/prolades/encyclopedia/historical/bol-chron.pdf",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
      {
        label: "Lexivox — Ley 1161 de Libertad Religiosa, Organizaciones Religiosas y de Creencias Espirituales (2019)",
        url: "https://www.lexivox.org/norms/BO-L-N1161.html",
      },
      {
        label: "Christianity Today — Bolivia Gives Evangelicals the Same Rights as Catholics (2019)",
        url: "https://www.christianitytoday.com/news/2019/april/bolivia-gives-evangelicals-catholics-equal-rights.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "En Bolivia, alrededor de uno de cada seis adultos se identifica como protestante o evangélico: la encuesta de Pew Research Center publicada en 2014 registró un 16 %, frente a un 77 % de católicos. Esa presencia empezó con colportores que cruzaban el altiplano con Biblias a lomo de mula, siguió con misiones bautistas, metodistas, cuáqueras y pentecostales, y hoy se expresa en miles de congregaciones urbanas y rurales, muchas de ellas aimaras y quechuas. Aquí tienes un recorrido por esa historia, por los cambios legales que la hicieron posible y por los retos actuales, con algunos consejos para encontrar una iglesia sana.",
      },
      { type: "h2", text: "Biblias por el altiplano (1827-1895)" },
      {
        type: "p",
        text: "La cronología del investigador Clifton L. Holland (PROLADES) fecha en 1827 la llegada del primer colportor de la Sociedad Bíblica Británica y Extranjera, Luke Matthews, pocos años después de la independencia. Fue la misma red que había impulsado los viajes de [Diego Thomson](/protestantismo/diego-thomson-y-las-sociedades-biblicas) por los países andinos. En 1846 el marino inglés Allen Gardiner intentó abrir una misión anglicana entre los pueblos indígenas, y en 1877 el colportor Joseph Monguiardino, a quien PROLADES recuerda como el primer mártir protestante del país, sirvió como colportor de esa misma sociedad.",
      },
      {
        type: "p",
        text: "En 1883 llegaron los colportores de la Sociedad Bíblica Americana Andrés Milne y Francisco Penzotti, el mismo que años después sería encarcelado en el Callao. En 1890 J. B. Arancet se instaló como colportor residente y reunió una pequeña iglesia en su casa. Estos hombres no fundaban denominaciones: vendían Biblias, leían en voz alta en las plazas y dejaban grupos de lectores. Su historia común se cuenta en [colportores bíblicos en América Latina](/protestantismo/colportores-biblicos-en-america-latina).",
      },
      { type: "h2", text: "Las primeras misiones y la ley de 1906" },
      {
        type: "p",
        text: "Las misiones estables llegaron al filo del siglo XX. En 1895 los Hermanos Libres enviaron a William Payne, aunque su obra permanente data de 1911. En junio de 1897 el canadiense Frederick E. Mebius llegó en nombre de la [Alianza Cristiana y Misionera](/protestantismo/alianza-cristiana-y-misionera-explicada), pero regresó a Estados Unidos en 1900, y esa misión no volvió a Bolivia hasta 1997. En 1898 la Convención Bautista Canadiense envió a Archibald B. Reekie, que abrió una estación en Oruro; de esa obra nació la Unión Bautista Boliviana, organizada formalmente en 1936, que fundó un seminario teológico en Cochabamba en 1941. En 1901 llegó la junta misionera de la Iglesia Metodista Episcopal.",
      },
      {
        type: "p",
        text: "El cambio legal decisivo se produjo el 24 de agosto de 1906, cuando el Congreso aprobó una ley de libertad religiosa, según informó entonces el representante diplomático de Estados Unidos. A partir de ese momento las iglesias no católicas pudieron celebrar culto público. Según la Iglesia Metodista británica, que mantiene relación con la boliviana, la misión metodista se formalizó ese mismo año, aunque sus raíces se remontan a una escuela dominical de 1891. La Iglesia Evangélica Metodista en Bolivia se hizo autónoma en 1969 y eligió su primer obispo nacional; el Consejo Metodista Mundial le atribuye hoy unos 9.190 miembros en 194 congregaciones.",
      },
      { type: "h2", text: "Iglesias aimaras, quechuas y cuáqueras" },
      {
        type: "p",
        text: "El evangelio arraigó con fuerza en el campo. En 1903 nació la Misión Indígena Boliviana, luego llamada Misión Evangélica Andina y hoy integrada en SIM. Hacia 1919 un predicador cuáquero navajo, William Abel, llegó a La Paz, y casi al mismo tiempo misioneros cuáqueros de Indiana y de la Junta Anual de Oregón comenzaron a trabajar entre los aimaras del norte del altiplano. Así surgió una de las pocas comunidades cuáqueras evangélicas numerosas de América Latina; si te interesa esa tradición, lee sobre [los cuáqueros o Sociedad de los Amigos](/protestantismo/cuaqueros-sociedad-de-los-amigos). Los adventistas llegaron en 1907.",
      },
      { type: "h3", text: "La llegada del pentecostalismo" },
      {
        type: "p",
        text: "En 1920 llegaron misioneros pentecostales suecos y el matrimonio Thomas y Fannie Anderson, de las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas), que trabajó en Cochabamba. En 1928 los Anderson se unieron a la [Iglesia Cuadrangular](/protestantismo/iglesia-cuadrangular-explicada), y las Asambleas de Dios no tuvieron misioneros en el país hasta 1946. Desde la segunda mitad del siglo XX llegaron muchas otras misiones pentecostales y nacieron iglesias dirigidas por pastores bolivianos, en las ciudades y en las zonas de migración interna.",
      },
      { type: "h2", text: "Estado laico, polémicas y la Ley 1161" },
      {
        type: "p",
        text: "En 1966 se fundó la Asociación Nacional de Evangélicos de Bolivia (ANDEB). La Constitución de 2009 declaró un Estado independiente de la religión, algo que muchos protestantes recibieron con alivio. Después vinieron tensiones. En 2013 una norma obligó a las organizaciones religiosas a registrarse de nuevo, y líderes evangélicos protestaron porque la consideraban una intromisión en su vida interna. En diciembre de 2017 se aprobó un nuevo Código del Sistema Penal cuyo artículo 88 castigaba el «reclutamiento» de personas para organizaciones religiosas; ANDEB lo calificó de impreciso y ambiguo, hubo marchas de oración el 13 de enero de 2018 y, ante protestas de varios sectores, el código entero fue abrogado ese mismo mes.",
      },
      {
        type: "p",
        text: "En abril de 2019 se promulgó la Ley 1161 de Libertad Religiosa, Organizaciones Religiosas y de Creencias Espirituales. Según Christianity Today, ANDEB la celebró porque facilitaba el reconocimiento legal de las iglesias evangélicas y ponía a todas las confesiones en pie de igualdad, aunque otras asociaciones criticaron que no distinguiera bien entre iglesias y organizaciones no gubernamentales. El registro depende del Ministerio de Relaciones Exteriores.",
      },
      { type: "h2", text: "Los evangélicos en Bolivia en cifras" },
      {
        type: "ul",
        items: [
          "Pew Research (2014): 77 % católicos, 16 % protestantes, 4 % sin afiliación y 3 % otras religiones.",
          "El 88 % de los bolivianos encuestados por Pew dijo haber sido criado en la fe católica, once puntos más que los católicos actuales.",
          "El Censo de 2024 no preguntó por la religión, pese a que iglesias católicas y evangélicas lo habían solicitado; por eso no existe un dato oficial reciente.",
        ],
      },
      { type: "h2", text: "Desafíos de la iglesia evangélica boliviana" },
      {
        type: "ul",
        items: [
          "Discipulado frente al sincretismo: en la encuesta de Pew, el 39 % de los bolivianos dijo hacer ofrendas de comida, bebida, velas o flores a los espíritus.",
          "Formación de pastores aimaras y quechuas que sirven en comunidades lejanas con pocos recursos.",
          "Fragmentación: abundan las iglesias independientes sin supervisión ni rendición de cuentas.",
          "Prédicas de prosperidad en algunos ministerios urbanos; conviene leer [teología de la prosperidad: qué dice la Biblia](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia).",
          "Relación con el Estado: mantener la libertad para predicar sin convertir la iglesia en un actor partidista.",
        ],
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Bolivia" },
      {
        type: "p",
        text: "Los primeros evangélicos bolivianos se formaron leyendo la Escritura en voz alta, a veces a escondidas. El salmista lo resume así: «Lámpara es a mis pies tu palabra, y lumbrera a mi camino» (Salmos 119:105, RV1909). Ese sigue siendo el primer criterio para elegir congregación.",
      },
      {
        type: "ul",
        items: [
          "Averigua si la iglesia pertenece a una denominación conocida (bautista, metodista, cuáquera, pentecostal, de los Hermanos) o a ANDEB, y quién supervisa a sus pastores.",
          "Escucha si la predicación explica pasajes bíblicos completos o si se limita a promesas de bendición material.",
          "Pregunta cómo se manejan las ofrendas y si los miembros conocen el destino del dinero.",
          "Busca una comunidad que enseñe en tu idioma, sea castellano, aimara o quechua, y que acompañe a las familias.",
        ],
      },
      {
        type: "p",
        text: "Para profundizar, la guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios. También puedes comparar esta historia con la de los países vecinos: [evangélicos en el Perú](/protestantismo/evangelicos-en-peru-historia), [evangélicos en Paraguay](/protestantismo/evangelicos-en-paraguay-historia) y [evangélicos en Chile](/protestantismo/evangelicos-en-chile-historia).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-venezuela-historia",
    title: "Evangélicos en Venezuela: historia, iglesias y migración",
    description:
      "Historia de los evangélicos en Venezuela: Biblias desde 1819, presbiterianos, pentecostales, el Consejo Evangélico, cifras de Pew y la iglesia y la migración.",
    keywords:
      "evangélicos en Venezuela, historia de la iglesia evangélica en Venezuela, cuántos evangélicos hay en Venezuela, Consejo Evangélico de Venezuela, iglesias cristianas en Venezuela",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en Venezuela?",
        a: "La encuesta de Pew Research Center publicada en 2014 encontró un 17 % de protestantes entre los adultos venezolanos, con un 73 % de católicos y un 7 % sin afiliación. Venezuela no pregunta la religión en su censo, de modo que no hay una cifra oficial.",
      },
      {
        q: "¿Cuál fue la primera iglesia presbiteriana de Venezuela?",
        a: "La Iglesia El Redentor, en Caracas, fundada en 1900 por los misioneros Theodore y Julia Pond, que habían llegado en 1897 enviados por la Iglesia Presbiteriana de Estados Unidos.",
      },
      {
        q: "¿Qué es el Consejo Evangélico de Venezuela?",
        a: "Es la principal entidad de cooperación evangélica del país, fundada en 1959 según PROLADES. En 2018 declaró que ninguna persona ni partido representa electoralmente a los evangélicos venezolanos.",
      },
      {
        q: "¿Cuántos venezolanos han emigrado?",
        a: "Según la plataforma R4V, coordinada por ACNUR y la OIM, en agosto de 2026 había casi 7 millones de refugiados y migrantes venezolanos solo en América Latina y el Caribe.",
      },
    ],
    sources: [
      {
        label: "PROLADES — A Chronology of Protestant Beginnings: Venezuela (Clifton L. Holland)",
        url: "https://www.ranchocolibri.net/prolades/encyclopedia/historical/chron-ven.pdf",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
      {
        label: "Presbyterian Historical Society — Mission to Venezuela: A Brief History",
        url: "https://pcusa.org/news-storytelling/blogs/historical-society-blog/mission-venezuela-brief-history",
      },
      { label: "R4V — Refugiados y migrantes de Venezuela", url: "https://www.r4v.info/es/refugiadosymigrantes" },
    ],
    blocks: [
      {
        type: "p",
        text: "En Venezuela, cerca de uno de cada seis adultos es protestante: la encuesta de Pew Research Center publicada en 2014 registró un 17 %, frente a un 73 % de católicos. La historia evangélica del país arranca en 1819 con la Sociedad Bíblica, pasa por capillas de extranjeros, misiones presbiterianas, escandinavas y de los Hermanos, y desemboca en un pentecostalismo de fuerte liderazgo nacional. En la última década, la crisis económica y la emigración masiva han puesto a prueba a las congregaciones dentro y fuera del país. Este artículo resume ese recorrido y te da pautas para encontrar una iglesia sana, vivas en Venezuela o en el extranjero.",
      },
      { type: "h2", text: "Sociedades bíblicas y capillas de extranjeros" },
      {
        type: "p",
        text: "Según la cronología de PROLADES, la Sociedad Bíblica Británica y Extranjera comenzó a trabajar en Venezuela en 1819, cuando la guerra de independencia todavía no había terminado, y volvió a enviar agentes en 1825 y 1854. Era parte del mismo esfuerzo que llevó a [Diego Thomson y las sociedades bíblicas](/protestantismo/diego-thomson-y-las-sociedades-biblicas) por el continente. PROLADES fecha en 1834 el reconocimiento legal de la libertad religiosa, temprano para la región. En 1832 se organizaron cultos anglicanos y un cementerio protestante entre Caracas y La Guaira, donde se abrió una capilla en 1833. En 1865 llegó el primer pastor luterano, y en 1870 los residentes alemanes e ingleses formaron un consejo protestante.",
      },
      {
        type: "p",
        text: "Aquellas comunidades atendían a comerciantes extranjeros y rara vez predicaban en castellano. El cambio llegó con los colportores: J. de Palma en 1876 y Francisco Penzotti en 1886, ambos de la Sociedad Bíblica Americana. En 1878 se fundó en Caracas la Iglesia Metodista del Mesías, que más tarde se vinculó a la obra presbiteriana.",
      },
      { type: "h2", text: "Misiones que echaron raíces (1883-1920)" },
      {
        type: "p",
        text: "Los primeros predicadores de habla hispana fueron laicos. En 1883, obreros de los Hermanos Libres que construían el ferrocarril entre Caracas y La Guaira empezaron a evangelizar; en 1889 llegaron desde Inglaterra Charles Bright y su esposa, y en 1890 se formó la primera asamblea en Caracas. En Venezuela se los conoce como los hermanos que se congregan en el nombre del Señor.",
      },
      {
        type: "p",
        text: "En 1897 la Iglesia Presbiteriana de Estados Unidos envió a Theodore y Julia Pond, trasladados desde la misión de Colombia. En 1900 fundaron en Caracas la Iglesia El Redentor, la primera presbiteriana del país, y fueron los únicos misioneros de su junta hasta 1912. La misión se disolvió formalmente en 1961 y sus funciones pasaron a la Iglesia Presbiteriana de Venezuela; puedes conocer esa tradición en [la Iglesia presbiteriana explicada](/protestantismo/iglesia-presbiteriana-explicada).",
      },
      {
        type: "p",
        text: "Otras misiones de raíz pietista escandinava se repartieron el territorio. En 1906 llegó la Misión Alianza Escandinava, hoy TEAM, cuya obra dio origen a la Organización Venezolana de Iglesias Cristianas Evangélicas (OVICE) en 1966. En 1919 Van y Gara Edding fundaron la Misión del Río Orinoco, de la que nació la Asociación de Iglesias Evangélicas del Oriente (ASIGEO). Los bautistas del norte de Estados Unidos comenzaron en Carúpano en 1926.",
      },
      {
        type: "p",
        text: "No todo vino de fuera. En 1927 Arístides Díaz fundó en el estado Apure la Iglesia Cristiana Evangélica Misionera Apostólica, conocida como las Iglesias Nativas Venezolanas de Apure, una de las primeras denominaciones nacidas en el país. Los adventistas llegaron en 1910, y en 1911 la Sociedad Bíblica Británica y Extranjera abrió una oficina permanente en Caracas, que en 1942 se unió a la de la Sociedad Bíblica Americana. La Biblia en castellano, distribuida a bajo precio, siguió siendo la herramienta principal de evangelización en pueblos y caseríos.",
      },
      { type: "h2", text: "El pentecostalismo con rostro venezolano" },
      {
        type: "p",
        text: "En 1919 Gottfried F. Bender y su esposa iniciaron una obra pentecostal independiente en Barquisimeto, y en septiembre de 1921 establecieron allí la Asamblea Pentecostal Betel. Bender se unió en 1937 a las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas), que enviaron en 1940 a Irvin Olson; la iglesia que este fundó en Caracas en 1942 se convirtió en la iglesia madre de la denominación, cuyo Concilio General se organizó en 1948.",
      },
      {
        type: "p",
        text: "En 1957 un grupo de once pastores encabezado por Exeario Sosa, en Santa Bárbara del Zulia, fundó la Unión Evangélica Pentecostal Venezolana (UEPV), una iglesia autónoma que PROLADES describe como una reacción al paternalismo misionero. Surgieron también la Iglesia Evangélica de la Cruz, la Iglesia Peniel y otras denominaciones pentecostales nacidas en el país. Para entender sus rasgos comunes, lee [la iglesia pentecostal explicada](/protestantismo/iglesia-pentecostal-explicada).",
      },
      { type: "h2", text: "Organización y presencia pública" },
      {
        type: "p",
        text: "En 1959 se fundaron el Consejo Evangélico de Venezuela (CEV), el Consejo Luterano y la Convención Nacional Bautista. En 1964 el Estado firmó un convenio con la Santa Sede que regula su relación con la Iglesia católica. En un clima político muy polarizado, el CEV declaró en 2018 que no participa en actividades partidistas y que ninguna persona ni partido representa electoralmente a los evangélicos, una postura que busca proteger la unidad de congregaciones donde conviven creyentes de opiniones muy distintas.",
      },
      { type: "h2", text: "Los evangélicos en Venezuela en cifras" },
      {
        type: "ul",
        items: [
          "Pew Research (2014): 73 % católicos, 17 % protestantes, 7 % sin afiliación y 4 % otras religiones.",
          "El 86 % de los venezolanos encuestados dijo haber sido criado católico, trece puntos más que los católicos actuales.",
          "R4V (agosto de 2026): casi 7 millones de refugiados y migrantes venezolanos viven en América Latina y el Caribe.",
        ],
      },
      { type: "h2", text: "La iglesia ante la crisis y la migración" },
      {
        type: "p",
        text: "La emigración vació bancas y púlpitos: muchas congregaciones perdieron a sus jóvenes, a sus músicos y a veces a sus pastores. Al mismo tiempo, en Colombia, Perú, Ecuador, Chile, Argentina o España surgieron iglesias formadas en gran parte por venezolanos, o congregaciones locales que los recibieron. Un estudio de Church World Service sobre iglesias cristianas locales en América Latina destacó que muchas ofrecieron albergue temporal, ayuda material y clases de idioma a quienes llegaban.",
      },
      {
        type: "p",
        text: "La Escritura ofrece una pauta clara para ambos lados de la frontera. Dios mandó a Israel: «Como a un natural de vosotros tendréis al extranjero que peregrinare entre vosotros; y ámalo como a ti mismo» (Levítico 19:34, RV1909). Y Jesús se identifica con el forastero que es recibido (Mateo 25:35). Más allá de las opiniones políticas, la tarea de la iglesia es servir, orar y mantener la comunión entre los que se fueron y los que se quedaron.",
      },
      {
        type: "ul",
        items: [
          "Pastoreo a distancia: familias divididas que necesitan acompañamiento por teléfono o en línea.",
          "Sostener a pastores que permanecen en el país con ingresos muy reducidos.",
          "Integrar a los migrantes en iglesias locales sin aislarlos en guetos culturales.",
          "Cuidar la neutralidad partidista para que el púlpito siga siendo lugar de la Palabra.",
        ],
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana, en Venezuela o fuera" },
      {
        type: "ul",
        items: [
          "Si emigraste, busca pronto una congregación en tu nueva ciudad; preguntar a tu antiguo pastor por iglesias de su misma familia denominacional ahorra tiempo.",
          "Comprueba que la iglesia persevere en la enseñanza apostólica, la comunión, la Cena del Señor y la oración (Hechos 2:42).",
          "Desconfía de quien condiciona la ayuda material a la entrega de dinero o a la lealtad a un líder.",
          "Valora que la iglesia tenga ancianos o una junta que rinda cuentas, y no un solo dueño.",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) amplía estos criterios. Si vives fuera, te pueden servir [evangélicos en Colombia](/protestantismo/evangelicos-en-colombia-historia), [evangélicos en el Perú](/protestantismo/evangelicos-en-peru-historia), [protestantes en España](/protestantismo/protestantes-en-espana) y [protestantes hispanos en EE. UU.](/protestantismo/protestantes-hispanos-en-estados-unidos).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-ecuador-historia",
    title: "Evangélicos en Ecuador: historia, HCJB, Alianza y presente",
    description:
      "Historia de los evangélicos en Ecuador: Diego Thomson, la Revolución Liberal, la Alianza, la radio HCJB, los mártires de 1956, la FEINE y cifras del INEC.",
    keywords:
      "evangélicos en Ecuador, historia de la iglesia evangélica en Ecuador, radio HCJB Quito historia, cuántos evangélicos hay en Ecuador, misioneros en Ecuador 1956",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en Ecuador?",
        a: "En la encuesta del INEC de 2012, el 11,3 % de quienes declararon tener religión se identificó como evangélico y el 80,4 % como católico. La encuesta de Pew Research Center publicada en 2014 encontró un 13 % de protestantes y un 79 % de católicos.",
      },
      {
        q: "¿Qué es HCJB?",
        a: "Una emisora cristiana fundada en Quito por Clarence Jones, Reuben Larson y otros misioneros. Transmitió por primera vez el 25 de diciembre de 1931 y fue una de las primeras radios misioneras del mundo.",
      },
      {
        q: "¿Qué pasó con los misioneros en 1956?",
        a: "El 8 de enero de 1956, Jim Elliot, Nate Saint, Ed McCully, Pete Fleming y Roger Youderian murieron a manos de guerreros waorani junto al río Curaray, en la Amazonía, cuando intentaban establecer contacto con ese pueblo.",
      },
      {
        q: "¿Cuándo llegó la Alianza Cristiana y Misionera a Ecuador?",
        a: "En 1897, en el contexto de la Revolución Liberal. Hoy la Iglesia Evangélica Ecuatoriana Alianza Cristiana y Misionera, con sede en Guayaquil, es una de las denominaciones más antiguas del país.",
      },
    ],
    sources: [
      {
        label: "PROLADES — A Chronology of Protestant Beginnings: Ecuador (Clifton L. Holland)",
        url: "https://www.ranchocolibri.net/prolades/encyclopedia/historical/ecu-chron.pdf",
      },
      {
        label: "INEC — Primeras estadísticas oficiales sobre filiación religiosa en el Ecuador (2012)",
        url: "https://www.ecuadorencifras.gob.ec/inec-presenta-por-primera-vez-estadisticas-sobre-religion/",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
      { label: "Reach Beyond (HCJB) — Our History", url: "https://reachbeyond.org/our-history" },
    ],
    blocks: [
      {
        type: "p",
        text: "En Ecuador, los evangélicos rondan entre el 11 % y el 13 % de la población: el INEC registró un 11,3 % entre quienes declararon religión en 2012, y Pew Research Center un 13 % de protestantes en su encuesta publicada en 2014. Es una minoría con una historia singular: un pionero bíblico en Guayaquil en 1824, misioneros que solo pudieron entrar con la Revolución Liberal, una de las primeras radios cristianas del mundo en Quito, cinco misioneros muertos en la selva y, sobre todo, un poderoso movimiento evangélico indígena en la sierra. Este artículo recorre esa historia y termina con consejos prácticos para encontrar una iglesia sana.",
      },
      { type: "h2", text: "Un pionero en Guayaquil y puertas cerradas" },
      {
        type: "p",
        text: "Según PROLADES, la primera presencia evangélica documentada fue la de [Diego Thomson](/protestantismo/diego-thomson-y-las-sociedades-biblicas), agente de la Sociedad Bíblica Británica y Extranjera, que llegó en 1824 con Nuevos Testamentos, cuando el territorio aún formaba parte de la Gran Colombia. En 1828 pasó por el país Lucas Matthews. Durante el resto del siglo XIX el Ecuador fue uno de los países más cerrados al protestantismo: en 1888 se negó la entrada al colportor Francisco Penzotti, cuya historia de persecución se narra en [colportores bíblicos en América Latina](/protestantismo/colportores-biblicos-en-america-latina).",
      },
      { type: "h2", text: "La Revolución Liberal abre el camino (1895-1906)" },
      {
        type: "p",
        text: "El triunfo del liberalismo de Eloy Alfaro cambió el escenario. El 7 de julio de 1896 llegaron tres misioneros de la Unión Misionera Evangélica (Gospel Missionary Union): George Fisher, J. A. Strain y F. W. Farnol. En 1897 entraron los primeros obreros de la [Alianza Cristiana y Misionera](/protestantismo/alianza-cristiana-y-misionera-explicada), y en 1900 los metodistas. La Constitución promulgada el 23 de diciembre de 1906 estableció la separación entre la Iglesia y el Estado y retiró a la Iglesia católica el control de la educación.",
      },
      {
        type: "p",
        text: "El crecimiento fue lentísimo. Según el Christian History Institute, hacia 1920 había menos de cien conversos evangélicos en todo el país, y en 1922 Homer Crisman levantó el primer templo evangélico de Quito en medio de una fuerte oposición. A mediados del siglo XX la red se amplió: en 1946 metodistas, presbiterianos y la Iglesia Unida de Cristo de Estados Unidos crearon la Misión Andina Unida para servir a comunidades indígenas, que en 1964 se fusionó con la obra de la Iglesia de los Hermanos para formar la Iglesia Evangélica Unida del Ecuador. En 1949 las congregaciones nacidas de la Unión Misionera Evangélica se organizaron como Asociación de Iglesias Evangélicas del Ecuador, y en 1956 se constituyó la Iglesia Evangélica Luterana del Ecuador. En la década de 1940 la Alianza traspasó su obra a líderes nacionales. Hoy la Iglesia Evangélica Ecuatoriana Alianza Cristiana y Misionera, con sede en Guayaquil, reporta más de 41.000 miembros en unas 268 iglesias, según cifras de 2022 recogidas por la Alianza Mundial.",
      },
      { type: "h2", text: "HCJB, la voz desde los Andes" },
      {
        type: "p",
        text: "En 1931 un grupo de misioneros estadounidenses encabezado por Clarence Jones y Reuben Larson fundó en Quito la emisora HCJB. La organización que la respaldaba se constituyó el 9 de marzo de 1931, y la primera transmisión salió al aire el 25 de diciembre de ese año: villancicos en inglés y un mensaje en castellano a cargo de Larson. Con los años, HCJB llegó a emitir en onda corta a muchos países y en varios idiomas, y la organización abrió también servicios médicos en Ecuador.",
      },
      {
        type: "p",
        text: "Pablo pregunta cómo creerán los que no han oído, y concluye: «Luego la fe es por el oir; y el oir por la palabra de Dios» (Romanos 10:17, RV1909). Para miles de oyentes andinos y de toda América Latina, el primer contacto con el evangelio fue una voz en la radio antes que un templo.",
      },
      { type: "h2", text: "Los mártires del Curaray y la Amazonía" },
      {
        type: "p",
        text: "El 8 de enero de 1956, cinco jóvenes misioneros, Jim Elliot, Nate Saint, Ed McCully, Pete Fleming y Roger Youderian, murieron alanceados por guerreros waorani en una playa del río Curaray, después de meses de intercambiar regalos desde la avioneta. La noticia conmovió al mundo evangélico. Años más tarde, Elisabeth Elliot, viuda de Jim, y Rachel Saint, hermana de Nate, vivieron entre los waorani, y varios de quienes participaron en el ataque abrazaron la fe. Jesús lo había anunciado: «si el grano de trigo no cae en la tierra y muere, él solo queda; mas si muriere, mucho fruto lleva» (Juan 12:24, RV1909).",
      },
      { type: "h2", text: "Indígenas evangélicos y crecimiento pentecostal" },
      {
        type: "p",
        text: "La transformación más profunda ocurrió en la sierra central, sobre todo en Chimborazo, donde comunidades quichuas abrazaron la fe evangélica de forma colectiva en la segunda mitad del siglo XX, con iglesias dirigidas por sus propios líderes. Hacia 1980 nació la Federación Ecuatoriana de Indígenas Evangélicos, hoy Consejo de Pueblos y Organizaciones Indígenas Evangélicas del Ecuador (FEINE), que combina fines religiosos y sociales. En 1967 se había fundado la Confraternidad Evangélica Ecuatoriana como espacio de cooperación entre iglesias.",
      },
      {
        type: "p",
        text: "Al mismo tiempo crecieron las iglesias pentecostales: la [Iglesia Cuadrangular](/protestantismo/iglesia-cuadrangular-explicada) llegó en 1956, las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) en 1962, y desde los años sesenta y setenta surgieron numerosas denominaciones pentecostales nacionales en Guayaquil, Quito y la costa.",
      },
      { type: "h2", text: "Los evangélicos en Ecuador en cifras" },
      {
        type: "ul",
        items: [
          "INEC (2012): el 91,95 % dijo tener religión; de ellos, 80,4 % católicos y 11,3 % evangélicos. La encuesta abarcó a 13.211 personas en cinco ciudades.",
          "Pew Research (2014): 79 % católicos, 13 % protestantes, 5 % sin afiliación y 3 % otras religiones.",
          "El 91 % de los ecuatorianos encuestados por Pew fue criado católico, doce puntos más que los católicos actuales.",
        ],
      },
      { type: "h2", text: "Desafíos de la iglesia evangélica ecuatoriana" },
      {
        type: "ul",
        items: [
          "Formación teológica para pastores indígenas y rurales, en quichua y en castellano.",
          "Inseguridad y violencia en ciudades de la costa, que afectan a barrios donde trabajan muchas congregaciones.",
          "Migración hacia Estados Unidos y España, que divide familias y vacía comunidades rurales.",
          "Discernimiento frente a mensajes de prosperidad y a liderazgos sin rendición de cuentas; ver [neopentecostalismo explicado](/protestantismo/neopentecostalismo-explicado).",
        ],
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Ecuador" },
      {
        type: "ul",
        items: [
          "Pregunta a qué denominación pertenece la congregación y si participa en la Confraternidad Evangélica o en otra red con supervisión.",
          "Busca pastores que retengan la fiel palabra y exhorten con sana doctrina, como pide Tito 1:9.",
          "Observa si la iglesia sirve a su barrio con obras concretas y no solo con eventos.",
          "Si vienes de una comunidad indígena, valora iglesias que respeten tu lengua y tu cultura sin rebajar el evangelio.",
        ],
      },
      {
        type: "p",
        text: "Una nota final sobre la historia: el protestantismo ecuatoriano creció cuando el evangelio dejó de ser un producto importado y pasó a manos de creyentes del país, ya fueran campesinos quichuas de Chimborazo, locutores de radio en Quito o pastores de barrio en Guayaquil. Esa misma lección vale para quien busca congregación hoy: una iglesia sana no depende de un misionero extranjero ni de un predicador famoso, sino de una comunidad local que vive y enseña la Palabra.",
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios. Para comparar con los vecinos andinos, lee [evangélicos en Colombia](/protestantismo/evangelicos-en-colombia-historia), [evangélicos en el Perú](/protestantismo/evangelicos-en-peru-historia) y [evangélicos en Bolivia](/protestantismo/evangelicos-en-bolivia-historia).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-paraguay-historia",
    title: "Evangélicos en Paraguay: historia, menonitas e iglesias hoy",
    description:
      "Historia de los evangélicos en Paraguay: metodistas, anglicanos, las colonias menonitas del Chaco, pentecostales, la Constitución de 1992 y cifras actuales.",
    keywords:
      "evangélicos en Paraguay, historia del protestantismo en Paraguay, menonitas en el Chaco paraguayo, cuántos evangélicos hay en Paraguay, iglesias evangélicas en Paraguay",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en Paraguay?",
        a: "En el Censo Nacional de 2002, el 6,2 % de las personas de 10 años o más se declaró evangélico y el 89,6 % católico. La encuesta de Pew Research Center publicada en 2014 encontró un 7 % de protestantes y un 89 % de católicos, la proporción católica más alta de la región.",
      },
      {
        q: "¿Cuándo llegaron los menonitas a Paraguay?",
        a: "La Ley 514 de 1921 les garantizó libertad de culto, escuelas propias y exención del servicio militar. Los primeros colonos llegaron desde Canadá a finales de la década de 1920 y fundaron la colonia Menno; en 1930 llegaron refugiados de la Unión Soviética (colonia Fernheim) y en 1947 se fundó Neuland.",
      },
      {
        q: "¿Paraguay tiene religión oficial?",
        a: "No. El artículo 24 de la Constitución de 1992 reconoce la libertad religiosa y de culto, establece que ninguna confesión tendrá carácter oficial y basa la relación con la Iglesia católica en la independencia, la cooperación y la autonomía.",
      },
      {
        q: "¿Existe un Día de la Iglesia Evangélica en Paraguay?",
        a: "Sí. La Ley 7726/2026, promulgada el 26 de octubre de 2026, declara el último domingo de octubre como Día Nacional de la Iglesia Evangélica en la República del Paraguay.",
      },
    ],
    sources: [
      {
        label: "PROLADES — A Chronology of Protestant Beginnings: Paraguay (Clifton L. Holland)",
        url: "https://www.ranchocolibri.net/prolades/encyclopedia/historical/par-chron.pdf",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
      {
        label: "GAMEO — Menno Colony (Boquerón Department, Paraguay)",
        url: "https://www.gameo.org/encyclopedia/contents/M46355.html",
      },
      {
        label: "Biblioteca y Archivo del Congreso Nacional — Ley N.º 7726/2026",
        url: "https://www.bacn.gov.py/leyes-paraguayas/13360/ley-n-7726-2026-que-declara-el-ltimo-domingo-del-mes-de-octubre-de-cada-a-o-como-d-a-nacional-de-la-iglesia-evang-lica-en-la-rep-blica-del-paraguay",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Paraguay es el país más católico de América Latina según la encuesta de Pew Research Center publicada en 2014: un 89 % de católicos y un 7 % de protestantes. Sin embargo, su historia evangélica es de las más originales del continente. Junto a misiones metodistas, anglicanas, bautistas y pentecostales, el Chaco acogió desde la década de 1920 a miles de menonitas que transformaron una región casi deshabitada y llevaron el evangelio a pueblos indígenas. En octubre de 2026 una ley creó incluso un Día Nacional de la Iglesia Evangélica. Aquí tienes esa historia, los datos disponibles y consejos para encontrar una iglesia sana.",
      },
      { type: "h2", text: "Primeros pasos en un país devastado (1817-1919)" },
      {
        type: "p",
        text: "Según la cronología de PROLADES, la Sociedad Bíblica Británica y Extranjera ya hacía trabajo de colportaje en 1817, durante el aislamiento del dictador José Gaspar Rodríguez de Francia. La guerra de la Triple Alianza, que terminó en 1870, dejó al país arrasado y despoblado, y en ese contexto los metodistas fueron invitados en 1870, aunque su junta misionera no comenzó de forma estable hasta 1886. En 1888 llegó la Sociedad Misionera Sudamericana, anglicana, que trabajó entre los pueblos indígenas del Chaco. Siguieron los adventistas, los Hermanos Libres en 1909, el Ejército de Salvación en 1910, los Discípulos de Cristo en 1917 y la Convención Bautista Argentina en 1919, puente para la obra bautista paraguaya.",
      },
      {
        type: "p",
        text: "Muchas de estas misiones fundaron escuelas, y el trabajo de los colportores preparó el terreno, como en el resto del continente; lo cuenta [colportores bíblicos en América Latina](/protestantismo/colportores-biblicos-en-america-latina). Durante décadas, sin embargo, los evangélicos paraguayos fueron un grupo muy pequeño. A mediados del siglo XX se sumaron otras familias protestantes: la Iglesia Luterana-Sínodo de Misuri en 1938, la Iglesia Metodista Libre en 1942 y la Misión Nuevas Tribus en 1946, esta última dedicada a pueblos indígenas aislados y a la traducción de la Biblia.",
      },
      { type: "h2", text: "Los menonitas del Chaco" },
      {
        type: "p",
        text: "El 26 de julio de 1921 el Congreso aprobó la Ley 514, que los menonitas llaman todavía el Privilegium: les garantizaba libertad de culto, escuelas propias en alemán, autoadministración y exención del servicio militar. Con esa garantía, familias menonitas de Manitoba y Saskatchewan, en Canadá, emprendieron el viaje; según la Global Anabaptist Mennonite Encyclopedia, los primeros colonos llegaron al sitio de la colonia Menno en abril de 1928. En 1930 comenzó la colonia Fernheim, con su centro en Filadelfia, fundada por menonitas que huían de la Unión Soviética, y en 1947 la colonia Neuland, con refugiados de la Segunda Guerra Mundial.",
      },
      {
        type: "p",
        text: "Su vida no fue fácil: el clima extremo, las enfermedades y la guerra del Chaco con Bolivia (1932-1935) golpearon a las colonias. Aun así, convirtieron el Chaco central en una región agrícola y lechera próspera. Para conocer su teología, con su énfasis en el discipulado, la comunidad y la no violencia, lee [la tradición anabaptista y menonita](/protestantismo/tradicion-anabaptista-menonita). El profeta anunciaba: «Alegrarse han el desierto y la soledad: el yermo se gozará, y florecerá como la rosa» (Isaías 35:1, RV1909); muchos colonos leyeron en ese texto su propia historia.",
      },
      { type: "h3", text: "Misión entre los pueblos indígenas" },
      {
        type: "p",
        text: "Los menonitas no se quedaron encerrados en sus colonias. En 1935 los Hermanos Menonitas iniciaron una misión entre los enlhet, a quienes entonces se llamaba lenguas, y con los años surgieron iglesias indígenas enlhet, nivaclé y de otros pueblos del Chaco. Esa relación ha tenido luces y sombras, pues la llegada de los colonos transformó también el acceso a la tierra, pero dejó congregaciones indígenas con liderazgo propio.",
      },
      { type: "h2", text: "Pentecostales, bautistas y nuevas iglesias" },
      {
        type: "p",
        text: "El pentecostalismo llegó con inmigrantes europeos. En 1938 creyentes noruegos y suecos establecieron misiones vinculadas a la Iglesia Filadelfia de Noruega y a la Misión Libre Sueca. En 1945 las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) de Estados Unidos empezaron a sostener a la familia Stawinski, de origen polaco y ruso, que trabajaba entre inmigrantes eslavos. Ese mismo año comenzó la misión de los bautistas del sur de Estados Unidos; hoy la principal denominación de esa familia es la Convención Evangélica Bautista del Paraguay. Sobre esa familia de iglesias puedes leer [la Iglesia bautista explicada](/protestantismo/iglesia-bautista-explicada). En las últimas décadas se han multiplicado las congregaciones pentecostales y neopentecostales, sobre todo en las zonas urbanas.",
      },
      { type: "h2", text: "Libertad religiosa y vida pública en Paraguay" },
      {
        type: "p",
        text: "PROLADES fecha en 1967 la consagración constitucional de la libertad religiosa. La Constitución de 1992, aprobada tras el fin de la dictadura de Alfredo Stroessner, reconoce en su artículo 24 la libertad religiosa, de culto e ideológica, y establece que ninguna confesión tendrá carácter oficial, aunque su artículo 82 reconoce el papel de la Iglesia católica en la formación histórica y cultural de la nación. En 1988 se formó una asociación de pastores, y hoy la Asociación de Pastores Evangélicos del Paraguay (APEP) y la Asociación de Iglesias Evangélicas del Paraguay (ASIEP) son interlocutores habituales del Estado.",
      },
      {
        type: "p",
        text: "La Ley 7726/2026, promulgada el 26 de octubre de 2026, declara el último domingo de octubre como Día Nacional de la Iglesia Evangélica, con el fin de dar a conocer sus aportes históricos, culturales, sociales, educativos, humanitarios y espirituales. La fecha coincide con la cercanía del [Día de la Reforma, el 31 de octubre](/protestantismo/dia-de-la-reforma-31-de-octubre).",
      },
      { type: "h2", text: "Los evangélicos en Paraguay en cifras" },
      {
        type: "ul",
        items: [
          "Censo Nacional 2002: 89,6 % católicos y 6,2 % evangélicos entre las personas de 10 años o más, a quienes se aplicó la pregunta.",
          "Pew Research (2014): 89 % católicos, 7 % protestantes, 1 % sin afiliación y 2 % otras religiones.",
          "El 94 % de los paraguayos encuestados por Pew fue criado católico: el descenso católico, de cinco puntos, es de los menores de la región.",
        ],
      },
      { type: "h2", text: "Desafíos de la iglesia evangélica paraguaya" },
      {
        type: "ul",
        items: [
          "Evangelizar y discipular en guaraní, la lengua del hogar para gran parte del país.",
          "Superar la distancia cultural entre las iglesias menonitas de habla alemana y las congregaciones hispanohablantes.",
          "Mantener la independencia profética frente al poder político, ahora que los evangélicos tienen más visibilidad.",
          "Formar líderes para el crecimiento pentecostal urbano, para que no dependa solo del carisma de un pastor.",
        ],
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Paraguay" },
      {
        type: "ul",
        items: [
          "Pregunta si la congregación pertenece a una convención o asociación reconocida (bautista, menonita, luterana, pentecostal) y cómo se eligen sus pastores.",
          "Comprueba que la Biblia ocupe el centro del culto y que se enseñe a examinarlo todo y retener lo bueno (1 Tesalonicenses 5:21).",
          "Busca una iglesia que celebre en guaraní o en castellano según tu necesidad, y que integre a toda la familia.",
          "Desconfía de promesas de prosperidad a cambio de ofrendas especiales.",
        ],
      },
      {
        type: "p",
        text: "La historia paraguaya muestra que el evangelio puede llegar por caminos muy distintos: un colportor solitario en tiempos de dictadura, una misión anglicana en el Chaco, familias menonitas que huían de la persecución o inmigrantes escandinavos que oraban en su propia lengua. Todos ellos fueron minoría en un país muy católico, y aun así dejaron iglesias que hoy predican en castellano, en guaraní, en alemán y en lenguas indígenas. Esa diversidad es una riqueza si se vive con humildad y cooperación.",
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) desarrolla estos criterios. Para comparar con los vecinos, lee [evangélicos en Argentina](/protestantismo/evangelicos-en-argentina-historia), [evangélicos en Bolivia](/protestantismo/evangelicos-en-bolivia-historia) y [evangélicos en Uruguay](/protestantismo/evangelicos-en-uruguay-historia).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "evangelicos-en-uruguay-historia",
    title: "Evangélicos en Uruguay: valdenses, laicidad y fe hoy",
    description:
      "Historia de los evangélicos en Uruguay: valdenses desde 1857, metodistas, la laicidad de 1919, pentecostales, la FIEU, cifras del INE y Pew, y consejos.",
    keywords:
      "evangélicos en Uruguay, historia del protestantismo en Uruguay, valdenses en Uruguay, cuántos evangélicos hay en Uruguay, iglesias evangélicas en Uruguay",
    published: "2026-11-29",
    readMinutes: 6,
    faq: [
      {
        q: "¿Cuántos evangélicos hay en Uruguay?",
        a: "La encuesta de Pew Research Center publicada en 2014 encontró un 15 % de protestantes entre los adultos uruguayos. La Encuesta Nacional de Hogares Ampliada del INE (2006) registró un 10,1 % de cristianos no católicos.",
      },
      {
        q: "¿Por qué Uruguay es tan secular?",
        a: "Por una larga tradición de laicidad: la nacionalización de los cementerios en 1861, la separación entre Iglesia y Estado en la Constitución vigente desde 1919 y la ley de feriados de ese año, que dio nombres civiles a las fiestas religiosas. En la encuesta de Pew, el 37 % de los uruguayos no tenía afiliación religiosa.",
      },
      {
        q: "¿Quiénes son los valdenses de Uruguay?",
        a: "Descendientes de inmigrantes protestantes de los valles del Piamonte, en Italia, que llegaron a partir de 1857 y se asentaron en el departamento de Colonia. Forman la Iglesia Evangélica Valdense del Río de la Plata.",
      },
      {
        q: "¿Por qué en Uruguay se dice Semana de Turismo?",
        a: "La Ley 6997 de octubre de 1919 declaró feriada la semana correspondiente a la Semana Santa con el nombre de Semana de Turismo, como parte de la secularización de los feriados.",
      },
    ],
    sources: [
      {
        label: "PROLADES — A Chronology of Protestant Beginnings: Uruguay (Clifton L. Holland)",
        url: "https://www.ranchocolibri.net/prolades/encyclopedia/historical/ury-chron.pdf",
      },
      {
        label: "Pew Research Center — Religion in Latin America (2014)",
        url: "https://www.pewresearch.org/religion/2014/11/13/religion-in-latin-america/",
      },
      {
        label: "INE Uruguay — Informe de género basado en la ENHA 2006 (sección Religión)",
        url: "https://www5.ine.gub.uy/documents/Demograf%C3%ADayEESS/PDF/Informes%20Demogr%C3%A1ficos/Informe%20Genero%20final.pdf",
      },
      {
        label: "American Waldensian Society — The Waldensian Migration in South America",
        url: "https://www.waldensian.org/history/the-waldensian-migration-in-south-america/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Uruguay es el país más secular de América Latina: en la encuesta de Pew Research Center publicada en 2014, el 42 % de los adultos se declaró católico, el 37 % sin afiliación religiosa y el 15 % protestante. En ese contexto, los evangélicos uruguayos tienen una historia larga y discreta: colonos valdenses que llegaron del Piamonte en 1857, metodistas que formaron a pioneros de todo el continente, y un crecimiento pentecostal más reciente en los barrios de Montevideo y Canelones. Este artículo recorre esa historia, explica la laicidad uruguaya y ofrece consejos para encontrar una iglesia sana en una sociedad donde la fe es minoritaria.",
      },
      { type: "h2", text: "Metodistas y anglicanos en Montevideo" },
      {
        type: "p",
        text: "Según la cronología de PROLADES, la junta misionera de la Iglesia Metodista Episcopal envió obreros a Montevideo en 1838, aunque la obra permanente comenzó en la década de 1860. La comunidad metodista de la ciudad tuvo un papel inesperado en la historia evangélica del continente: allí se convirtió, en 1876, el joven inmigrante italiano Francisco Penzotti, que luego recorrería los Andes como colportor y sería encarcelado en el Perú. Su historia y la de otros como él se cuenta en [colportores bíblicos en América Latina](/protestantismo/colportores-biblicos-en-america-latina). Para conocer la tradición que lo formó, lee [la tradición metodista y wesleyana](/protestantismo/tradicion-metodista-wesleyana).",
      },
      {
        type: "p",
        text: "En 1866 llegó la Sociedad Misionera Sudamericana, anglicana, y en 1882 los Hermanos Libres. Siguieron el Ejército de Salvación en 1891, los adventistas, los bautistas del sur de Estados Unidos en 1908, la Asociación Cristiana de Jóvenes ese mismo año, una iglesia reformada húngara en 1919 y una iglesia evangélica armenia en 1926, fruto de la inmigración. Muchas de estas comunidades se formaron con europeos que traían su fe en la maleta. A ellas se sumaron la Iglesia Luterana-Sínodo de Misuri en 1936 y, tras la Segunda Guerra Mundial, los Hermanos Menonitas y el Comité Central Menonita se instalaron en 1948, con refugiados que huían de Europa, y la Iglesia del Nazareno comenzó en 1949. Así, un país pequeño reunió casi todo el abanico de familias protestantes, desde luteranos y reformados hasta bautistas, anabaptistas y pentecostales; un mapa de esas familias se encuentra en [las principales denominaciones protestantes](/protestantismo/principales-denominaciones-protestantes).",
      },
      { type: "h2", text: "Los valdenses del departamento de Colonia" },
      {
        type: "p",
        text: "Los valdenses son una de las comunidades protestantes más antiguas de Europa, con raíces medievales en los valles alpinos del Piamonte, que se unieron a la Reforma en el siglo XVI. A comienzos de 1857 desembarcó en Montevideo el primer contingente de familias valdenses. Tras un primer intento de asentamiento que fracasó, en 1858 un grupo se estableció en la llamada Colonia del Rosario Oriental, en la zona que hoy corresponde a La Paz y Colonia Valdense, en el departamento de Colonia.",
      },
      {
        type: "p",
        text: "Desde allí la colonia creció, se extendió hacia Argentina y dio origen a la Iglesia Evangélica Valdense del Río de la Plata. Los valdenses aportaron escuelas y una piedad reformada sobria que marcó la región. Fueron, como los patriarcas de Hebreos 11:13, gente que se sabía peregrina y advenediza sobre la tierra, y que sin embargo construyó con paciencia. Si quieres conocer el contexto de la Reforma que adoptaron, lee [la historia de la Reforma protestante](/protestantismo/historia-de-la-reforma-protestante).",
      },
      { type: "h2", text: "La laicidad uruguaya" },
      {
        type: "p",
        text: "Pew recuerda que en 1861 el Estado nacionalizó los cementerios y que poco después las iglesias perdieron su papel en la educación pública y en el registro de matrimonios. La Constitución que entró en vigor en 1919 separó la Iglesia del Estado, y la Ley 6997, de octubre de ese año, dio nombres civiles a los feriados religiosos: la Navidad pasó a llamarse Día de la Familia y la Semana Santa, Semana de Turismo. Para las iglesias evangélicas la separación trajo igualdad jurídica con la Iglesia católica, pero también una cultura pública que relega la religión a la esfera privada.",
      },
      { type: "h2", text: "Pentecostales y nuevas iglesias" },
      {
        type: "p",
        text: "El pentecostalismo llegó más tarde que en otros países: la Iglesia Pentecostal Unida en 1930, las [Asambleas de Dios](/protestantismo/asambleas-de-dios-explicadas) en 1944 y la Iglesia de Dios en 1945. Desde la década de 1990 crecieron con fuerza las iglesias neopentecostales; estudios sociológicos recientes destacan entre ellas a la Iglesia Universal del Reino de Dios, de origen brasileño, y a Misión Vida para las Naciones. El crecimiento se concentra en barrios periféricos de Montevideo y Canelones. Para entender estas corrientes, lee [neopentecostalismo explicado](/protestantismo/neopentecostalismo-explicado).",
      },
      {
        type: "p",
        text: "En 1956 se fundó la Federación de Iglesias Evangélicas del Uruguay (FIEU), y en 1988 la Alianza de Iglesias Cristianas Evangélicas de la República del Uruguay (ACIERU), que agrupa a numerosas congregaciones evangélicas.",
      },
      { type: "h2", text: "Los evangélicos en Uruguay en cifras" },
      {
        type: "ul",
        items: [
          "Pew Research (2014): 42 % católicos, 15 % protestantes, 37 % sin afiliación y 6 % otras religiones.",
          "INE, Encuesta Nacional de Hogares Ampliada (2006): 46,0 % católicos, 10,1 % cristianos no católicos, 26,9 % creyentes en Dios sin confesión y 15,7 % ateos o agnósticos.",
          "Solo el 28 % de los uruguayos dijo a Pew que la religión es muy importante en su vida, y apenas un 13 % asiste a cultos cada semana.",
          "El 64 % fue criado católico: la caída de 22 puntos es de las mayores de la región.",
        ],
      },
      { type: "h2", text: "Ser evangélico en el país más secular de la región" },
      {
        type: "p",
        text: "En Uruguay, declararse creyente puede despertar curiosidad o recelo en la oficina o en la facultad. Eso obliga a las iglesias a explicar la fe con claridad y respeto, sin dar por supuesto ningún conocimiento bíblico. El apóstol Pedro lo pide así: «estad siempre aparejados para responder con mansedumbre y reverencia a cada uno que os demande razón de la esperanza que hay en vosotros» (1 Pedro 3:15, RV1909). La guía [ser protestante en países desarrollados](/vida-cristiana/ser-protestante-en-paises-desarrollados) aborda muchos de estos desafíos.",
      },
      {
        type: "ul",
        items: [
          "Evangelizar a generaciones que nunca fueron catequizadas y no conocen los relatos bíblicos básicos.",
          "Superar la distancia entre iglesias históricas, muy integradas en la cultura laica, y congregaciones pentecostales de los barrios.",
          "Acompañar la soledad y la salud mental en una sociedad envejecida; ver [fe y salud mental](/vida-cristiana/fe-y-salud-mental).",
          "Participar en el debate público con argumentos comprensibles para quien no comparte la fe.",
        ],
      },
      { type: "h2", text: "Cómo encontrar una iglesia sana en Uruguay" },
      {
        type: "ul",
        items: [
          "Pregunta si la congregación pertenece a la FIEU, a ACIERU o a una denominación con estructura de supervisión.",
          "Busca una iglesia donde se lea y explique la Biblia de forma ordenada, porque en un entorno secular la base doctrinal es indispensable.",
          "Fíjate en si la comunidad recibe a quien llega con preguntas o dudas, sin presión ni manipulación.",
          "Revisa la transparencia económica y desconfía de quien promete milagros a cambio de pactos de dinero.",
        ],
      },
      {
        type: "p",
        text: "La guía [cómo elegir una iglesia bíblica](/vida-cristiana/como-elegir-una-iglesia-biblica) amplía estos criterios. Para comparar con los vecinos del Río de la Plata, lee [evangélicos en Argentina](/protestantismo/evangelicos-en-argentina-historia), [evangélicos en Paraguay](/protestantismo/evangelicos-en-paraguay-historia) y [evangélicos en Chile](/protestantismo/evangelicos-en-chile-historia).",
      },
    ],
  },
];
