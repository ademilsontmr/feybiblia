import type { ProtestantArticle } from "../articleTypes";

/**
 * Biografías: puritanos y avivamientos (John Knox, John Wesley, George Whitefield,
 * Jonathan Edwards, Charles Spurgeon). Published 2026-11-29.
 */
export const biografiasAvivamientoArticles: ProtestantArticle[] = [
  {
    pillar: "protestantismo",
    slug: "john-knox-biografia",
    title: "John Knox: biografía del reformador de Escocia",
    description:
      "Quién fue John Knox: de esclavo en galeras a reformador de Escocia. Ginebra, la Confesión escocesa, María Estuardo y su legado presbiteriano hasta hoy.",
    keywords:
      "John Knox biografía, quién fue John Knox, reforma escocesa, John Knox y María Estuardo, fundador del presbiterianismo",
    published: "2026-11-29",
    readMinutes: 6,
    person: {
      name: "John Knox",
      alternateName: ["Juan Knox", "Ioannes Knoxus"],
      birthDate: "1514",
      deathDate: "1572-11-24",
      birthPlace: "Haddington, Escocia",
      deathPlace: "Edimburgo, Escocia",
      nationality: "Escocesa",
      jobTitle: "Reformador protestante y predicador",
      sameAs: [
        "https://es.wikipedia.org/wiki/John_Knox",
        "https://en.wikipedia.org/wiki/John_Knox",
        "https://www.wikidata.org/wiki/Q189937",
        "https://www.britannica.com/biography/John-Knox",
      ],
    },
    faq: [
      {
        q: "¿John Knox fundó la Iglesia presbiteriana?",
        a: "Knox fue la figura principal de la Reforma en Escocia y redactó, con otros cinco ministros, la Confesión escocesa y el Primer Libro de Disciplina de 1560. El sistema presbiteriano completo, con presbiterios y asambleas, se consolidó después de su muerte, sobre todo con Andrew Melville. Por eso se le considera padre del presbiterianismo, aunque no lo diseñó solo.",
      },
      {
        q: "¿Es cierto que María Estuardo temía más las oraciones de Knox que a un ejército?",
        a: "Esa frase circula mucho, pero no aparece en documentos de la época. Lo que sí está documentado son varias entrevistas tensas entre Knox y la reina, que él mismo narró en su Historia de la Reforma en Escocia.",
      },
      {
        q: "¿Knox tradujo la Biblia de Ginebra?",
        a: "No. La Biblia de Ginebra (1560) fue obra de exiliados ingleses en Ginebra, con William Whittingham como figura central. Knox pastoreaba esa misma congregación de refugiados, de modo que vivió de cerca el proyecto, pero no figura como traductor.",
      },
      {
        q: "¿Dónde está enterrado John Knox?",
        a: "Fue sepultado en el antiguo cementerio junto a la iglesia de St Giles, en Edimburgo. Ese terreno quedó luego cubierto por edificios y un estacionamiento, y hoy una sencilla marca recuerda el lugar aproximado.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — John Knox", url: "https://www.britannica.com/biography/John-Knox" },
      {
        label: "Christian History Institute — Timeline: Journeying with John Knox",
        url: "https://christianhistoryinstitute.org/magazine/article/timeline-journeying-with-john-knox",
      },
      { label: "Christian Classics Ethereal Library — Obras de John Knox", url: "https://ccel.org/ccel/knox" },
    ],
    blocks: [
      {
        type: "p",
        text: "John Knox (hacia 1514–1572) fue el predicador que encabezó la Reforma protestante en Escocia. Pasó de sacerdote y notario a seguidor del mártir George Wishart, sobrevivió casi dos años remando como esclavo en galeras francesas, pastoreó a refugiados en Ginebra y regresó a su país en 1559 para dar forma a una iglesia reformada que hoy es la raíz de millones de presbiterianos en el mundo, también en América Latina.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: hacia 1514, en Haddington (East Lothian), Escocia; el año exacto se discute.",
          "Muerte: 24 de noviembre de 1572, en Edimburgo.",
          "Conocido por: dirigir la Reforma escocesa y sentar las bases de la Iglesia presbiteriana.",
          "Obras principales: Confesión escocesa (1560, como coautor), Primer Libro de Disciplina (1560), Historia de la Reforma en Escocia.",
          "Tradición: reformada o calvinista, presbiteriana.",
        ],
      },
      { type: "h2", text: "Primeros años: de sacerdote a discípulo de Wishart" },
      {
        type: "p",
        text: "Knox nació en una familia modesta de Haddington, al este de Edimburgo. Probablemente estudió en la Universidad de St Andrews, fue ordenado sacerdote y trabajó como notario apostólico y tutor de hijos de familias nobles. Escocia era entonces un reino pobre, aliado de Francia y con una iglesia muy rica en tierras, donde las ideas de Lutero circulaban a escondidas.",
      },
      {
        type: "p",
        text: "El giro llegó con George Wishart, un predicador que recorría el país enseñando la justificación por la fe. Knox lo acompañó como guardaespaldas, armado con una espada de dos manos. En marzo de 1546 Wishart fue quemado en St Andrews por orden del cardenal David Beaton. Meses después un grupo de nobles protestantes asesinó al cardenal y ocupó el castillo de la ciudad. Knox se unió a ellos en 1547 con sus alumnos, y allí la congregación le pidió públicamente que predicara. Aceptó entre lágrimas: fue su llamado al ministerio.",
      },
      { type: "h2", text: "Galeras, Inglaterra y el exilio en Ginebra" },
      {
        type: "p",
        text: "En julio de 1547 una flota francesa tomó el castillo. Knox fue condenado a remar en las galeras durante unos diecinueve meses, una experiencia que dañó su salud para siempre. Liberado a comienzos de 1549, probablemente por gestión del gobierno inglés, se estableció en Inglaterra bajo el joven rey Eduardo VI. Predicó en Berwick y Newcastle, fue capellán real, rechazó un obispado y presionó para que el Libro de Oración Común de 1552 aclarara que arrodillarse en la Cena no significaba adorar el pan.",
      },
      {
        type: "p",
        text: "Cuando María Tudor subió al trono en 1553 y restauró el catolicismo, Knox huyó al continente. Tras un conflicto amargo entre refugiados ingleses en Fráncfort sobre la liturgia, se instaló en Ginebra, donde pastoreó a la congregación inglesa entre 1556 y 1559 y trató de cerca a Juan Calvino. Escribió que aquella ciudad era la escuela de Cristo más perfecta desde los días de los apóstoles. Allí también se casó con Marjory Bowes, su primera esposa. Para conocer mejor a su maestro, lee la [biografía de Juan Calvino](/protestantismo/juan-calvino-biografia).",
      },
      {
        type: "p",
        text: "En 1558 publicó El primer toque de trompeta contra el monstruoso gobierno de las mujeres, un panfleto contra las reinas católicas de su tiempo. El momento fue pésimo: ese mismo año subió al trono inglés Isabel I, protestante, que nunca le perdonó el título y le negó el paso por Inglaterra.",
      },
      { type: "h2", text: "El regreso a Escocia y la Reforma de 1560" },
      {
        type: "p",
        text: "Knox volvió a Escocia en mayo de 1559, en plena tensión entre los nobles protestantes (los llamados Lores de la Congregación) y la regente católica María de Guisa. Sus sermones encendieron el movimiento; en Perth, tras una predicación suya, una multitud destruyó imágenes y conventos, algo que él mismo justificó. Con ayuda militar inglesa, los protestantes se impusieron, y en agosto de 1560 el Parlamento escocés rechazó la autoridad del papa, prohibió la misa y aprobó la Confesión escocesa, redactada en pocos días por Knox y otros cinco ministros llamados todos John.",
      },
      {
        type: "p",
        text: "Ese mismo año preparó con ellos el Primer Libro de Disciplina, un plan ambicioso: una escuela en cada parroquia, universidades reformadas, ayuda para los pobres y ministros elegidos por las congregaciones. Muchos nobles prefirieron quedarse con las tierras de la antigua iglesia, de modo que el plan solo se cumplió en parte, pero la idea de educación para todos marcó la cultura escocesa por siglos.",
      },
      { type: "h3", text: "Frente a María Estuardo" },
      {
        type: "p",
        text: "En 1561 regresó de Francia la joven reina María Estuardo, católica, y oyó misa en su capilla. Knox, ya ministro de St Giles en Edimburgo, la criticó desde el púlpito, y ella lo llamó varias veces a palacio. En esas entrevistas, que él relató en su Historia, defendió que los súbditos no deben obedecer a un gobernante cuando este manda contra Dios, idea que resumía con Hechos 5:29: «Es menester obedecer a Dios antes que a los hombres» (Hechos 5:29, RV1909). María abdicó en 1567, y Knox predicó en la coronación de su hijo, Jacobo VI.",
      },
      { type: "h2", text: "Lo que enseñó Knox en palabras sencillas" },
      {
        type: "ul",
        items: [
          "La Escritura manda en la iglesia: el culto debe incluir solo lo que Dios ordena en su Palabra, no invenciones humanas.",
          "Salvación por gracia: Cristo es el único mediador y el perdón se recibe por la fe, no por méritos ni por la misa.",
          "Predicación en el centro: el sermón en lengua del pueblo reemplazó a la liturgia en latín.",
          "Disciplina como marca de la iglesia: junto a la Palabra y los sacramentos, la corrección fraterna protege a la congregación.",
          "Límites del poder: los gobernantes también están bajo la ley de Dios, y en casos extremos se les puede resistir.",
        ],
      },
      {
        type: "p",
        text: "Estas convicciones lo ubican dentro de la [tradición reformada o calvinista](/protestantismo/tradicion-reformada-calvinista). Si quieres ver cómo se organiza hoy esa herencia, con ancianos y presbiterios, revisa [la Iglesia presbiteriana explicada](/protestantismo/iglesia-presbiteriana-explicada).",
      },
      { type: "h2", text: "Sombras y límites" },
      {
        type: "p",
        text: "Knox fue valiente, pero también duro. Aprobó la destrucción de templos y obras de arte, pidió la pena de muerte para quienes celebraran la misa y su lenguaje contra las mujeres gobernantes fue ofensivo incluso para sus aliados; el propio Calvino tomó distancia del panfleto. Su segundo matrimonio, en 1564, con Margaret Stewart, una joven de unos diecisiete años cuando él pasaba de los cincuenta, escandalizó a sus contemporáneos. Reconocer esto no borra su obra: muestra que Dios usa a personas con defectos reales, y que la fidelidad doctrinal no excusa la falta de mansedumbre.",
      },
      { type: "h2", text: "Su legado hoy, también en el mundo hispano" },
      {
        type: "p",
        text: "Knox murió en Edimburgo el 24 de noviembre de 1572, agotado, después de predicar con dificultad sus últimos meses. En 1647 la Iglesia de Escocia adoptó la Confesión de Westminster, que reemplazó a la Confesión escocesa y que hoy usan muchas iglesias presbiterianas; puedes estudiarla en [la Confesión de Fe de Westminster explicada](/protestantismo/confesion-de-fe-de-westminster-explicada).",
      },
      {
        type: "p",
        text: "Del modelo escocés y de sus herederos en Estados Unidos nacieron las misiones presbiterianas que llegaron a México desde 1872 y a Guatemala en 1882, origen de algunas de las iglesias reformadas más antiguas de habla hispana. Puedes seguir esa historia en [evangélicos en México](/protestantismo/evangelicos-en-mexico-historia) y [evangélicos en Guatemala](/protestantismo/evangelicos-en-guatemala-historia). Para ubicar a Knox entre sus contemporáneos, consulta también [líderes de la Reforma además de Lutero](/protestantismo/lideres-de-la-reforma-ademas-de-lutero).",
      },
      { type: "h2", text: "Qué podemos aprender hoy de John Knox" },
      {
        type: "ul",
        items: [
          "El llamado puede llegar por medio de la iglesia: Knox no buscó el púlpito, la congregación lo reconoció en él.",
          "El sufrimiento forma al siervo: las galeras y el exilio no apagaron su fe, la templaron.",
          "La Biblia en el centro del culto sigue siendo una prioridad sana para cualquier congregación.",
          "La educación es parte de la misión: su sueño de una escuela en cada parroquia sigue siendo un desafío para las iglesias de América Latina.",
          "La firmeza necesita amor: su vida advierte que la verdad dicha sin mansedumbre hiere más de lo necesario.",
        ],
      },
      {
        type: "p",
        text: "Si quieres profundizar en el contexto, lee la [historia de la Reforma protestante](/protestantismo/historia-de-la-reforma-protestante) y la biografía de un precursor que también arriesgó la vida por la Palabra: [William Tyndale](/protestantismo/william-tyndale-biografia).",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "john-wesley-biografia",
    title: "John Wesley: vida, conversión y legado del metodismo",
    description:
      "Quién fue John Wesley: Epworth, el Club Santo, Georgia, Aldersgate en 1738, la predicación al aire libre, su teología y el legado metodista en Latinoamérica.",
    keywords:
      "John Wesley biografía, quién fue John Wesley, Juan Wesley fundador del metodismo, experiencia de Aldersgate, teología de John Wesley",
    published: "2026-11-29",
    readMinutes: 6,
    person: {
      name: "John Wesley",
      alternateName: ["Juan Wesley"],
      birthDate: "1703-06-28",
      deathDate: "1791-03-02",
      birthPlace: "Epworth, Lincolnshire, Inglaterra",
      deathPlace: "Londres, Inglaterra",
      nationality: "Inglesa",
      jobTitle: "Clérigo anglicano, evangelista y fundador del metodismo",
      sameAs: [
        "https://es.wikipedia.org/wiki/John_Wesley",
        "https://en.wikipedia.org/wiki/John_Wesley",
        "https://www.wikidata.org/wiki/Q213393",
        "https://www.britannica.com/biography/John-Wesley",
      ],
    },
    faq: [
      {
        q: "¿Qué pasó en Aldersgate el 24 de mayo de 1738?",
        a: "Wesley asistió de mala gana a una reunión en la calle Aldersgate, en Londres, donde alguien leía el prefacio de Lutero a la carta a los Romanos. Según su diario, mientras se describía el cambio que Dios obra en el corazón por la fe en Cristo, sintió su corazón extrañamente templado y recibió la seguridad de que sus pecados estaban perdonados.",
      },
      {
        q: "¿John Wesley dejó la Iglesia de Inglaterra?",
        a: "No. Murió como clérigo anglicano y pidió a sus seguidores no separarse. Sin embargo, en 1784 ordenó ministros para Estados Unidos, y ese mismo año nació allí la Iglesia Metodista Episcopal. En Inglaterra la separación formal llegó después de su muerte.",
      },
      {
        q: "¿Wesley inventó el culto de vigilia de fin de año?",
        a: "La vigilia nocturna nació entre los mineros convertidos de Kingswood a comienzos de la década de 1740, y los Wesley la adoptaron y difundieron. En 1755 John Wesley celebró además el primer servicio de renovación del pacto, que muchas iglesias unieron después a la noche de fin de año.",
      },
      {
        q: "¿Cuál es la diferencia entre Wesley y Calvino sobre la salvación?",
        a: "Ambos enseñaron la salvación por gracia mediante la fe. Wesley, en la línea arminiana, sostuvo que la gracia preveniente capacita a toda persona para responder a Dios y que el creyente puede apartarse; la tradición reformada enseña la elección incondicional y la perseverancia de los santos.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — John Wesley", url: "https://www.britannica.com/biography/John-Wesley" },
      {
        label: "United Methodist Church — Are Watch Night services connected to John Wesley?",
        url: "https://www.umc.org/en/content/ask-the-umc-are-watch-night-services-connected-to-john-wesley",
      },
      {
        label: "Wesley Heritage Foundation — Segunda edición de las Obras de Wesley",
        url: "https://www.wesleyheritagefoundation.org/blog/second-edition-of-the-obras-de-wesley",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "John Wesley (1703–1791) fue un clérigo anglicano inglés que, junto con su hermano Carlos, dio origen al movimiento metodista. Tras una experiencia de seguridad de salvación en Aldersgate en 1738, predicó durante más de cincuenta años a mineros, obreros y campesinos, organizó a los convertidos en pequeños grupos de discipulado y dejó una herencia que hoy incluye a metodistas, nazarenos, wesleyanos y buena parte del pentecostalismo.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 17 de junio de 1703 según el calendario juliano vigente en Inglaterra (28 de junio en el gregoriano), en Epworth, Lincolnshire.",
          "Muerte: 2 de marzo de 1791, en Londres.",
          "Conocido por: fundar el metodismo y promover la predicación al aire libre y la santidad práctica.",
          "Obras principales: Sermones sobre diversas ocasiones, Notas explicativas sobre el Nuevo Testamento (1755), su Diario, Pensamientos sobre la esclavitud (1774).",
          "Tradición: anglicana y metodista; teología arminiana o wesleyana.",
        ],
      },
      { type: "h2", text: "Epworth, Oxford y el Club Santo" },
      {
        type: "p",
        text: "John fue el decimoquinto hijo de Samuel Wesley, pastor anglicano de Epworth, y de Susana Wesley, una mujer de gran disciplina que educaba a cada hijo en casa y dedicaba tiempo a cada uno por separado. En febrero de 1709 la rectoría se incendió y el niño, de cinco años, fue rescatado por una ventana. Su madre lo llamó desde entonces un tizón arrebatado del fuego, imagen de Zacarías 3:2 que él aplicó a su propia vida.",
      },
      {
        type: "p",
        text: "Estudió en Christ Church, Oxford, fue ordenado diácono en 1725 y elegido miembro del Lincoln College en 1726. Allí se unió al grupo que su hermano Carlos había formado y que los compañeros llamaban con burla el Club Santo o los metodistas, por su método estricto: lectura de la Biblia, comunión frecuente, ayuno y visitas a presos y pobres. Era una fe seria y sacrificada, pero Wesley confesaría después que le faltaba la paz del perdón.",
      },
      { type: "h2", text: "Georgia y la crisis espiritual" },
      {
        type: "p",
        text: "En octubre de 1735 los hermanos Wesley zarparon hacia la colonia de Georgia como misioneros. En una tormenta en alta mar, John tuvo miedo de morir, mientras un grupo de moravos alemanes cantaba himnos con calma. Esa serenidad lo marcó. En Georgia su ministerio fracasó: era rígido, se enredó en un noviazgo frustrado con Sophia Hopkey, luego le negó la comunión y terminó enfrentando un proceso legal. En diciembre de 1737 salió de la colonia, abatido. Para conocer a quienes tanto lo influyeron, lee sobre la [Iglesia morava](/protestantismo/iglesia-morava-unitas-fratrum) y el [pietismo](/protestantismo/pietismo-y-protestantismo-evangelico).",
      },
      { type: "h2", text: "Aldersgate, 24 de mayo de 1738" },
      {
        type: "p",
        text: "De vuelta en Londres, el moravo Peter Böhler le insistió en que la fe salvadora es confianza personal en Cristo, acompañada de seguridad. La noche del 24 de mayo de 1738, en una reunión en la calle Aldersgate, alguien leía el prefacio de Lutero a la carta a los Romanos. Wesley escribió en su diario que sintió su corazón extrañamente templado, que confió en Cristo solo para su salvación y que recibió la seguridad de que Él había quitado sus pecados. Para él, eso era lo que describe Romanos 8:16: «Porque el mismo Espíritu da testimonio a nuestro espíritu que somos hijos de Dios» (Romanos 8:16, RV1909).",
      },
      { type: "h2", text: "Un ministerio de cincuenta años" },
      {
        type: "p",
        text: "Las iglesias anglicanas pronto le cerraron los púlpitos. En 1739 su amigo [George Whitefield](/protestantismo/george-whitefield-biografia) lo invitó a Bristol, y el 2 de abril predicó por primera vez al aire libre a una multitud de trabajadores. A Wesley, hombre ordenado y formal, le costó aceptar ese método, pero lo practicó el resto de su vida. Según los cálculos tradicionales de sus biógrafos, recorrió unos 400.000 kilómetros, casi siempre a caballo, y predicó más de 40.000 sermones.",
      },
      { type: "h3", text: "Sociedades, clases y vigilias" },
      {
        type: "p",
        text: "Su genio fue organizar. Los convertidos se reunían en sociedades, divididas desde 1742 en clases de unas doce personas con un líder que preguntaba cada semana por el estado del alma de cada uno. Usó predicadores laicos, construyó capillas y celebraba conferencias anuales. Entre los mineros de Kingswood nació la costumbre de pasar noches en oración, y Wesley la extendió por todo el movimiento; en 1755 creó además el servicio de renovación del pacto. De allí viene la vigilia de fin de año que muchas iglesias hispanas conservan: lee [el culto de fin de año y vigilia](/devocionales/culto-de-fin-de-ano-y-vigilia).",
      },
      { type: "h3", text: "Hacia una iglesia propia" },
      {
        type: "p",
        text: "Después de la independencia de Estados Unidos, los metodistas estadounidenses quedaron sin sacramentos. En 1784 Wesley ordenó a Thomas Coke como superintendente y a otros dos como presbíteros, y en la Conferencia de Navidad de Baltimore, ese mismo año, nació la Iglesia Metodista Episcopal. Wesley murió en su casa de City Road, Londres, el 2 de marzo de 1791, a los 87 años.",
      },
      { type: "h2", text: "Lo que enseñó Wesley" },
      {
        type: "ul",
        items: [
          "Gracia preveniente: Dios se adelanta y capacita a toda persona para responder al evangelio.",
          "Justificación por la fe: el perdón es un regalo recibido por la fe, como enseñaron Lutero y Calvino.",
          "Seguridad de la salvación: el creyente puede saber, por el testimonio del Espíritu, que es hijo de Dios.",
          "Santificación y perfección cristiana: la meta es amar a Dios y al prójimo de todo corazón en esta vida, no una impecabilidad absoluta.",
          "Santidad social: la fe se demuestra en obras de misericordia, educación, salud y lucha contra la injusticia.",
        ],
      },
      {
        type: "p",
        text: "Su postura arminiana lo enfrentó con amigos calvinistas como Whitefield. Si quieres entender ese debate con equilibrio, lee [calvinismo vs. arminianismo](/protestantismo/calvinismo-vs-arminianismo). Para la vida de las iglesias que nacieron de él, ve a [la tradición metodista y wesleyana](/protestantismo/tradicion-metodista-wesleyana).",
      },
      { type: "h2", text: "Controversias y límites de John Wesley" },
      {
        type: "p",
        text: "Wesley fue autoritario con sus predicadores y su matrimonio con la viuda Mary Vazeille, en 1751, fue muy infeliz; terminaron viviendo separados. En política se opuso a la independencia estadounidense. En cambio, en la cuestión de la esclavitud fue claro y temprano: en 1774 publicó Pensamientos sobre la esclavitud, una condena directa del comercio de personas, y pocos días antes de morir escribió a William Wilberforce para animarlo en su campaña abolicionista. Sus doctrinas de la perfección cristiana también generaron malentendidos que él mismo tuvo que aclarar muchas veces.",
      },
      { type: "h2", text: "El legado de John Wesley en el mundo hispano" },
      {
        type: "p",
        text: "El metodismo llegó a América Latina en el siglo XIX con misioneros británicos y estadounidenses, y de su seno salieron movimientos propios. En Chile, el avivamiento de 1909 en la Iglesia Metodista Episcopal de Valparaíso dio origen a la [Iglesia Metodista Pentecostal de Chile](/protestantismo/iglesia-metodista-pentecostal-de-chile). La enseñanza de Wesley sobre la santificación alimentó el [movimiento de santidad y la Iglesia del Nazareno](/protestantismo/movimiento-de-santidad-nazareno), que a su vez preparó el terreno del pentecostalismo. En español existen las Obras de Wesley, una colección de varios tomos dirigida por el historiador cubano Justo L. González y publicada desde 1996 por la Wesley Heritage Foundation.",
      },
      { type: "h2", text: "Qué podemos aprender hoy de John Wesley" },
      {
        type: "ul",
        items: [
          "La religiosidad seria no basta: Wesley necesitó descubrir la gracia antes de poder predicarla.",
          "Los grupos pequeños transforman: rendir cuentas semanalmente sobre tu vida espiritual sigue siendo una herramienta poderosa.",
          "Ve a donde está la gente: si el templo se cierra, el evangelio sale a la calle.",
          "La fe toca la sociedad: oración y compromiso con el pobre van juntos.",
          "La disciplina diaria sostiene una vida larga: su constancia en la oración y la lectura duró hasta los 87 años.",
        ],
      },
      {
        type: "p",
        text: "Compara su historia con la de su contemporáneo [Jonathan Edwards](/protestantismo/jonathan-edwards-biografia), que vivió el mismo avivamiento desde una teología reformada.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "george-whitefield-biografia",
    title: "George Whitefield: el predicador del Gran Despertar",
    description:
      "Quién fue George Whitefield: el evangelista que predicó a multitudes en Inglaterra y América, su mensaje del nuevo nacimiento y su papel en la esclavitud.",
    keywords:
      "George Whitefield biografía, quién fue George Whitefield, Gran Despertar predicador, Whitefield y la esclavitud, predicación al aire libre",
    published: "2026-11-29",
    readMinutes: 6,
    person: {
      name: "George Whitefield",
      alternateName: ["Jorge Whitefield", "George Whitfield"],
      birthDate: "1714-12-27",
      deathDate: "1770-09-30",
      birthPlace: "Gloucester, Inglaterra",
      deathPlace: "Newburyport, Massachusetts, América británica",
      nationality: "Inglesa",
      jobTitle: "Clérigo anglicano y evangelista",
      sameAs: [
        "https://es.wikipedia.org/wiki/George_Whitefield",
        "https://en.wikipedia.org/wiki/George_Whitefield",
        "https://www.wikidata.org/wiki/Q314399",
        "https://www.britannica.com/biography/George-Whitefield",
      ],
    },
    faq: [
      {
        q: "¿Cuántas personas escuchaban a Whitefield?",
        a: "Las cifras de la época varían y a veces se exageraban. Benjamin Franklin, que no compartía su fe, hizo un cálculo en Filadelfia y concluyó en su Autobiografía que más de treinta mil personas podían oírlo al aire libre. Se estima que predicó unas 18.000 veces en su vida.",
      },
      {
        q: "¿Whitefield tuvo esclavos?",
        a: "Sí. Promovió que Georgia legalizara la esclavitud, cosa que ocurrió en 1751, usó trabajo esclavo para sostener su orfanato de Bethesda y al morir dejó decenas de esclavos en herencia a la condesa de Huntingdon. También criticó la crueldad de los amos y predicó a los africanos, pero nunca se opuso a la institución.",
      },
      {
        q: "¿Whitefield y Wesley eran amigos o enemigos?",
        a: "Ambas cosas en distintos momentos. Fueron compañeros en Oxford y Whitefield lo introdujo a la predicación al aire libre. En 1740 se distanciaron por la predestinación, pues Whitefield era calvinista y Wesley arminiano, pero se reconciliaron, y Wesley predicó en Londres un sermón en memoria de Whitefield.",
      },
      {
        q: "¿Dónde está enterrado George Whitefield?",
        a: "Murió el 30 de septiembre de 1770 en Newburyport, Massachusetts, y fue sepultado, según su deseo, bajo el púlpito de la iglesia presbiteriana Old South de esa ciudad.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — George Whitefield", url: "https://www.britannica.com/biography/George-Whitefield" },
      {
        label: "Christian History Institute — Slaveholding Evangelist",
        url: "https://christianhistoryinstitute.org/magazine/article/slaveholding-evangelist",
      },
      {
        label: "New Georgia Encyclopedia — George Whitefield (1714-1770)",
        url: "https://www.georgiaencyclopedia.org/articles/history-archaeology/george-whitefield-1714-1770/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "George Whitefield (1714–1770) fue un clérigo anglicano inglés y el evangelista más famoso del siglo XVIII. Predicó al aire libre a multitudes en Inglaterra, Escocia y las colonias británicas de América, y fue la voz que unió los avivamientos de ambos lados del Atlántico en lo que se conoce como el Gran Despertar. Su mensaje central fue la necesidad del nuevo nacimiento; su gran mancha, haber defendido y practicado la esclavitud.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 16 de diciembre de 1714 según el calendario juliano (27 de diciembre en el gregoriano), en la posada Bell Inn de Gloucester, Inglaterra.",
          "Muerte: 30 de septiembre de 1770, en Newburyport, Massachusetts.",
          "Conocido por: la predicación itinerante y al aire libre, y su papel en el Gran Despertar.",
          "Obras principales: sermones publicados, sus Diarios y sus cartas; fundó el orfanato de Bethesda en Georgia (1740).",
          "Tradición: anglicana, de teología calvinista; cercano al metodismo calvinista.",
        ],
      },
      { type: "h2", text: "De la posada a Oxford" },
      {
        type: "p",
        text: "Whitefield creció en la posada que regentaba su familia en Gloucester. Su padre murió cuando él tenía dos años, y de joven sirvió a los clientes del negocio. Tenía un talento natural para la actuación y la lectura en voz alta, que más tarde se convertiría en su gran herramienta de predicación. En 1732 entró en el Pembroke College de Oxford como estudiante pobre, pagando sus estudios con trabajos de servicio a otros alumnos.",
      },
      {
        type: "p",
        text: "En Oxford conoció a Carlos y [John Wesley](/protestantismo/john-wesley-biografia) y se unió al Club Santo. Durante meses intentó ganarse la paz con ayunos extremos, hasta enfermar. En 1735, leyendo una obra del puritano escocés Henry Scougal, comprendió que el cristianismo verdadero es la vida de Dios en el alma, no un esfuerzo humano, y experimentó lo que llamó su nuevo nacimiento. Fue ordenado diácono en 1736, con apenas 21 años.",
      },
      { type: "h2", text: "La predicación al aire libre" },
      {
        type: "p",
        text: "Sus primeros sermones en Londres y Bristol atrajeron a multitudes, pero muchos párrocos le cerraron las puertas por su insistencia en la conversión. En febrero de 1739 salió al campo de Kingswood, cerca de Bristol, y predicó a los mineros del carbón. Las lágrimas dejaban surcos blancos en sus rostros ennegrecidos, según contó él mismo. Semanas después convenció a Wesley de seguir ese ejemplo. Era un cambio enorme: un ministro ordenado predicando sin templo, sin permiso del párroco y a cualquiera que quisiera oír.",
      },
      {
        type: "p",
        text: "Su texto favorito venía de Jesús a Nicodemo: «Os es necesario nacer otra vez» (Juan 3:7, RV1909). No bastaba ser bautizado, ir a la iglesia o ser moral: cada persona necesitaba una obra interior del Espíritu. Puedes leer todo el diálogo en [Juan 3](/biblia/juan/3).",
      },
      { type: "h2", text: "América y el Gran Despertar" },
      {
        type: "p",
        text: "Whitefield viajó a las colonias americanas siete veces y cruzó el Atlántico trece, algo agotador en barcos de vela. En su gira de 1739 a 1741 recorrió desde Georgia hasta Nueva Inglaterra. En Filadelfia se hizo amigo de Benjamin Franklin, que imprimió sus sermones y admiró su voz, aunque nunca se convirtió. En 1740 visitó Northampton, la iglesia de [Jonathan Edwards](/protestantismo/jonathan-edwards-biografia), y Edwards lloró durante su sermón. Su predicación unió a colonos de distintas denominaciones en una experiencia común y ayudó a crear una identidad evangélica que cruzaba fronteras.",
      },
      {
        type: "p",
        text: "En 1740 fundó cerca de Savannah el orfanato de Bethesda, por el que recaudó fondos toda su vida. En Escocia participó en el avivamiento de Cambuslang de 1742. En Inglaterra fue capellán de la condesa de Huntingdon, que financió capillas para predicadores calvinistas, y levantó templos propios en Londres. Se casó en 1741 con Elizabeth James, viuda; su único hijo murió siendo bebé.",
      },
      { type: "h2", text: "Su teología: calvinista y evangélica" },
      {
        type: "ul",
        items: [
          "Nuevo nacimiento: la conversión es obra del Espíritu Santo, no resultado de la educación religiosa.",
          "Gracia soberana: a diferencia de Wesley, creía que Dios elige y preserva a los suyos; esto los separó en 1740.",
          "Justificación por la fe sola, sin obras humanas que la merezcan.",
          "Unidad evangélica: predicaba en púlpitos anglicanos, presbiterianos, bautistas o congregacionalistas por igual.",
          "Predicación para el corazón: usaba drama, historias y llamados directos a la decisión.",
        ],
      },
      {
        type: "p",
        text: "Whitefield no fundó una denominación propia. Prefería sembrar y dejar que otros organizaran; por eso, mientras Wesley creó una red de sociedades y clases que perduró, buena parte del fruto de Whitefield se integró en iglesias ya existentes. Esa diferencia ayuda a entender por qué el metodismo calvinista inglés quedó pequeño, mientras su influencia personal fue enorme." },
      {
        type: "p",
        text: "Su disputa con Wesley, que puedes entender mejor en [calvinismo vs. arminianismo](/protestantismo/calvinismo-vs-arminianismo), terminó en reconciliación personal: Whitefield pidió que Wesley predicara en su funeral en Londres, y así se hizo.",
      },
      { type: "h2", text: "La mancha de la esclavitud" },
      {
        type: "p",
        text: "Hay que decirlo sin rodeos. En 1740 Whitefield publicó una carta que denunciaba la crueldad de los amos en las colonias del sur y les reprochaba no evangelizar a los africanos. Pero no condenó la esclavitud en sí. Al contrario: para sostener Bethesda, presionó a las autoridades de Georgia para que permitieran la esclavitud, prohibida allí al fundarse la colonia, y la prohibición se levantó en 1751. Compró esclavos, explotó una plantación en Carolina del Sur para financiar el orfanato y, al morir, legó la propiedad de Bethesda, con decenas de esclavos, a la condesa de Huntingdon.",
      },
      {
        type: "p",
        text: "Muchos africanos esclavizados y libres escucharon su predicación y se convirtieron; la joven poeta Phillis Wheatley, esclavizada en Boston, escribió una elegía a su muerte. Esa paradoja es dolorosa: el mismo hombre que proclamaba a todos el nuevo nacimiento defendió un sistema que negaba la dignidad de los oyentes que Dios salvaba. Para conocer cómo las comunidades afroamericanas tomaron el evangelio y lo vivieron con libertad, lee [las iglesias protestantes afroamericanas](/protestantismo/iglesias-protestantes-afroamericanas).",
      },
      { type: "h2", text: "Muerte y legado" },
      {
        type: "p",
        text: "Whitefield predicó hasta el final. El 29 de septiembre de 1770 habló al aire libre en Exeter, Nuevo Hampshire, a pesar del asma, y murió a la mañana siguiente en la casa pastoral de Newburyport, Massachusetts. Tenía 55 años. Fue sepultado bajo el púlpito de la iglesia presbiteriana Old South.",
      },
      {
        type: "p",
        text: "Su modelo de evangelista itinerante, que predica fuera de los templos y llama a la conversión inmediata, se repite en los grandes evangelistas posteriores y en las campañas al aire libre que muchas iglesias latinoamericanas conocen bien. Puedes comparar su estilo con el de [Charles Spurgeon](/protestantismo/charles-spurgeon-biografia), que admiraba profundamente a Whitefield, y conocer al anglicanismo del que nunca salió en [la Iglesia anglicana y episcopal](/protestantismo/iglesia-anglicana-episcopal).",
      },
      { type: "h2", text: "Qué podemos aprender hoy de George Whitefield" },
      {
        type: "ul",
        items: [
          "El evangelio es urgente: Whitefield predicaba como quien sabe que el tiempo es corto.",
          "La conversión es obra de Dios: el talento ayuda, pero solo el Espíritu da vida nueva.",
          "La unidad evangélica es posible: se puede cooperar con creyentes de otras denominaciones sin negar convicciones.",
          "Ningún líder está por encima de la crítica: su ceguera ante la esclavitud nos obliga a examinar qué injusticias toleramos hoy.",
          "Se puede discrepar y reconciliarse: su amistad con Wesley sobrevivió a una fuerte disputa doctrinal.",
        ],
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "jonathan-edwards-biografia",
    title: "Jonathan Edwards: biografía del teólogo del avivamiento",
    description:
      "Quién fue Jonathan Edwards: pastor de Northampton, teólogo del Gran Despertar, autor de Los afectos religiosos, y su contradicción como dueño de esclavos.",
    keywords:
      "Jonathan Edwards biografía, quién fue Jonathan Edwards, Pecadores en las manos de un Dios airado, Los afectos religiosos Edwards, Jonathan Edwards y la esclavitud",
    published: "2026-11-29",
    readMinutes: 6,
    person: {
      name: "Jonathan Edwards",
      alternateName: ["Jonatán Edwards"],
      birthDate: "1703-10-05",
      deathDate: "1758-03-22",
      birthPlace: "East Windsor, Connecticut, América británica",
      deathPlace: "Princeton, Nueva Jersey, América británica",
      nationality: "Colonial británica (Nueva Inglaterra)",
      jobTitle: "Pastor, teólogo y filósofo",
      sameAs: [
        "https://es.wikipedia.org/wiki/Jonathan_Edwards_(te%C3%B3logo)",
        "https://en.wikipedia.org/wiki/Jonathan_Edwards_(theologian)",
        "https://www.wikidata.org/wiki/Q313073",
        "https://www.britannica.com/biography/Jonathan-Edwards",
      ],
    },
    faq: [
      {
        q: "¿De qué trata el sermón Pecadores en las manos de un Dios airado?",
        a: "Lo predicó en Enfield el 8 de julio de 1741. Usa imágenes fuertes para mostrar que solo la paciencia de Dios sostiene al pecador no arrepentido, y termina con una invitación urgente a refugiarse en Cristo. Es su sermón más famoso, pero no representa toda su predicación, que habla mucho de la belleza y el amor de Dios.",
      },
      {
        q: "¿Por qué despidieron a Jonathan Edwards de su iglesia?",
        a: "En 1750 la congregación de Northampton lo destituyó porque quiso exigir una confesión creíble de fe para participar en la Cena del Señor, revirtiendo la práctica más abierta de su abuelo Solomon Stoddard. Influyeron también tensiones con familias poderosas del pueblo.",
      },
      {
        q: "¿Jonathan Edwards tuvo esclavos?",
        a: "Sí. En 1731 compró en Newport a una adolescente africana llamada Venus, y a lo largo de su vida tuvo otros esclavos, el último un niño llamado Titus en 1756. Criticó aspectos del comercio de esclavos, pero defendió el derecho de los pastores a poseerlos. Su hijo Jonathan Edwards Jr. y su discípulo Samuel Hopkins se convirtieron en abolicionistas.",
      },
      {
        q: "¿Hay libros de Jonathan Edwards en español?",
        a: "Sí. Varias de sus obras se han traducido, entre ellas Los afectos religiosos, publicado por Publicaciones Faro de Gracia en el año 2000, además de sermones y ediciones abreviadas en distintas editoriales evangélicas.",
      },
    ],
    sources: [
      { label: "Jonathan Edwards Center, Universidad de Yale", url: "http://edwards.yale.edu/" },
      { label: "Princeton & Slavery Project — Jonathan Edwards", url: "https://slavery.princeton.edu/stories/jonathan-edwards" },
      { label: "Encyclopaedia Britannica — Jonathan Edwards", url: "https://www.britannica.com/biography/Jonathan-Edwards" },
    ],
    blocks: [
      {
        type: "p",
        text: "Jonathan Edwards (1703–1758) fue un pastor congregacionalista de Nueva Inglaterra y el teólogo más importante de la América colonial. Vivió de cerca los avivamientos de 1734–1735 y el Gran Despertar de 1740–1742, y escribió las obras más profundas sobre cómo distinguir una obra auténtica del Espíritu de una emoción pasajera. Fue también, como muchos ministros de su tiempo y su región, dueño de esclavos.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 5 de octubre de 1703, en East Windsor, Connecticut.",
          "Muerte: 22 de marzo de 1758, en Princeton, Nueva Jersey, tras una inoculación contra la viruela.",
          "Conocido por: su papel teológico en el Gran Despertar y el sermón Pecadores en las manos de un Dios airado (1741).",
          "Obras principales: Narración fiel (1737), Los afectos religiosos (1746), Vida de David Brainerd (1749), La libertad de la voluntad (1754).",
          "Tradición: puritana y reformada, congregacionalista.",
        ],
      },
      { type: "h2", text: "Infancia, Yale y conversión" },
      {
        type: "p",
        text: "Edwards fue el único hijo varón, entre diez hermanas, del pastor Timothy Edwards. Su madre, Esther, era hija de Solomon Stoddard, el ministro más influyente del valle del río Connecticut. Entró en Yale con apenas trece años y se graduó en 1720. Desde joven escribía notas sobre ciencia y filosofía, como sus observaciones sobre las arañas voladoras.",
      },
      {
        type: "p",
        text: "Hacia 1721, leyendo 1 Timoteo 1:17, experimentó un nuevo sentido de la gloria de Dios que describió más tarde en su Narración personal: la doctrina de la soberanía de Dios, que antes le parecía horrible, se le volvió dulce y hermosa. Pastoreó brevemente una iglesia presbiteriana en Nueva York y fue tutor en Yale. En esos años redactó sus Resoluciones, setenta propósitos para vivir para la gloria de Dios.",
      },
      { type: "h2", text: "Northampton y los avivamientos" },
      {
        type: "p",
        text: "En 1727 llegó a Northampton, Massachusetts, como ayudante de su abuelo Stoddard, y ese mismo año se casó con Sarah Pierpont, con quien tuvo once hijos. Al morir Stoddard en 1729 quedó como pastor único. Entre 1734 y 1735, tras una serie de sermones sobre la justificación por la fe, el pueblo vivió un despertar: cientos de personas se convirtieron. Edwards lo relató en su Narración fiel de la sorprendente obra de Dios (1737), leída en Inglaterra y Escocia, que inspiró a otros pastores a orar por avivamiento.",
      },
      {
        type: "p",
        text: "En 1740 [George Whitefield](/protestantismo/george-whitefield-biografia) predicó en Northampton y el fuego volvió. El 8 de julio de 1741, en Enfield, Edwards predicó Pecadores en las manos de un Dios airado. No gritaba ni gesticulaba: leía con calma su manuscrito, y aun así los oyentes clamaban antes de que terminara.",
      },
      { type: "h2", text: "Discernir el avivamiento: Los afectos religiosos" },
      {
        type: "p",
        text: "El Gran Despertar trajo también excesos: desmayos, visiones, predicadores que condenaban a otros pastores. Los críticos, como Charles Chauncy en Boston, decían que todo era histeria. Edwards respondió con una postura equilibrada en varias obras y, sobre todo, en Los afectos religiosos (1746). Allí argumenta que la verdadera religión consiste en gran parte en afectos santos, es decir, en un amor y un gozo reales hacia Dios, y que la prueba de esos afectos no es su intensidad sino su fruto en una vida transformada.",
      },
      {
        type: "p",
        text: "Su texto de partida fue 1 Pedro 1:8: «Al cual, no habiendo visto, le amáis; en el cual creyendo, aunque al presente no lo veáis, os alegráis con gozo inefable y glorificado» (1 Pedro 1:8, RV1909). Para Edwards, las señales espectaculares no prueban nada; la humildad, el amor a la santidad y la perseverancia en la obediencia sí lo hacen. Si te interesa el tema hoy, lee también [los dones del Espíritu Santo](/estudio-biblico/dones-del-espiritu-santo).",
      },
      { type: "h2", text: "Lo que enseñó Edwards" },
      {
        type: "ul",
        items: [
          "La gloria de Dios es el fin de la creación: Dios creó para comunicar su propia bondad y belleza.",
          "Soberanía de Dios en la salvación: la conversión es obra de la gracia, en la línea de la teología reformada.",
          "Un nuevo sentido del corazón: el Espíritu da al creyente la capacidad de gustar la belleza de Cristo, no solo de entender ideas.",
          "Libertad y voluntad: las personas eligen según sus deseos más fuertes, y por eso necesitan un corazón nuevo.",
          "Oración y misión: promovió reuniones de oración unida por la extensión del evangelio en el mundo.",
        ],
      },
      {
        type: "p",
        text: "Puedes situar esta teología dentro de [la tradición reformada](/protestantismo/tradicion-reformada-calvinista) y de [la Iglesia congregacional](/protestantismo/iglesia-congregacional-explicada), heredera de los puritanos de Nueva Inglaterra.",
      },
      { type: "h2", text: "Despido, misión y muerte" },
      {
        type: "p",
        text: "En 1750 la iglesia de Northampton lo destituyó por su exigencia de una profesión de fe creíble para comulgar. En 1751 se trasladó a Stockbridge, en la frontera, como pastor de un pequeño grupo de colonos y misionero entre los indígenas mohicanos. Allí escribió sus obras más técnicas. A comienzos de 1758 aceptó la presidencia del Colegio de Nueva Jersey, la actual Universidad de Princeton. Para dar ejemplo frente a una epidemia, se inoculó contra la viruela, se infectó y murió el 22 de marzo de 1758, a los 54 años.",
      },
      { type: "h2", text: "Una contradicción que no debemos ocultar: la esclavitud" },
      {
        type: "p",
        text: "El 7 de junio de 1731 Edwards compró en Newport, Rhode Island, a una niña africana de unos catorce años llamada Venus, por ochenta libras. No fue la única: el Proyecto Princeton y la Esclavitud documenta que tuvo varios esclavos hasta 1756. En un borrador de carta de los años 1740 criticó el comercio transatlántico de personas, pero defendió que un pastor pudiera poseer esclavos. Enseñó que los africanos e indígenas tenían almas iguales ante Dios y aceptó a personas negras como miembros de su iglesia, pero no sacó la conclusión obvia.",
      },
      {
        type: "p",
        text: "La generación siguiente sí la sacó. Su hijo Jonathan Edwards Jr. y su discípulo Samuel Hopkins usaron la teología de Edwards para condenar la esclavitud como pecado. Eso también es una lección: la Escritura corrige a sus mejores intérpretes.",
      },
      { type: "h2", text: "Su legado, también en español" },
      {
        type: "p",
        text: "Su Vida de David Brainerd, el diario de un joven misionero entre los indígenas, inspiró a generaciones de misioneros, entre ellos [William Carey](/protestantismo/william-carey-biografia), y su llamado a la oración unida influyó en el nacimiento del movimiento misionero moderno. En el mundo hispano, editoriales reformadas han traducido Los afectos religiosos y varios de sus sermones, y muchos pastores latinoamericanos lo leen hoy como guía para discernir los avivamientos y el auge [carismático](/protestantismo/movimiento-carismatico-protestante) de sus países.",
      },
      { type: "h2", text: "Qué podemos aprender hoy de Jonathan Edwards" },
      {
        type: "ul",
        items: [
          "Mente y corazón juntos: la fe madura piensa con rigor y ama con intensidad.",
          "Examina el fruto, no el ruido: una experiencia espiritual se prueba por la vida que produce.",
          "La fidelidad puede costar el puesto: Edwards perdió su púlpito por una convicción bíblica.",
          "Ora por avivamiento y por las naciones, como él propuso a las iglesias de su tiempo.",
          "Ningún teólogo es infalible: su ceguera ante la esclavitud te invita a revisar tus propios puntos ciegos.",
        ],
      },
      {
        type: "p",
        text: "Su vida se entiende mejor junto a la de [John Wesley](/protestantismo/john-wesley-biografia), que vivió el mismo despertar desde otra teología.",
      },
    ],
  },
  {
    pillar: "protestantismo",
    slug: "charles-spurgeon-biografia",
    title: "Charles Spurgeon: vida y legado del príncipe de los predicadores",
    description:
      "Quién fue Charles Spurgeon: su conversión, el Tabernáculo Metropolitano, la controversia del Declive, su lucha con la depresión y su legado bautista hoy.",
    keywords:
      "Charles Spurgeon biografía, quién fue Charles Spurgeon, príncipe de los predicadores, Spurgeon y la depresión, controversia del Declive Spurgeon",
    published: "2026-11-29",
    readMinutes: 6,
    person: {
      name: "Charles Haddon Spurgeon",
      alternateName: ["Carlos Spurgeon", "C. H. Spurgeon", "Charles Spurgeon"],
      birthDate: "1834-06-19",
      deathDate: "1892-01-31",
      birthPlace: "Kelvedon, Essex, Inglaterra",
      deathPlace: "Menton, Francia",
      nationality: "Británica",
      jobTitle: "Pastor y predicador bautista",
      sameAs: [
        "https://es.wikipedia.org/wiki/Charles_Spurgeon",
        "https://en.wikipedia.org/wiki/Charles_Spurgeon",
        "https://www.wikidata.org/wiki/Q278825",
        "https://www.britannica.com/biography/C-H-Spurgeon",
      ],
    },
    faq: [
      {
        q: "¿Por qué llaman a Spurgeon el príncipe de los predicadores?",
        a: "Por su enorme alcance: predicaba cada semana a miles de personas en Londres y sus sermones se imprimían, se vendían por todo el mundo y se tradujeron a muchos idiomas. Su estilo era claro, lleno de imágenes cotidianas y centrado en Cristo.",
      },
      {
        q: "¿Qué fue la controversia del Declive (Downgrade)?",
        a: "Fue la polémica que Spurgeon impulsó en 1887 desde su revista La Espada y la Cuchara, al denunciar que muchas iglesias bautistas estaban abandonando doctrinas centrales como la inspiración de la Biblia y la expiación. El 28 de octubre de 1887 se retiró de la Unión Bautista, y en enero de 1888 el consejo de la Unión aprobó una resolución que se entendió como una censura contra él.",
      },
      {
        q: "¿Spurgeon sufría depresión?",
        a: "Sí, habló abiertamente de largos periodos de abatimiento, agravados por la tragedia de 1856, la gota y otras enfermedades. En sus Discursos a mis estudiantes dedicó una lección a los desmayos del ministro para que los pastores jóvenes no se sintieran solos en esa lucha.",
      },
      {
        q: "¿Spurgeon era calvinista?",
        a: "Sí. Era bautista particular, es decir, bautista de teología reformada, y en 1855 reeditó para su congregación la Confesión Bautista de 1689. Al mismo tiempo, predicaba con urgencia a todos que se arrepintieran y creyeran.",
      },
    ],
    sources: [
      { label: "The Spurgeon Center, Midwestern Baptist Theological Seminary", url: "https://www.spurgeon.org/" },
      {
        label: "Christian History Institute — The Down-Grade Controversy",
        url: "https://christianhistoryinstitute.org/magazine/article/down-grade-controversy",
      },
      { label: "Christian History Institute — Spurgeon's Conversion", url: "https://christianhistoryinstitute.org/magazine/article/spurgeons-conversion" },
      { label: "Encyclopaedia Britannica — C. H. Spurgeon", url: "https://www.britannica.com/biography/C-H-Spurgeon" },
    ],
    blocks: [
      {
        type: "p",
        text: "Charles Haddon Spurgeon (1834–1892) fue un pastor bautista inglés, conocido como el príncipe de los predicadores. Durante casi cuarenta años predicó en Londres, primero en New Park Street y luego en el Tabernáculo Metropolitano, fundó un colegio de pastores y un orfanato, y defendió la fe evangélica en la controversia del Declive. Sus sermones, traducidos a muchas lenguas, siguen formando predicadores en todo el mundo hispano.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 19 de junio de 1834, en Kelvedon, Essex, Inglaterra.",
          "Muerte: 31 de enero de 1892, en Menton, Francia; sepultado en el cementerio de West Norwood, Londres.",
          "Conocido por: su predicación en el Tabernáculo Metropolitano y la controversia del Declive.",
          "Obras principales: El púlpito del Tabernáculo Metropolitano (sermones), El tesoro de David, Discursos a mis estudiantes, Lecturas matutinas y vespertinas.",
          "Tradición: bautista particular, de teología reformada.",
        ],
      },
      { type: "h2", text: "Infancia y conversión en una tormenta de nieve" },
      {
        type: "p",
        text: "Spurgeon pasó buena parte de su niñez en Stambourne, en la casa de su abuelo James, pastor congregacionalista, donde devoraba los libros de los puritanos y El progreso del peregrino. Aunque conocía la Biblia, vivió años de angustia por su pecado. El 6 de enero de 1850, a los quince años, una tormenta de nieve lo obligó a entrar en una pequeña capilla metodista primitiva de Colchester. El predicador no llegó, y un laico subió al púlpito y leyó Isaías 45:22: «Mirad a mí, y sed salvos, todos los términos de la tierra: porque yo soy Dios, y no hay más» (Isaías 45:22, RV1909). Spurgeon miró a Cristo y encontró paz.",
      },
      {
        type: "p",
        text: "Estudiando el Nuevo Testamento se convenció de que el bautismo corresponde a los creyentes, y el 3 de mayo de 1850 fue bautizado por inmersión en el río Lark, en Isleham. Para entender por qué dio ese paso, lee [qué es el bautismo](/protestantismo/que-es-el-bautismo) y [la Iglesia bautista explicada](/protestantismo/iglesia-bautista-explicada).",
      },
      { type: "h2", text: "De Waterbeach a Londres" },
      {
        type: "p",
        text: "A los dieciséis predicó su primer sermón, y poco después fue llamado como pastor de la pequeña iglesia rural de Waterbeach, cerca de Cambridge. En abril de 1854, con solo diecinueve años, aceptó el pastorado de la capilla de New Park Street, en Londres, una congregación histórica pero menguante. En pocos meses el local se llenó y hubo que alquilar salones más grandes, como el Exeter Hall. El 8 de enero de 1856 se casó con Susannah Thompson, y en septiembre de ese año nacieron sus gemelos, Charles y Thomas, ambos futuros pastores.",
      },
      {
        type: "p",
        text: "El 19 de octubre de 1856, durante un culto en el salón de música de los jardines de Surrey, alguien gritó que había fuego. En la estampida murieron siete personas. Spurgeon quedó devastado y nunca se recuperó del todo de aquel trauma.",
      },
      { type: "h2", text: "El Tabernáculo Metropolitano" },
      {
        type: "p",
        text: "Para alojar a la congregación se construyó el Tabernáculo Metropolitano, en Elephant and Castle, inaugurado en marzo de 1861, con capacidad para unas cinco mil personas sentadas. Allí predicó durante tres décadas. Sus sermones se taquigrafiaban, él los corregía y se publicaban cada semana; la colección llegó a decenas de volúmenes. Pero su obra no se limitó al púlpito:",
      },
      {
        type: "ul",
        items: [
          "El Colegio de Pastores, fundado en 1856, hoy Spurgeon's College, que formó a cientos de ministros.",
          "El orfanato de Stockwell, abierto en 1867 para niños y ampliado después para niñas.",
          "La revista La Espada y la Cuchara (The Sword and the Trowel), desde 1865.",
          "Colportores que vendían Biblias y literatura cristiana, casas para ancianas y escuelas.",
          "El fondo de libros que dirigía Susannah para regalar obras a pastores pobres.",
        ],
      },
      { type: "h2", text: "Lo que predicaba Spurgeon" },
      {
        type: "p",
        text: "Spurgeon se consideraba heredero de los puritanos y de los avivamientos; admiraba mucho a [George Whitefield](/protestantismo/george-whitefield-biografia). En 1855 reeditó para su iglesia la Confesión Bautista de 1689, que puedes estudiar en [la Confesión Bautista de 1689 explicada](/protestantismo/confesion-bautista-de-1689-explicada). Creía en la soberanía de Dios en la salvación, pero rechazaba que esa doctrina frenara la evangelización: invitaba a todos, cada domingo, a venir a Cristo.",
      },
      {
        type: "p",
        text: "Su predicación giraba en torno a la cruz: Cristo como sustituto del pecador, la gracia gratuita, la autoridad de la Biblia y la necesidad del nuevo nacimiento. Su estilo era sencillo y vivo, con humor e ilustraciones de la vida diaria de Londres, algo poco común en el púlpito victoriano.",
      },
      { type: "h2", text: "La controversia del Declive" },
      {
        type: "p",
        text: "En 1887 La Espada y la Cuchara publicó una serie de artículos que hablaban de un declive doctrinal en las iglesias inconformistas. Spurgeon denunció que muchos pastores negaban la inspiración de la Escritura, la expiación sustitutiva y el juicio final, y que la Unión Bautista no hacía nada. El 28 de octubre de 1887 se retiró de la Unión. En enero de 1888 el consejo de la Unión aceptó su salida y le reprochó no haber dado nombres, decisión que se interpretó como una censura. Su llamado a contender por la fe, como en Judas 1:3, le costó amistades y salud, y la ruptura nunca se reparó en vida.",
      },
      { type: "h2", text: "Dolor, depresión y otras luchas" },
      {
        type: "p",
        text: "Spurgeon sufrió gota, problemas renales y largas temporadas de abatimiento. Habló de ello sin vergüenza: en sus Discursos a mis estudiantes dedicó una lección a los desmayos del ministro, y en sus sermones confesaba haber pasado por el valle de sombra. Su esposa Susannah también vivió casi inválida durante años. Cada invierno buscaba descanso en Menton, en el sur de Francia, donde murió el 31 de enero de 1892, a los 57 años. Si atraviesas algo parecido, te puede ayudar [fe y salud mental](/vida-cristiana/fe-y-salud-mental) y el [Salmo 42](/biblia/salmos/42).",
      },
      {
        type: "p",
        text: "Spurgeon tampoco esquivó la cuestión de la esclavitud: la condenó con claridad y se negó a tener comunión con esclavistas, lo que le costó lectores, ventas y amenazas en el sur de Estados Unidos. Sus críticos, por su parte, le reprochaban un tono a veces áspero y el humor en el púlpito, y él mismo reconocía que algunas polémicas le hicieron daño.",
      },
      { type: "h2", text: "El legado de Charles Spurgeon en el mundo hispano" },
      {
        type: "p",
        text: "Pocos predicadores han sido tan traducidos al español. Sus sermones circulan en colecciones impresas y digitales, como las editadas por Allan Román, y obras como Discursos a mis estudiantes y El tesoro de David son lectura habitual en seminarios bautistas y evangélicos de América Latina y España. Muchos predicadores hispanos aprendieron a preparar sermones leyendo a Spurgeon; si es tu caso, revisa [cómo preparar un bosquejo de sermón](/estudio-biblico/como-preparar-un-bosquejo-de-sermon).",
      },
      { type: "h2", text: "Qué podemos aprender hoy de Charles Spurgeon" },
      {
        type: "ul",
        items: [
          "Mira a Cristo: el evangelio que lo salvó en una capilla vacía sigue siendo igual de sencillo.",
          "Predica con claridad: el lenguaje sencillo no es enemigo de la doctrina profunda.",
          "La fe se hace obra: colegios, orfanatos y literatura nacieron de su predicación.",
          "La verdad merece defensa, aun cuando cuesta prestigio.",
          "La depresión no es falta de fe: un gran siervo de Dios también caminó en la oscuridad y fue sostenido.",
        ],
      },
    ],
  },
];
