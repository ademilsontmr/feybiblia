import type { ProtestantArticle } from "../articleTypes";

/**
 * Biografías (grupo K): misiones modernas y siglo XX.
 * D. L. Moody, William Carey, Hudson Taylor, Dietrich Bonhoeffer, C. S. Lewis, Billy Graham.
 * Published 2026-11-29.
 */
export const biografiasModernasArticles: ProtestantArticle[] = [
  // ─────────────────────────────────────────────────────────────
  {
    pillar: "protestantismo",
    slug: "dwight-l-moody-biografia",
    title: "D. L. Moody: vida, predicación y legado del evangelista",
    description:
      "Quién fue Dwight L. Moody: el vendedor de zapatos que llegó a evangelista, sus campañas con Sankey, el Instituto Bíblico Moody y lo que enseña hoy.",
    keywords:
      "Dwight L. Moody biografía, quién fue D. L. Moody, Instituto Bíblico Moody historia, Moody y Sankey campañas, evangelista Moody frases y legado",
    published: "2026-11-29",
    readMinutes: 7,
    person: {
      name: "Dwight Lyman Moody",
      alternateName: ["D. L. Moody", "Dwight L. Moody"],
      birthDate: "1837-02-05",
      deathDate: "1899-12-22",
      birthPlace: "Northfield, Massachusetts, Estados Unidos",
      deathPlace: "Northfield, Massachusetts, Estados Unidos",
      nationality: "Estadounidense",
      jobTitle: "Evangelista y fundador de escuelas bíblicas",
      sameAs: [
        "https://es.wikipedia.org/wiki/Dwight_L._Moody",
        "https://en.wikipedia.org/wiki/Dwight_L._Moody",
        "https://www.wikidata.org/wiki/Q453218",
      ],
    },
    faq: [
      {
        q: "¿Quién fue D. L. Moody en pocas palabras?",
        a: "Fue un evangelista estadounidense del siglo XIX (1837-1899). Sin estudios teológicos formales, predicó a millones en Estados Unidos y Gran Bretaña junto al cantante Ira D. Sankey, y fundó escuelas en Northfield y la institución que hoy es el Instituto Bíblico Moody de Chicago.",
      },
      {
        q: "¿D. L. Moody era pastor ordenado?",
        a: "No. Moody fue siempre un laico. Trabajó con la YMCA, fundó una escuela dominical y luego una iglesia independiente en Chicago, pero nunca recibió ordenación formal. Esa condición de laico fue parte de su atractivo para la gente sencilla.",
      },
      {
        q: "¿Qué es el Instituto Bíblico Moody?",
        a: "Es una escuela de formación bíblica de Chicago que nació de la Sociedad de Evangelización de Chicago (1886-1887) y abrió sus aulas en 1889. Tras la muerte de Moody tomó su nombre. Ha formado a miles de pastores y misioneros y tiene una editorial y una red de radio.",
      },
      {
        q: "¿Por qué se critica a Moody?",
        a: "Sobre todo porque en sus giras por el sur de Estados Unidos aceptó reuniones separadas por raza. La periodista afroamericana Ida B. Wells lo criticó en la década de 1890 por eso y por no denunciar los linchamientos.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — Dwight L. Moody", url: "https://www.britannica.com/biography/Dwight-L-Moody" },
      {
        label: "Christian History Institute — Issue 25: Dwight L. Moody, 19th c. Evangelist (PDF)",
        url: "https://christianhistoryinstitute.org/uploaded/50cf79ab726927.41671672.pdf",
      },
      { label: "Moody Bible Institute, Crowell Library — Biografía de Emma Dryer", url: "https://library.moody.edu/archives/biographies/emma-dryer/" },
    ],
    blocks: [
      {
        type: "p",
        text: "Dwight Lyman Moody (1837-1899) fue un evangelista estadounidense que, sin ordenación ni estudios teológicos, se convirtió en el predicador más conocido del mundo de habla inglesa en el siglo XIX. Con el cantante Ira D. Sankey llenó salones en Chicago, Londres y Nueva York, y fundó escuelas que siguen formando obreros cristianos. Si alguna vez cantaste un himno evangélico sencillo, de coro pegadizo, o estudiaste en un instituto bíblico, en parte le debes algo a Moody.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 5 de febrero de 1837, Northfield, Massachusetts (Estados Unidos).",
          "Muerte: 22 de diciembre de 1899, Northfield, Massachusetts.",
          "Conocido por: campañas evangelísticas masivas con Ira D. Sankey; la escuela dominical de Chicago; las escuelas de Northfield y Mount Hermon; el Instituto Bíblico Moody.",
          "Obras principales: más que libros, instituciones; sus sermones se publicaron en numerosas recopilaciones, y la editorial que fundó en 1894 hoy se llama Moody Publishers.",
          "Tradición: evangélico interdenominacional de raíz congregacionalista; laico, nunca ordenado.",
        ],
      },
      { type: "h2", text: "Infancia pobre y conversión en una zapatería" },
      {
        type: "p",
        text: "Moody creció en una granja de Nueva Inglaterra. Su padre, Edwin, murió en 1841, cuando Dwight tenía unos cuatro años, y dejó a la madre con nueve hijos y deudas. El niño apenas terminó la escuela elemental; toda su vida escribió con faltas de ortografía y sus críticos se burlaban de su gramática. A los 17 años se fue a Boston a trabajar en la zapatería de un tío, que le puso como condición asistir a la iglesia congregacional de Mount Vernon.",
      },
      {
        type: "p",
        text: "Allí su maestro de escuela dominical, Edward Kimball, fue a buscarlo a la tienda en abril de 1855 y le habló de Cristo entre cajas de zapatos. Moody entregó su vida a Jesús ese día. Su conocimiento bíblico era tan escaso que la iglesia demoró casi un año en aceptarlo como miembro. La historia es un recordatorio útil: el gran evangelista del siglo fue fruto de un maestro de escuela dominical que se tomó la molestia de visitar a un muchacho. Si enseñas a niños o jóvenes, mira [lecciones de escuela dominical para niños](/estudio-biblico/lecciones-de-escuela-dominical-para-ninos).",
      },
      { type: "h2", text: "Chicago: de vendedor a evangelista (1856-1871)" },
      {
        type: "p",
        text: "En 1856 se mudó a Chicago para vender zapatos y le fue bien, pero su energía se fue a la iglesia. Alquilaba bancos para llenarlos de jóvenes y, en 1858, comenzó una escuela dominical para los niños más pobres de la ciudad, que creció hasta reunir a cientos. En 1860 dejó el comercio para dedicarse por completo al ministerio, sin sueldo fijo. Trabajó con la Asociación Cristiana de Jóvenes (YMCA) y, durante la Guerra Civil, con la Comisión Cristiana de Estados Unidos, visitando soldados en el frente.",
      },
      {
        type: "p",
        text: "En 1862 se casó con Emma Revell, y en 1864 la escuela dominical se convirtió en una congregación independiente, la Illinois Street Church, antecesora de la actual Moody Church. Hacia 1870 conoció en una convención de la YMCA a Ira D. Sankey, un cantante metodista de voz potente, y lo convenció de unirse a su obra. En octubre de 1871 el Gran Incendio de Chicago destruyó su iglesia y su casa. Moody contó después que esa crisis coincidió con una experiencia espiritual profunda: dejó de confiar en su propio empuje y buscó la llenura del Espíritu para servir.",
      },
      { type: "h2", text: "Las campañas en Gran Bretaña y Estados Unidos" },
      {
        type: "p",
        text: "Entre 1873 y 1875, Moody y Sankey recorrieron Escocia, Inglaterra e Irlanda. Lo que comenzó con reuniones pequeñas terminó con multitudes en Edimburgo, Glasgow y Londres. Su estilo era nuevo: sermones cortos, en lenguaje de la calle, llenos de historias; himnos sencillos cantados por Sankey; y salas de consulta donde voluntarios oraban con quienes querían recibir a Cristo. Regresó a Estados Unidos convertido en una figura nacional y repitió el modelo en Brooklyn, Filadelfia, Nueva York, Chicago y Boston.",
      },
      {
        type: "p",
        text: "Moody organizaba con mentalidad de empresario: comités de iglesias de varias denominaciones, publicidad, finanzas transparentes y visitas casa por casa. Ese esquema de campaña unida de iglesias, con predicación sencilla y un llamado a decidirse, es el antecedente directo de las cruzadas de [Billy Graham](/protestantismo/billy-graham-biografia) en el siglo XX.",
      },
      { type: "h2", text: "Escuelas, estudiantes y el Instituto Bíblico" },
      {
        type: "p",
        text: "Moody sabía lo que le había faltado en su juventud, y dedicó sus últimos veinte años a la educación. En su pueblo natal fundó una escuela para muchachas en 1879 y la escuela de Mount Hermon para varones en 1881, pensadas para jóvenes sin recursos. Desde 1880 organizó en Northfield conferencias bíblicas de verano. En la de 1886, en Mount Hermon, un centenar de universitarios se comprometieron a ir como misioneros: de allí nació el Movimiento de Estudiantes Voluntarios, que en las décadas siguientes envió miles de misioneros a Asia, África y América Latina.",
      },
      {
        type: "p",
        text: "En Chicago, la maestra Emma Dryer llevaba años formando mujeres para el trabajo bíblico en los barrios, y Moody apoyó su visión. De ese esfuerzo surgió la Sociedad de Evangelización de Chicago (1886-1887), cuyo instituto abrió sus aulas en 1889 para formar «obreros» laicos: personas que supieran la Biblia y supieran hablar con la gente. Tras la muerte de Moody tomó su nombre: Instituto Bíblico Moody. En 1894 creó además una asociación de colportaje para vender libros cristianos baratos, origen de la editorial Moody Publishers.",
      },
      { type: "h2", text: "Lo que Moody predicaba" },
      {
        type: "p",
        text: "Moody no fue un teólogo sistemático, pero sus énfasis son claros y han marcado al evangelicalismo popular:",
      },
      {
        type: "ul",
        items: [
          "La Biblia como Palabra de Dios, leída por el creyente común y explicada con sencillez.",
          "El amor de Dios hacia el pecador como centro del mensaje, más que el temor al infierno; Juan 3:16 era uno de sus textos favoritos (ver [Juan 3:16: significado](/biblia/juan-3-16-significado)).",
          "La necesidad de nacer de nuevo y decidirse por Cristo ahora, no mañana.",
          "Una esperanza premilenarista: Cristo volverá antes del milenio, y la tarea de la iglesia es rescatar a cuantos pueda antes de ese día (ver [la segunda venida y el milenio](/estudio-biblico/segunda-venida-y-el-milenio)).",
          "La obra del Espíritu Santo para dar poder en el servicio, un tema que lo acercó a los movimientos de santidad de su tiempo.",
        ],
      },
      {
        type: "p",
        text: "Su mensaje resume bien la convicción de Pablo: «Porque no me avergüenzo del evangelio: porque es potencia de Dios para salud a todo aquel que cree» (Romanos 1:16, RV1909). Moody no ataba ese evangelio a una denominación: trabajaba con bautistas, presbiterianos, metodistas y congregacionalistas por igual, y eso hizo de él un pionero del evangelicalismo interdenominacional.",
      },
      { type: "h2", text: "Límites y críticas honestas" },
      {
        type: "p",
        text: "Moody tuvo sombras. En sus giras por el sur de Estados Unidos aceptó predicar en reuniones separadas por raza para no perder el apoyo de los blancos sureños. La periodista Ida B. Wells lo criticó públicamente en la década de 1890 por esa concesión y por no alzar la voz contra los linchamientos. Para los creyentes afroamericanos, que habían construido sus propias iglesias (ver [iglesias protestantes afroamericanas](/protestantismo/iglesias-protestantes-afroamericanas)), aquello no fue un detalle menor.",
      },
      {
        type: "p",
        text: "También se ha señalado que su método de campaña, con el llamado a una decisión inmediata, podía favorecer conversiones superficiales si no había seguimiento en una iglesia local. Algunos teólogos reformados de su época le reprocharon un mensaje demasiado simple. Sus defensores responden que Moody insistía en las salas de consulta y en el discipulado, y que sus escuelas nacieron precisamente para dar profundidad a los convertidos.",
      },
      { type: "h2", text: "El legado de D. L. Moody en el mundo hispano" },
      {
        type: "p",
        text: "La huella de Moody en América Latina es indirecta, pero real. Los himnos que popularizó con Sankey, de estrofa breve y coro repetido, se tradujeron al español y marcaron el estilo de los himnarios evangélicos del siglo XX (ver [himnos protestantes clásicos en español](/protestantismo/himnos-protestantes-clasicos-en-espanol)). El Movimiento de Estudiantes Voluntarios nacido en Northfield envió misioneros a México, Centroamérica y Sudamérica. Y el modelo de instituto bíblico para laicos, que Moody impulsó en Chicago, se multiplicó en toda la región: muchos pastores latinoamericanos se formaron en institutos bíblicos de denominaciones y misiones de fe que copiaron ese formato práctico.",
      },
      {
        type: "p",
        text: "También el «libro sin palabras», el pequeño libro de colores para explicar el evangelio a los niños, lleva su sello: Moody le añadió la página dorada en 1875, y hoy se sigue usando en escuelas dominicales y clubes bíblicos de habla hispana.",
      },
      { type: "h2", text: "Qué podemos aprender hoy de D. L. Moody" },
      {
        type: "ul",
        items: [
          "Dios usa a personas sin títulos. La falta de estudios no impidió a Moody servir, aunque luego dedicó su vida a que otros sí tuvieran formación.",
          "Un maestro fiel cambia la historia. Edward Kimball no fue famoso, pero visitó a un alumno.",
          "La unidad evangélica es posible alrededor del evangelio, sin borrar las diferencias.",
          "El celo evangelístico necesita discernimiento moral: el caso de las reuniones segregadas recuerda que el evangelio también juzga las costumbres injustas de nuestra cultura.",
        ],
      },
      {
        type: "p",
        text: "Para seguir la historia de los grandes predicadores, lee la vida de su contemporáneo [Charles Spurgeon](/protestantismo/charles-spurgeon-biografia), que lo recibió en Londres, y repasa [qué es el evangelio](/protestantismo/que-es-el-evangelio) que Moody predicó toda su vida.",
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    pillar: "protestantismo",
    slug: "william-carey-biografia",
    title: "William Carey: vida y legado del padre de las misiones",
    description:
      "Quién fue William Carey: el zapatero bautista que fundó la Sociedad Misionera, tradujo la Biblia en la India y dio inicio a las misiones modernas.",
    keywords:
      "William Carey biografía, quién fue William Carey, padre de las misiones modernas, William Carey misionero en la India, Sociedad Misionera Bautista 1792",
    published: "2026-11-29",
    readMinutes: 7,
    person: {
      name: "William Carey",
      birthDate: "1761-08-17",
      deathDate: "1834-06-09",
      birthPlace: "Paulerspury, Northamptonshire, Inglaterra",
      deathPlace: "Serampore (Serampur), Bengala, India",
      nationality: "Británico (inglés)",
      jobTitle: "Misionero bautista, traductor de la Biblia y educador",
      sameAs: [
        "https://es.wikipedia.org/wiki/William_Carey",
        "https://en.wikipedia.org/wiki/William_Carey_(missionary)",
        "https://www.wikidata.org/wiki/Q312948",
      ],
    },
    faq: [
      {
        q: "¿Por qué a William Carey lo llaman padre de las misiones modernas?",
        a: "Porque en 1792 publicó un argumento bíblico y práctico para evangelizar a todas las naciones, ayudó a fundar la primera sociedad misionera bautista y él mismo partió a la India en 1793. Su ejemplo impulsó la creación de sociedades misioneras en Gran Bretaña, Estados Unidos y Europa.",
      },
      {
        q: "¿En cuántos idiomas tradujo Carey la Biblia?",
        a: "Carey y sus colegas de Serampore tradujeron la Biblia completa al bengalí, el oriya, el maratí, el hindi, el asamés y el sánscrito, y porciones a muchas otras lenguas. En vida de Carey, la imprenta de la misión publicó la Biblia, completa o en partes, en unas 44 lenguas y dialectos.",
      },
      {
        q: "¿Carey dijo «Espera grandes cosas de Dios; emprende grandes cosas para Dios»?",
        a: "Es el resumen que la tradición conserva de su sermón de 1792 sobre Isaías 54:2-3. La redacción exacta que se repite hoy proviene de testimonios posteriores, así que conviene presentarla como el lema asociado a ese sermón.",
      },
      {
        q: "¿Tiene Carey relación con América Latina?",
        a: "Indirecta. La Sociedad Misionera Bautista que él ayudó a fundar, hoy BMS World Mission, envió misioneros a Brasil a partir de 1953 y ha trabajado en otros países latinoamericanos. Además, el modelo de sociedad misionera que inauguró inspiró a las misiones que llegaron a la región en el siglo XIX.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — William Carey", url: "https://www.britannica.com/biography/William-Carey" },
      { label: "BMS World Mission — Latin America and the Caribbean (historia en Brasil)", url: "https://bmsworldmission.org/latin-america-and-the-caribbean" },
      { label: "Christian History Institute — Past issues (Issue 36: William Carey and the Great Missions Century)", url: "https://christianhistoryinstitute.org/magazine/article/ch-144-past-issues" },
    ],
    blocks: [
      {
        type: "p",
        text: "William Carey (1761-1834) fue un zapatero y pastor bautista inglés que, a fines del siglo XVIII, convenció a sus hermanos de que la Gran Comisión seguía vigente, ayudó a fundar la Sociedad Misionera Bautista y pasó 41 años en la India sin volver a su patria. Tradujo la Biblia a varias lenguas del subcontinente, fundó una universidad y luchó contra prácticas como la quema de viudas. Por eso se le llama, con razón, el padre de las misiones protestantes modernas.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 17 de agosto de 1761, Paulerspury, Northamptonshire (Inglaterra).",
          "Muerte: 9 de junio de 1834, Serampore (Serampur), Bengala (India).",
          "Conocido por: iniciar el movimiento misionero moderno, traducir la Biblia al bengalí y otras lenguas, fundar el Serampore College.",
          "Obras principales: An Enquiry into the Obligations of Christians to Use Means for the Conversion of the Heathens (1792); traducciones bíblicas; gramáticas y diccionarios de lenguas indias.",
          "Tradición: bautista particular (calvinista evangélico).",
        ],
      },
      { type: "h2", text: "Un zapatero con un mapa en la pared" },
      {
        type: "p",
        text: "Carey nació en una familia de tejedores pobres. A los 14 años entró como aprendiz de zapatero. Tenía una facilidad asombrosa para los idiomas: aprendió por su cuenta latín, griego, hebreo, neerlandés y francés mientras arreglaba zapatos. Educado en la Iglesia de Inglaterra, se unió a los disidentes y fue bautizado por inmersión el 5 de octubre de 1783 por John Ryland. Se casó en 1781 con Dorothy Plackett, una joven del pueblo que no sabía leer.",
      },
      {
        type: "p",
        text: "En 1785 se hizo maestro de escuela en Moulton y pastor de la pequeña iglesia bautista local; fue ordenado en 1786 y en 1789 pasó a pastorear en Leicester. Leía relatos de viajes, como los del capitán Cook, y armó en su taller un mapa del mundo con datos sobre población y religión de cada región. Mientras otros veían un mapa, él veía a millones de personas que nunca habían oído de Cristo. Le dolía la pregunta de Pablo: «¿y cómo oirán sin haber quien les predique?» (Romanos 10:14, RV1909).",
      },
      { type: "h2", text: "1792: el folleto, el sermón y la sociedad misionera" },
      {
        type: "p",
        text: "Muchos bautistas de su época estaban influidos por un hipercalvinismo que desaconsejaba invitar a los incrédulos a creer, y algunos pensaban que la Gran Comisión había sido solo para los apóstoles. Carey respondió en 1792 con su Enquiry, un folleto que examinaba Mateo 28 (ver [la Gran Comisión](/estudio-biblico/la-gran-comision)), respondía objeciones prácticas y repasaba país por país el estado religioso del mundo. Su argumento era sencillo: si la promesa «yo estoy con vosotros todos los días» (Mateo 28:20, RV1909) sigue vigente, también sigue vigente el mandato «id».",
      },
      {
        type: "p",
        text: "Ese mismo año predicó ante la asociación bautista de Nottingham sobre Isaías 54:2: «Ensancha el sitio de tu cabaña, y las cortinas de tus tiendas sean extendidas; no seas escasa; alarga tus cuerdas, y fortifica tus estacas» (Isaías 54:2, RV1909). La tradición resume su mensaje en dos frases: esperar grandes cosas de Dios y emprender grandes cosas para Dios. En octubre de 1792, en Kettering, un grupo de pastores fundó la Sociedad Bautista Particular para la Propagación del Evangelio entre los Paganos, la futura Sociedad Misionera Bautista (BMS). Andrew Fuller asumió la tarea de sostenerla desde Inglaterra; Carey se ofreció para ir.",
      },
      { type: "h2", text: "India: años de pérdida y perseverancia" },
      {
        type: "p",
        text: "Carey zarpó en 1793 con su familia y el médico John Thomas, y llegó a Calcuta en noviembre. La Compañía Británica de las Indias Orientales no quería misioneros, así que trabajó varios años como administrador de una fábrica de índigo en el norte de Bengala, mientras aprendía bengalí y traducía. Fueron años duros: murió su hijo Peter, y Dorothy, que no había querido viajar, cayó en una grave enfermedad mental de la que nunca se recuperó; falleció en 1807. Cualquier biografía honesta debe reconocer el alto costo que la vocación de Carey impuso a su familia.",
      },
      {
        type: "p",
        text: "En enero de 1800 se trasladó a Serampore, una colonia danesa donde los misioneros podían trabajar libremente, y formó con Joshua Marshman y William Ward el llamado «trío de Serampore». A fines de ese año bautizaron al primer convertido bengalí, Krishna Pal. En 1801 apareció el Nuevo Testamento en bengalí, y ese mismo año Carey fue nombrado profesor de bengalí en el Fort William College de Calcuta, donde enseñó durante décadas. En 1812 un incendio destruyó la imprenta y muchos manuscritos; el equipo volvió a empezar y en pocos meses reanudó la impresión.",
      },
      {
        type: "h3",
        text: "Traducción, educación y reforma social",
      },
      {
        type: "ul",
        items: [
          "Biblias completas en bengalí, oriya, maratí, hindi, asamés y sánscrito, y porciones en muchas otras lenguas: en vida de Carey la misión imprimió Escrituras en unas 44 lenguas y dialectos.",
          "Gramáticas y diccionarios que ayudaron a fijar la prosa bengalí moderna.",
          "Escuelas para niños y niñas, y en 1818 el Serampore College, que en 1827 recibió del rey de Dinamarca el derecho a otorgar títulos.",
          "Campañas contra el infanticidio y la quema de viudas (sati), prohibida en Bengala en 1829.",
          "Interés científico por la botánica: en 1820 fundó la Sociedad Agrícola y Hortícola de la India.",
        ],
      },
      { type: "h2", text: "Teología: calvinista y misionero a la vez" },
      {
        type: "p",
        text: "Carey demuestra que la doctrina reformada de la soberanía de Dios no está reñida con la evangelización. Creía que Dios elige y salva, y precisamente por eso confiaba en que su Palabra daría fruto en la India. Esa combinación de calvinismo evangélico y urgencia misionera es la misma de [George Whitefield](/protestantismo/george-whitefield-biografia) y [Charles Spurgeon](/protestantismo/charles-spurgeon-biografia); puedes profundizar en el debate en [calvinismo vs. arminianismo](/protestantismo/calvinismo-vs-arminianismo). Sus otras convicciones son típicamente bautistas: el bautismo de creyentes, la iglesia local de miembros convertidos y la libertad de conciencia (ver [la Iglesia bautista explicada](/protestantismo/iglesia-bautista-explicada)).",
      },
      {
        type: "p",
        text: "Carey insistía también en que el misionero debía aprender la lengua y la cultura, formar obreros nativos y poner la Biblia en el idioma del pueblo. Es la misma intuición de [William Tyndale](/protestantismo/william-tyndale-biografia) en Inglaterra y de Casiodoro de Reina en el mundo hispano: la Escritura debe hablar la lengua del corazón.",
      },
      { type: "h2", text: "Conflictos y sombras" },
      {
        type: "p",
        text: "Tras la muerte de Andrew Fuller en 1815, la nueva dirección de la sociedad en Inglaterra quiso controlar la misión de Serampore desde Londres. Los misioneros de campo defendían su autonomía y sus bienes, y la disputa terminó con la separación de Serampore de la sociedad en la década de 1820. Fue una ruptura dolorosa que dejó una lección vigente: las misiones necesitan acuerdos claros entre quienes envían y quienes van.",
      },
      {
        type: "p",
        text: "También se discute su trato a la familia y el método de algunas traducciones hechas con mucha rapidez, que después debieron revisarse. Nada de esto borra su obra, pero ayuda a verlo como un siervo real, no como un héroe sin defectos.",
      },
      { type: "h2", text: "El legado de Carey y América Latina" },
      {
        type: "p",
        text: "El folleto de Carey desató una cadena de fundaciones: la Sociedad Misionera de Londres (1795), sociedades en Escocia y Holanda, la Sociedad Bíblica Británica y Extranjera (1804) y, en Estados Unidos, la primera junta misionera bautista nacional (1814), creada en parte gracias a su insistencia. Ese movimiento misionero y bíblico es el que llevó Biblias y predicadores a América Latina en el siglo XIX, a través de agentes como Diego Thomson y miles de colportores (ver [Diego Thomson y las sociedades bíblicas](/protestantismo/diego-thomson-y-las-sociedades-biblicas) y [colportores bíblicos en América Latina](/protestantismo/colportores-biblicos-en-america-latina)).",
      },
      {
        type: "p",
        text: "La propia sociedad de Carey, hoy BMS World Mission, envió en 1953 a sus primeros misioneros a Brasil, donde trabajaron con las convenciones bautistas brasileñas hasta que la obra pasó por completo a la iglesia nacional. Y la gran novedad de las últimas décadas habría alegrado a Carey: América Latina ya no es solo campo misionero, sino fuerza misionera que envía obreros a otros continentes.",
      },
      { type: "h2", text: "Qué podemos aprender hoy de William Carey" },
      {
        type: "ul",
        items: [
          "La obediencia a la Gran Comisión no depende de títulos: Carey empezó como zapatero autodidacta.",
          "Orar, estudiar el mundo y dar son parte de la misión, no solo ir.",
          "La perseverancia se mide en décadas: el primer convertido llegó siete años después de su llegada.",
          "La misión integral incluye traducir, enseñar y defender a los vulnerables.",
          "El costo para la familia es real y debe pesarse con honestidad y cuidado pastoral.",
        ],
      },
      {
        type: "p",
        text: "La vida de Carey abre la historia de las misiones modernas; la continúa [Hudson Taylor](/protestantismo/hudson-taylor-biografia), que medio siglo después llevó el evangelio al interior de China.",
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    pillar: "protestantismo",
    slug: "hudson-taylor-biografia",
    title: "Hudson Taylor: vida del misionero que llevó el evangelio a China",
    description:
      "Quién fue Hudson Taylor: su llamado a China, la Misión al Interior de China, su vida de fe y oración, sus errores y su legado en las misiones de hoy.",
    keywords:
      "Hudson Taylor biografía, quién fue Hudson Taylor, misionero Hudson Taylor en China, Misión al Interior de China, Hudson Taylor misiones de fe",
    published: "2026-11-29",
    readMinutes: 7,
    person: {
      name: "James Hudson Taylor",
      alternateName: ["Hudson Taylor", "J. Hudson Taylor", "戴德生 (Dai Desheng)"],
      birthDate: "1832-05-21",
      deathDate: "1905-06-03",
      birthPlace: "Barnsley, Yorkshire, Inglaterra",
      deathPlace: "Changsha, Hunan, China",
      nationality: "Británico (inglés)",
      jobTitle: "Misionero en China y fundador de la Misión al Interior de China",
      sameAs: [
        "https://es.wikipedia.org/wiki/Hudson_Taylor_(misionero)",
        "https://en.wikipedia.org/wiki/Hudson_Taylor",
        "https://www.wikidata.org/wiki/Q470718",
      ],
    },
    faq: [
      {
        q: "¿Qué fue la Misión al Interior de China?",
        a: "Fue la sociedad misionera que Hudson Taylor fundó en 1865 para llevar el evangelio a las provincias interiores de China, donde casi no había misioneros. Era interdenominacional, no pedía dinero públicamente y pedía a sus misioneros vivir y vestir como los chinos. Desde 1964 se llama OMF, hoy OMF International.",
      },
      {
        q: "¿Por qué Hudson Taylor se vestía como chino?",
        a: "Porque quería que el mensaje no pareciera una costumbre extranjera. Adoptó la ropa china, se afeitó la frente y llevó coleta, como los hombres chinos de su tiempo. Muchos misioneros y comerciantes europeos lo criticaron, pero la práctica se volvió un ejemplo temprano de adaptación cultural.",
      },
      {
        q: "¿Qué son las misiones de fe?",
        a: "Son misiones que, siguiendo el modelo de Taylor, no garantizan sueldo a sus obreros ni piden fondos de forma directa: presentan la necesidad, oran y confían en que Dios moverá a los creyentes a dar. Muchas agencias interdenominacionales del siglo XX adoptaron este principio.",
      },
      {
        q: "¿Cuántos misioneros tenía la misión cuando murió Taylor?",
        a: "Las cifras varían según la fuente y el año. La misión pasó de un pequeño grupo en 1866 a cerca de un centenar de misioneros en 1881, y superaba los 800 hacia 1910, poco después de su muerte.",
      },
    ],
    sources: [
      {
        label: "Christian History Institute — Issue 52: Hudson Taylor & Missions to China (PDF)",
        url: "https://christianhistoryinstitute.org/st/magazine_pdfs/chm52.pdf",
      },
      { label: "OMF International (UK) — About us", url: "https://omf.org/uk/about-us/" },
      { label: "SOAS Library — China Inland Mission archive", url: "https://library.soas.ac.uk/Collection/CIM" },
    ],
    blocks: [
      {
        type: "p",
        text: "James Hudson Taylor (1832-1905) fue un misionero inglés que pasó medio siglo llevando el evangelio a China y fundó en 1865 la Misión al Interior de China, hoy OMF International. Se vistió como chino, envió a cientos de misioneros a provincias donde nadie había predicado a Cristo y vivió confiando en que Dios proveería sin pedir dinero. Su vida marcó para siempre la forma en que los evangélicos piensan las misiones transculturales.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 21 de mayo de 1832, Barnsley, Yorkshire (Inglaterra).",
          "Muerte: 3 de junio de 1905, Changsha, provincia de Hunan (China).",
          "Conocido por: fundar la Misión al Interior de China (1865); la adaptación cultural; el principio de las misiones de fe.",
          "Obras principales: China's Spiritual Need and Claims (1865); cartas y escritos devocionales reunidos después por su familia.",
          "Tradición: evangélico interdenominacional, de crianza metodista y luego cercano a los Hermanos (Plymouth Brethren).",
        ],
      },
      { type: "h2", text: "Infancia, conversión y llamado" },
      {
        type: "p",
        text: "Su padre, James, era farmacéutico y predicador laico metodista, y oraba para que su hijo fuera misionero en China. Hudson pasó una adolescencia de dudas hasta que, en junio de 1849, a los 17 años, leyendo un folleto evangelístico en la biblioteca de su padre, comprendió que la obra de Cristo en la cruz estaba consumada y la recibió por fe. Poco después sintió con claridad el llamado a China.",
      },
      {
        type: "p",
        text: "Se preparó con disciplina: estudió medicina en Hull y luego en el London Hospital, aprendió rudimentos de chino y se entrenó en vivir con poco y en confiar en Dios para lo pequeño, convencido de que si no podía confiar en Dios en Inglaterra no podría hacerlo en China. El 19 de septiembre de 1853 zarpó como agente de la Sociedad de Evangelización de China, sin terminar sus estudios.",
      },
      { type: "h2", text: "Primeros años en China (1854-1860)" },
      {
        type: "p",
        text: "Llegó a Shanghái el 1 de marzo de 1854, en medio de la guerra civil de los Taiping. La sociedad que lo enviaba era desorganizada y a menudo no le pagaba. Hizo viajes de predicación por el interior y tomó una decisión que escandalizó a la comunidad extranjera: adoptar la ropa china, afeitarse la frente y llevar coleta. Quería que los chinos escucharan a Cristo sin la barrera de una apariencia extranjera; los europeos de Shanghái se burlaban de él.",
      },
      {
        type: "p",
        text: "En 1857 dejó la sociedad para trabajar de forma independiente en Ningbo. Allí se casó el 20 de enero de 1858 con Maria Dyer, hija de misioneros, que sería su compañera de ministerio y una consejera decisiva. En 1860, con la salud quebrantada, volvió a Inglaterra con Maria y su hija.",
      },
      { type: "h2", text: "La Misión al Interior de China" },
      {
        type: "p",
        text: "En Inglaterra terminó su formación médica, revisó un Nuevo Testamento en el dialecto de Ningbo y no podía dejar de pensar en los millones de chinos de las provincias interiores. El 25 de junio de 1865, en la playa de Brighton, después de una lucha interior, se rindió a Dios y le pidió 24 obreros. Ese mismo año fundó la Misión al Interior de China (China Inland Mission) y publicó China's Spiritual Need and Claims, un llamado que movilizó a muchos jóvenes.",
      },
      {
        type: "h3",
        text: "Los principios de la misión",
      },
      {
        type: "ul",
        items: [
          "Interdenominacional: aceptaba misioneros de distintas iglesias evangélicas que firmaran una base doctrinal sencilla.",
          "Sin sueldo garantizado ni colectas: se presentaba la necesidad y se oraba.",
          "Dirección en el campo, no desde Londres: las decisiones las tomaba quien conocía China.",
          "Adaptación cultural: vestimenta china y vida sencilla entre la gente.",
          "Apertura a obreros sin título universitario y, de forma notable para la época, a mujeres solteras como misioneras en el interior.",
        ],
      },
      {
        type: "p",
        text: "El 26 de mayo de 1866 partió en el velero Lammermuir con su familia y un grupo de misioneros. El viaje y los primeros meses estuvieron llenos de tensiones: algunos se resistían a la ropa china y a la autoridad de Taylor. En agosto de 1868, en Yangzhou, una turba atacó e incendió la casa de la misión. La intervención posterior del cónsul británico, respaldada por buques de la marina, provocó que la prensa y el Parlamento lo acusaran de casi provocar una guerra.",
      },
      { type: "h2", text: "Pérdidas, crecimiento y la crisis de 1900" },
      {
        type: "p",
        text: "El precio personal fue altísimo. Varios de sus hijos murieron pequeños, y Maria murió el 23 de julio de 1870 en Zhenjiang, a los 33 años. En 1871 se casó con Jennie Faulding, misionera de la primera hora. En medio del agotamiento vivió una renovación espiritual que sus biógrafos llaman su «secreto»: dejó de luchar por tener más fe y aprendió a descansar en la fidelidad de Cristo, como el pámpano que permanece en la vid (Juan 15).",
      },
      {
        type: "p",
        text: "La misión creció: unos cien misioneros en 1881 y la llegada en 1885 de los «Siete de Cambridge», jóvenes de familias acomodadas que causaron sensación en Gran Bretaña. En 1900, durante la rebelión de los bóxers, la misión sufrió más que ninguna otra: murieron 58 misioneros y 21 niños, además de muchísimos cristianos chinos. Taylor, ya enfermo en Suiza, se negó a pedir indemnizaciones al gobierno chino. Dejó la dirección en 1902 y murió en Changsha el 3 de junio de 1905, en su último viaje a China.",
      },
      { type: "h2", text: "Fe, oración y la teología de un misionero" },
      {
        type: "p",
        text: "Taylor no escribió teología sistemática, pero su vida muestra convicciones evangélicas firmes: la perdición de quienes no conocen a Cristo, la urgencia de predicarles, la fidelidad de Dios para proveer y la necesidad de una vida santa unida a Cristo. Se le atribuye la idea de que la obra de Dios hecha a la manera de Dios no carecerá de la provisión de Dios; más que una frase exacta, resume su práctica. La base bíblica la encontraba en promesas como «Mi Dios, pues, suplirá todo lo que os falta conforme a sus riquezas en gloria en Cristo Jesús» (Filipenses 4:19, RV1909). Puedes leer más sobre ese versículo en [Filipenses 4:19: significado](/biblia/filipenses-4-19-significado).",
      },
      {
        type: "p",
        text: "Su modelo interdenominacional mostraba que bautistas, presbiterianos, metodistas y anglicanos evangélicos podían trabajar juntos en el campo sin renunciar a sus convicciones, algo que conecta con la historia del [pietismo y el protestantismo evangélico](/protestantismo/pietismo-y-protestantismo-evangelico).",
      },
      { type: "h2", text: "Críticas y límites" },
      {
        type: "p",
        text: "Taylor fue criticado en su tiempo por su estilo de dirección muy personal, por enviar a jóvenes poco preparados y por exponer a mujeres solteras a peligros. Hoy los historiadores también señalan que, aunque rechazó usar la fuerza, las misiones del siglo XIX se movieron dentro de tratados desiguales impuestos a China por las potencias occidentales, incluido el comercio del opio que Taylor condenó con firmeza. Reconocer ese contexto no invalida su entrega, pero ayuda a entender por qué muchos chinos asociaban el cristianismo con los extranjeros.",
      },
      { type: "h2", text: "Legado en el mundo evangélico y en América Latina" },
      {
        type: "p",
        text: "Tras la llegada del comunismo, la misión salió de China continental a comienzos de la década de 1950, trasladó su sede a Singapur y en 1964 cambió su nombre a Overseas Missionary Fellowship (OMF), hoy OMF International, que trabaja en el Asia oriental. Más importante aún, la iglesia china que Taylor y tantos otros sembraron sobrevivió a la persecución y creció de forma extraordinaria en el siglo XX.",
      },
      {
        type: "p",
        text: "Su modelo de misión de fe inspiró a muchas agencias interdenominacionales que trabajaron en América Latina en el siglo XX, y sus biografías, como la que escribieron su hijo Howard y su nuera Geraldine (publicada en español como El secreto espiritual de Hudson Taylor), circulan desde hace décadas en iglesias de habla hispana. Hoy, cuando América Latina envía misioneros a Asia y al mundo musulmán, la vida de Taylor es lectura obligada en muchos centros de formación misionera latinoamericanos. Para el panorama bíblico de esa tarea, lee [la Gran Comisión](/estudio-biblico/la-gran-comision).",
      },
      { type: "h2", text: "Qué podemos aprender hoy de Hudson Taylor" },
      {
        type: "ul",
        items: [
          "La adaptación cultural es amor práctico: aprender la lengua y las costumbres de otros honra a las personas.",
          "La oración y la confianza en Dios no reemplazan la planificación, pero la sostienen.",
          "El dolor no anula el llamado: Taylor perdió esposa e hijos y siguió sirviendo.",
          "La misión necesita obreros de todas las iglesias evangélicas trabajando juntos.",
        ],
      },
      {
        type: "p",
        text: "Si quieres comparar su historia con la de quien abrió el camino, lee la biografía de [William Carey](/protestantismo/william-carey-biografia). Y si estás pasando por una temporada difícil en tu propio servicio, te puede ayudar [crecer en la fe en tiempos difíciles](/vida-cristiana/crecer-en-la-fe-en-tiempos-dificiles).",
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    pillar: "protestantismo",
    slug: "dietrich-bonhoeffer-biografia",
    title: "Dietrich Bonhoeffer: vida, teología y resistencia a Hitler",
    description:
      "Quién fue Dietrich Bonhoeffer: pastor luterano, teólogo del discipulado, opositor del nazismo y mártir en 1945. Su vida, sus libros y su legado.",
    keywords:
      "Dietrich Bonhoeffer biografía, quién fue Dietrich Bonhoeffer, Bonhoeffer el precio de la gracia, Bonhoeffer y Hitler, Bonhoeffer Iglesia Confesante",
    published: "2026-11-29",
    readMinutes: 7,
    person: {
      name: "Dietrich Bonhoeffer",
      birthDate: "1906-02-04",
      deathDate: "1945-04-09",
      birthPlace: "Breslau, Alemania (hoy Wrocław, Polonia)",
      deathPlace: "Campo de concentración de Flossenbürg, Alemania",
      nationality: "Alemán",
      jobTitle: "Pastor luterano y teólogo",
      sameAs: [
        "https://es.wikipedia.org/wiki/Dietrich_Bonhoeffer",
        "https://en.wikipedia.org/wiki/Dietrich_Bonhoeffer",
        "https://www.wikidata.org/wiki/Q76326",
      ],
    },
    faq: [
      {
        q: "¿Por qué ejecutaron a Dietrich Bonhoeffer?",
        a: "Fue arrestado en abril de 1943 por la Gestapo, en relación con una operación para sacar judíos de Alemania y con su vínculo con la resistencia dentro de la inteligencia militar. Cuando en 1945 se descubrieron documentos que vinculaban a ese grupo con los planes contra Hitler, fue condenado por un tribunal sumario de las SS y ahorcado en Flossenbürg el 9 de abril de 1945.",
      },
      {
        q: "¿Qué es la «gracia barata» según Bonhoeffer?",
        a: "Es su nombre para un cristianismo que recibe el perdón sin arrepentimiento ni obediencia. Frente a ella, Bonhoeffer habla de una gracia costosa: gratuita, porque Cristo la pagó, pero que llama a seguirlo con toda la vida.",
      },
      {
        q: "¿Bonhoeffer era evangélico?",
        a: "Era luterano y de formación teológica liberal en Berlín, aunque muy influido por Karl Barth. No encaja del todo en la etiqueta del evangelicalismo actual, pero su amor por la Biblia, la oración, la comunidad cristiana y el discipulado lo han hecho muy querido por los evangélicos.",
      },
      {
        q: "¿Es de Bonhoeffer la frase sobre el silencio ante el mal?",
        a: "No hay evidencia de que lo sea. La frase que dice que el silencio ante el mal es en sí mismo malo circula atribuida a él, pero los editores de sus obras completas no la han encontrado en sus escritos.",
      },
    ],
    sources: [
      { label: "United States Holocaust Memorial Museum — Dietrich Bonhoeffer", url: "https://encyclopedia.ushmm.org/content/en/article/dietrich-bonhoeffer" },
      { label: "Encyclopaedia Britannica — Dietrich Bonhoeffer", url: "https://www.britannica.com/biography/Dietrich-Bonhoeffer" },
      { label: "Christian History Institute — Pastor Bonhoeffer", url: "https://christianhistoryinstitute.org/magazine/article/pastor-bonhoeffer" },
    ],
    blocks: [
      {
        type: "p",
        text: "Dietrich Bonhoeffer (1906-1945) fue un pastor y teólogo luterano alemán que se opuso al nazismo desde 1933, dirigió un seminario clandestino de la Iglesia Confesante y terminó colaborando con la resistencia contra Hitler. Fue arrestado en 1943 y ahorcado en el campo de Flossenbürg el 9 de abril de 1945, semanas antes del fin de la guerra. Sus libros sobre el discipulado y la vida en comunidad siguen entre los más leídos por cristianos de todas las tradiciones.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 4 de febrero de 1906, Breslau, Alemania (hoy Wrocław, Polonia).",
          "Muerte: 9 de abril de 1945, campo de concentración de Flossenbürg (Baviera, Alemania).",
          "Conocido por: su oposición al régimen nazi, el seminario de Finkenwalde, su teología del discipulado y su martirio.",
          "Obras principales: Sanctorum Communio (1927, tesis doctoral); Nachfolge (1937; en español, El precio de la gracia o El costo del discipulado); Gemeinsames Leben (1939; Vida en comunidad); Ética (póstuma); Resistencia y sumisión (cartas de prisión, póstuma, 1951).",
          "Tradición: luterana, dentro de la Iglesia Evangélica alemana y la Iglesia Confesante.",
        ],
      },
      { type: "h2", text: "Una familia brillante y un joven teólogo" },
      {
        type: "p",
        text: "Bonhoeffer fue el sexto de ocho hijos; tenía una hermana gemela, Sabine. Su padre, Karl, era un psiquiatra y neurólogo prestigioso de Berlín, y su madre, Paula, nieta de un historiador de la iglesia, enseñaba la fe a sus hijos en casa. La familia era culta, liberal y poco practicante. En 1918 su hermano Walter murió en la Primera Guerra Mundial, una herida que marcó a toda la casa. Hacia los 14 años Dietrich anunció que sería teólogo, ante el asombro de sus hermanos.",
      },
      {
        type: "p",
        text: "Estudió en Tubinga y Berlín, y se doctoró en 1927, con 21 años, con una tesis sobre la iglesia como comunidad de los santos. Fue vicario en una congregación alemana de Barcelona, y en 1930-1931 estudió en el Union Theological Seminary de Nueva York. Allí lo impactó la iglesia bautista afroamericana de Abisinia, en Harlem: la predicación del evangelio en medio del sufrimiento racial le dio una nueva seriedad. En esa época, según contó después, pasó de ser teólogo a ser cristiano en un sentido más hondo, leyendo el Sermón del Monte como un llamado concreto.",
      },
      { type: "h2", text: "1933: la iglesia frente a Hitler" },
      {
        type: "p",
        text: "Dos días después de que Hitler llegara al poder, el 1 de febrero de 1933, Bonhoeffer dio una charla por radio advirtiendo del peligro de un líder que se convierte en ídolo; la transmisión se cortó antes del final. Ese año los «cristianos alemanes», favorables al nazismo, ganaron las elecciones de la iglesia y empezaron a excluir a los pastores de origen judío. Bonhoeffer defendió que la iglesia no podía aceptar esa discriminación y fue de los primeros en hablar públicamente de la persecución de los judíos.",
      },
      {
        type: "p",
        text: "Entre 1933 y 1935 pastoreó dos congregaciones alemanas en Londres, desde donde explicaba a los cristianos ingleses lo que ocurría en Alemania. En mayo de 1934, la Declaración de Barmen, redactada en gran parte por Karl Barth, dio origen a la Iglesia Confesante, que afirmaba que Jesucristo es la única Palabra de Dios que la iglesia debe oír y obedecer.",
      },
      { type: "h2", text: "Finkenwalde y el precio de seguir a Cristo" },
      {
        type: "p",
        text: "En 1935 volvió para dirigir un seminario de la Iglesia Confesante, primero en la costa del Báltico y luego en Finkenwalde. Allí los futuros pastores vivían en comunidad: oración diaria, lectura de la Biblia, meditación, confesión mutua y servicio. En agosto de 1936 le quitaron el permiso para enseñar en la Universidad de Berlín, y en septiembre de 1937 la Gestapo cerró el seminario. La formación continuó en forma clandestina hasta 1940.",
      },
      {
        type: "p",
        text: "De esa experiencia nacieron sus dos libros más conocidos. En El precio de la gracia (1937) comenta el Sermón del Monte y denuncia una gracia barata, que ofrece perdón sin arrepentimiento y sin seguimiento; frente a ella propone la gracia costosa, gratuita pero que llama a obedecer a Cristo con toda la vida. Es su manera de explicar el llamado de Jesús: «Si alguno quiere venir en pos de mí, niéguese a sí mismo, y tome su cruz, y sígame» (Mateo 16:24, RV1909). En Vida en comunidad (1939) describe, con sencillez práctica, cómo vivir juntos como cristianos: la comunidad es un don de Dios, no un ideal que nosotros construimos. Para llevar esto a la vida cotidiana, mira [discipulado en la vida diaria](/vida-cristiana/discipulado-en-la-vida-diaria).",
      },
      { type: "h2", text: "Resistencia, prisión y muerte" },
      {
        type: "p",
        text: "En 1939 aceptó una invitación a Estados Unidos que podía salvarle la vida, pero regresó a las pocas semanas: pensaba que no tendría derecho a participar en la reconstrucción de la iglesia alemana después de la guerra si no compartía las pruebas de su pueblo. A través de su cuñado Hans von Dohnanyi entró en la Abwehr, la inteligencia militar, donde un círculo de oficiales conspiraba contra Hitler. Bajo esa cobertura viajó y usó sus contactos ecuménicos, como el obispo anglicano George Bell, para informar de la resistencia alemana a los aliados. Participó también en una operación que ayudó a un grupo de judíos a huir a Suiza.",
      },
      {
        type: "p",
        text: "En enero de 1943 se comprometió con Maria von Wedemeyer, y el 5 de abril de ese año fue arrestado. Pasó un año y medio en la prisión militar de Tegel, en Berlín, donde escribió cartas, poemas y reflexiones teológicas. Tras el atentado fallido contra Hitler del 20 de julio de 1944 y el hallazgo de documentos comprometedores, fue trasladado a la Gestapo y luego a Buchenwald. El 8 de abril de 1945 un tribunal sumario de las SS lo condenó en Flossenbürg y al amanecer del 9 de abril fue ahorcado. Su hermano Klaus y su cuñado Dohnanyi también fueron ejecutados.",
      },
      { type: "h2", text: "Debates honestos sobre su figura" },
      {
        type: "ul",
        items: [
          "La violencia: Bonhoeffer fue cercano al pacifismo, pero aceptó formar parte de una conspiración que incluía planes para matar a Hitler. No dejó una justificación sistemática; asumió que actuar así era cargar con una culpa ante Dios y confiar en su perdón. Los cristianos siguen debatiendo cuánto participó y cómo evaluarlo.",
          "El cristianismo sin religión: en sus cartas de prisión habló de un cristianismo no religioso para un mundo que había llegado a la mayoría de edad. Teólogos liberales usaron esas notas fragmentarias para propuestas muy alejadas de la fe bíblica; muchos estudiosos piensan que Bonhoeffer criticaba una religiosidad cómoda, no la fe en Cristo.",
          "¿Evangélico o liberal?: su formación académica fue liberal y su teología, cercana a Barth. Algunas biografías populares lo han presentado como un evangélico al estilo estadounidense, algo que varios historiadores consideran exagerado.",
          "Frases falsas: circulan citas que no están en sus escritos, como la del silencio ante el mal. Antes de citarlo, verifica la fuente.",
        ],
      },
      { type: "h2", text: "El legado de Dietrich Bonhoeffer en el mundo hispano" },
      {
        type: "p",
        text: "Sus obras principales están traducidas al español desde hace décadas y se leen en seminarios evangélicos y católicos de España y América Latina. En una región marcada en el siglo XX por dictaduras, desapariciones y violencia, su ejemplo planteó a muchas iglesias latinoamericanas la pregunta de cuándo la obediencia a Cristo exige decir no al poder. Su insistencia en el discipulado costoso resuena también frente a la [teología de la prosperidad](/vida-cristiana/teologia-de-la-prosperidad-que-dice-la-biblia), que promete bendiciones sin cruz. Varias iglesias, entre ellas la anglicana y la luterana, lo recuerdan el 9 de abril.",
      },
      {
        type: "p",
        text: "Para entender su tradición, lee [la Iglesia luterana explicada](/protestantismo/iglesia-luterana-explicada) y la [cronología de Martín Lutero y la Reforma](/protestantismo/martin-lutero-cronologia-de-la-reforma). Bonhoeffer se veía a sí mismo como heredero de Lutero, aunque criticó con dureza a una iglesia luterana que había convertido la gracia en excusa.",
      },
      { type: "h2", text: "Qué podemos aprender hoy de Dietrich Bonhoeffer" },
      {
        type: "ul",
        items: [
          "La gracia es gratuita, pero no barata: el perdón de Cristo nos llama a seguirlo.",
          "La iglesia no puede callar cuando el poder persigue a los débiles, aunque cueste.",
          "La vida en comunidad se construye con oración, Escritura, confesión y servicio, no con ideales perfectos.",
          "La fe se demuestra también en la cárcel y ante la muerte, con esperanza en la resurrección.",
        ],
      },
      {
        type: "p",
        text: "Otro gran testigo cristiano del siglo XX, contemporáneo suyo en la orilla anglicana, fue [C. S. Lewis](/protestantismo/c-s-lewis-biografia). Y si te preguntas cómo sostener la fe en medio de la injusticia, lee [por qué Dios permite el sufrimiento](/vida-cristiana/por-que-dios-permite-el-sufrimiento).",
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    pillar: "protestantismo",
    slug: "c-s-lewis-biografia",
    title: "C. S. Lewis: vida, fe y obras del autor de Narnia",
    description:
      "Quién fue C. S. Lewis: de ateo a cristiano anglicano, profesor en Oxford y Cambridge, autor de Narnia y Mero cristianismo. Su vida, ideas y límites.",
    keywords:
      "C. S. Lewis biografía, quién fue C. S. Lewis, C. S. Lewis conversión al cristianismo, libros de C. S. Lewis cristianos, C. S. Lewis era católico o anglicano",
    published: "2026-11-29",
    readMinutes: 7,
    person: {
      name: "Clive Staples Lewis",
      alternateName: ["C. S. Lewis", "Jack Lewis", "N. W. Clerk"],
      birthDate: "1898-11-29",
      deathDate: "1963-11-22",
      birthPlace: "Belfast, Irlanda (hoy Irlanda del Norte, Reino Unido)",
      deathPlace: "Oxford, Inglaterra",
      nationality: "Británico (norirlandés)",
      jobTitle: "Escritor, profesor de literatura y apologista cristiano",
      sameAs: [
        "https://es.wikipedia.org/wiki/C._S._Lewis",
        "https://en.wikipedia.org/wiki/C._S._Lewis",
        "https://www.wikidata.org/wiki/Q9204",
      ],
    },
    faq: [
      {
        q: "¿C. S. Lewis era católico o protestante?",
        a: "Era anglicano, miembro laico de la Iglesia de Inglaterra, de tendencia más bien tradicional. Nunca se hizo católico, aunque su amigo Tolkien sí lo era. Por eso tanto evangélicos como católicos lo leen con aprecio.",
      },
      {
        q: "¿Cuándo se convirtió C. S. Lewis?",
        a: "Según su autobiografía, aceptó que Dios existe en 1929 (algunos biógrafos lo sitúan en 1930) y llegó a la fe en Cristo en 1931, después de una larga conversación con J. R. R. Tolkien y Hugo Dyson sobre el cristianismo como el mito que se hizo realidad.",
      },
      {
        q: "¿Qué libros de C. S. Lewis leer primero?",
        a: "Para la fe, Mero cristianismo; para la tentación y la vida espiritual, Cartas del diablo a su sobrino; para el dolor, El problema del dolor y Una pena en observación; y para niños y adultos, Las crónicas de Narnia.",
      },
      {
        q: "¿En qué no coinciden los evangélicos con C. S. Lewis?",
        a: "Principalmente en su apertura a una forma de purgatorio y a la oración por los difuntos, en su visión de la inspiración de la Biblia, que no expresaba en términos de inerrancia, y en pasajes que sugieren que algunos que no conocieron a Cristo podrían salvarse. Muchos evangélicos lo valoran como apologista sin compartir esas posturas.",
      },
    ],
    sources: [
      { label: "Encyclopaedia Britannica — C. S. Lewis", url: "https://www.britannica.com/biography/C-S-Lewis" },
      { label: "C. S. Lewis Foundation — Cronología de la vida de C. S. Lewis", url: "https://www.cslewis.org/resource/chronocsl/" },
    ],
    blocks: [
      {
        type: "p",
        text: "C. S. Lewis (1898-1963) fue un profesor de literatura de Oxford y Cambridge, nacido en Belfast, que pasó del ateísmo a la fe cristiana y se convirtió en el apologista más leído del siglo XX. Escribió Mero cristianismo, Cartas del diablo a su sobrino y Las crónicas de Narnia. Era anglicano, no evangélico en sentido estricto, pero millones de evangélicos de habla hispana han encontrado en sus libros razones para creer y una imaginación bautizada por la fe.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 29 de noviembre de 1898, Belfast, Irlanda (hoy Irlanda del Norte).",
          "Muerte: 22 de noviembre de 1963, Oxford (Inglaterra), el mismo día del asesinato de John F. Kennedy.",
          "Conocido por: su apologética cristiana, Las crónicas de Narnia y su obra académica sobre literatura medieval y renacentista.",
          "Obras principales: El problema del dolor (1940), Cartas del diablo a su sobrino (1942), El gran divorcio (1945), Los milagros (1947), Mero cristianismo (1952), Las crónicas de Narnia (1950-1956), Cautivado por la alegría (1955), Los cuatro amores (1960), Una pena en observación (1961).",
          "Tradición: anglicana (Iglesia de Inglaterra), laico.",
        ],
      },
      { type: "h2", text: "Infancia, pérdida y ateísmo" },
      {
        type: "p",
        text: "Clive Staples Lewis, a quien su familia y amigos llamaban Jack, nació en un hogar protestante de clase media de Belfast y fue bautizado en la Iglesia de Irlanda. Su infancia feliz entre libros se quebró en 1908, cuando su madre, Flora, murió de cáncer. Poco después fue enviado a internados en Inglaterra que recordaría con amargura. En la adolescencia abandonó la fe: el sufrimiento del mundo y una visión materialista lo convencieron de que no había Dios.",
      },
      {
        type: "p",
        text: "Ganó una beca para Oxford en 1916, pero la Primera Guerra Mundial lo llevó a las trincheras de Francia. Llegó al frente el día que cumplía 19 años y fue herido en abril de 1918. Terminada la guerra, volvió a Oxford, donde obtuvo las máximas calificaciones en clásicas, filosofía y literatura inglesa. En 1925 fue elegido profesor y tutor del Magdalen College, donde enseñaría casi tres décadas.",
      },
      { type: "h2", text: "La conversión: de ateo a cristiano" },
      {
        type: "p",
        text: "La fe de Lewis no llegó de golpe. Libros como los de George MacDonald y G. K. Chesterton, y amigos cristianos en Oxford, fueron minando su ateísmo. En su autobiografía, Cautivado por la alegría, cuenta que en 1929 se arrodilló y admitió que Dios era Dios, reconociéndose como el converso más reacio de Inglaterra; el biógrafo Alister McGrath ha argumentado que la fecha real fue 1930. Todavía no creía en Cristo.",
      },
      {
        type: "p",
        text: "En septiembre de 1931, una larga conversación nocturna con J. R. R. Tolkien y Hugo Dyson en un paseo del Magdalen College le ayudó a ver que la historia de Cristo era como los grandes mitos que amaba, pero con una diferencia: había ocurrido de verdad. Pocos días después, según su propio relato, comprendió que creía que Jesucristo es el Hijo de Dios. Volvió a la Iglesia de Inglaterra, la de su infancia, y fue un laico fiel en su parroquia de Headington Quarry. Lo resume bien el evangelio: «Y aquel Verbo fue hecho carne, y habitó entre nosotros» (Juan 1:14, RV1909).",
      },
      { type: "h2", text: "El apologista de la guerra y el autor de Narnia" },
      {
        type: "p",
        text: "Lewis formó parte de los Inklings, un grupo de amigos escritores que se reunía para leerse sus manuscritos; allí se escucharon por primera vez capítulos de El señor de los anillos. En 1940 publicó El problema del dolor, y entre 1941 y 1944 dio charlas por la radio BBC durante la guerra, que después reunió en Mero cristianismo (1952). Su propósito era explicar lo que casi todos los cristianos han creído en todas las épocas, dejando a las denominaciones los temas en que difieren. En Cartas del diablo a su sobrino (1942) imaginó la correspondencia de un demonio veterano que aconseja a un aprendiz cómo hacer tropezar a un creyente común.",
      },
      {
        type: "p",
        text: "Su argumento más citado es el llamado trilema: Jesús no deja la opción de verlo solo como un buen maestro moral, porque afirmó cosas que solo serían ciertas si es Dios; o bien mentía, o estaba trastornado, o es el Señor. Lo explicamos en [¿Es Jesús Dios?](/estudio-biblico/es-jesus-dios). También usó el argumento moral, que puedes repasar en [¿Existe Dios?](/estudio-biblico/existe-dios). Entre 1950 y 1956 aparecieron los siete libros de Las crónicas de Narnia, donde el león Aslan permite a niños y adultos intuir la gracia, el sacrificio y la resurrección de Cristo.",
      },
      { type: "h2", text: "Cambridge, Joy Davidman y el duelo" },
      {
        type: "p",
        text: "En 1954 pasó a la Universidad de Cambridge como catedrático de literatura medieval y renacentista. Por esos años trabó amistad con la escritora estadounidense Joy Davidman, una exatea convertida. Se casaron por lo civil en 1956 y, ya con ella enferma de cáncer, recibieron la bendición cristiana en 1957 junto a su cama de hospital. Vivieron una breve remisión feliz; Joy murió en julio de 1960. Lewis escribió entonces, bajo seudónimo, Una pena en observación, un diario sincero de su duelo, de sus preguntas a Dios y de la lenta vuelta a la confianza. Es uno de los libros más honestos sobre el dolor; si atraviesas una pérdida, quizá te acompañen también estos [versículos bíblicos para el duelo](/vida-cristiana/versiculos-biblicos-para-el-duelo).",
      },
      {
        type: "p",
        text: "Su salud se deterioró en 1963. Murió en su casa de Oxford, The Kilns, el 22 de noviembre de ese año, y fue sepultado en el cementerio de la iglesia de la Santísima Trinidad de Headington Quarry.",
      },
      { type: "h2", text: "Anglicano: dónde coinciden y dónde difieren los evangélicos" },
      {
        type: "p",
        text: "Es importante decirlo con claridad: Lewis fue anglicano, no evangélico, y algunos de sus puntos de vista no coinciden con la teología evangélica histórica. Eso no impide leerlo con provecho, pero sí leerlo con discernimiento.",
      },
      {
        type: "ul",
        items: [
          "Purgatorio y oración por los difuntos: en sus últimos escritos dijo creer en una forma de purificación después de la muerte y orar por los muertos. Los protestantes, en general, sostienen que el creyente que muere está con Cristo, perdonado por su obra completa (ver [qué es el cielo](/protestantismo/que-es-el-cielo)).",
          "Confesión sacramental: se confesaba regularmente con un sacerdote anglicano, práctica más propia de la corriente anglocatólica que de la evangélica.",
          "La Biblia: la consideraba Palabra de Dios, pero no defendía la inerrancia tal como la entienden muchos evangélicos, y admitía elementos míticos o no históricos en algunos relatos del Antiguo Testamento (compara con [¿es confiable la Biblia?](/biblia/es-confiable-la-biblia)).",
          "La salvación de quienes no conocieron a Cristo: en Narnia, un personaje que sirvió sinceramente a un dios falso es recibido por Aslan. Esto sugiere un inclusivismo que muchos evangélicos rechazan a la luz de Juan 14:6 y Hechos 4:12.",
          "La expiación: creía que Cristo murió por nuestros pecados, pero consideraba secundarias las teorías sobre cómo funciona la redención, mientras que la tradición reformada da un lugar central a la sustitución penal.",
        ],
      },
      {
        type: "p",
        text: "Para entender su iglesia, lee [la Iglesia anglicana y episcopal](/protestantismo/iglesia-anglicana-episcopal). Lewis compartía con los evangélicos lo esencial: la Trinidad, la encarnación, la resurrección corporal de Cristo, la necesidad de la conversión y una vida de santidad.",
      },
      { type: "h2", text: "El legado de C. S. Lewis en el mundo hispano" },
      {
        type: "p",
        text: "Prácticamente toda la obra cristiana de Lewis está traducida al español, y sus títulos se venden tanto en librerías evangélicas como católicas y seculares de España y América Latina. Las películas de Narnia estrenadas desde 2005 multiplicaron sus lectores jóvenes. En la apologética evangélica latinoamericana, sus argumentos aparecen en sermones, grupos universitarios y cursos de formación, y Mero cristianismo es, para muchos, el primer libro que leyeron después de la Biblia al acercarse a la fe.",
      },
      { type: "h2", text: "Qué podemos aprender hoy de C. S. Lewis" },
      {
        type: "ul",
        items: [
          "La fe y la razón no son enemigas: se puede pensar a fondo y creer en Cristo.",
          "La imaginación también evangeliza: las historias pueden preparar el corazón para el evangelio.",
          "El duelo puede vivirse con honestidad delante de Dios, sin respuestas fáciles.",
          "Leer con discernimiento: apreciar a un autor no significa aceptar todas sus ideas.",
        ],
      },
      {
        type: "p",
        text: "Si te interesan los testigos cristianos del siglo XX, sigue con [Dietrich Bonhoeffer](/protestantismo/dietrich-bonhoeffer-biografia), que pagó con la vida su fe, y con [Billy Graham](/protestantismo/billy-graham-biografia), el evangelista que más personas escucharon en persona.",
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    pillar: "protestantismo",
    slug: "billy-graham-biografia",
    title: "Billy Graham: vida, cruzadas y legado del evangelista",
    description:
      "Quién fue Billy Graham: sus cruzadas en el mundo y en América Latina, su relación con los evangélicos hispanos, la política y su legado hoy.",
    keywords:
      "Billy Graham biografía, quién fue Billy Graham, Billy Graham en América Latina, cruzadas de Billy Graham, Billy Graham y Luis Palau",
    published: "2026-11-29",
    readMinutes: 7,
    person: {
      name: "William Franklin Graham Jr.",
      alternateName: ["Billy Graham", "William Franklin Graham"],
      birthDate: "1918-11-07",
      deathDate: "2018-02-21",
      birthPlace: "Charlotte, Carolina del Norte, Estados Unidos",
      deathPlace: "Montreat, Carolina del Norte, Estados Unidos",
      nationality: "Estadounidense",
      jobTitle: "Evangelista bautista",
      sameAs: [
        "https://es.wikipedia.org/wiki/Billy_Graham",
        "https://en.wikipedia.org/wiki/Billy_Graham",
        "https://www.wikidata.org/wiki/Q213550",
      ],
    },
    faq: [
      {
        q: "¿Billy Graham predicó en América Latina?",
        a: "Sí. Predicó en Ciudad de México en 1958 y 1981, hizo una gira por Sudamérica en 1962 (Venezuela, Colombia, Ecuador, Perú, Paraguay, Argentina y Brasil, entre otros), una cruzada en Río de Janeiro en 1974 y otra en Buenos Aires en 1991. En 1995 predicó desde San Juan de Puerto Rico en la transmisión Global Mission.",
      },
      {
        q: "¿Billy Graham predicó en España?",
        a: "No en persona. Según la propia asociación Billy Graham, deseó hacerlo y recibió invitaciones de Barcelona y Madrid, pero nunca se concretó. Su hijo Franklin fue el primer miembro de la familia en predicar en España, en Barcelona, en 2015.",
      },
      {
        q: "¿Qué relación tuvo Billy Graham con Luis Palau?",
        a: "El argentino Luis Palau fue intérprete al español de Graham desde 1962 y colaboró con su asociación en los primeros años de su ministerio. Graham apoyó después su obra evangelística, y Palau llegó a ser el evangelista hispano más conocido del mundo.",
      },
      {
        q: "¿Billy Graham era de algún partido político?",
        a: "Estaba registrado como demócrata, pero aconsejó a presidentes de ambos partidos. Con los años lamentó haberse acercado demasiado al poder y en su vejez evitó respaldar candidatos.",
      },
    ],
    sources: [
      { label: "Billy Graham Evangelistic Association — Ministry timeline", url: "https://memorial.billygraham.org/ministry-timeline/" },
      { label: "Billy Graham Library — Billy Graham's ministry to Spanish-speaking people", url: "https://billygrahamlibrary.org/billy-grahams-spanishspeakingministry" },
      { label: "Encyclopaedia Britannica — Billy Graham", url: "https://www.britannica.com/biography/Billy-Graham" },
    ],
    blocks: [
      {
        type: "p",
        text: "Billy Graham (1918-2018) fue un evangelista bautista estadounidense que, durante seis décadas, predicó el evangelio en estadios de todo el mundo, por radio y por televisión, a más personas en vivo que nadie en la historia. Fundó la Asociación Evangelística Billy Graham, impulsó la revista Christianity Today y el Congreso de Lausana de 1974, y aconsejó a varios presidentes. En América Latina predicó en México, Sudamérica, Brasil y Puerto Rico, y apoyó a evangelistas hispanos como Luis Palau.",
      },
      {
        type: "ul",
        items: [
          "Nacimiento: 7 de noviembre de 1918, en una granja cerca de Charlotte, Carolina del Norte (Estados Unidos).",
          "Muerte: 21 de febrero de 2018, Montreat, Carolina del Norte, a los 99 años.",
          "Conocido por: sus cruzadas evangelísticas masivas, la Asociación Evangelística Billy Graham (1950), el Congreso de Lausana (1974).",
          "Obras principales: Paz con Dios (Peace with God, 1953) y otros libros devocionales; su autobiografía Just As I Am (1997); el programa de radio The Hour of Decision (desde 1950).",
          "Tradición: bautista del sur (Convención Bautista del Sur); evangélico interdenominacional en su ministerio.",
        ],
      },
      { type: "h2", text: "Del campo lechero a la predicación" },
      {
        type: "p",
        text: "William Franklin Graham Jr. creció en una granja lechera de una familia presbiteriana reformada. En 1934, a los 16 años, asistió a las reuniones del evangelista itinerante Mordecai Ham en Charlotte y entregó su vida a Cristo. Estudió brevemente en Bob Jones College y luego en el Florida Bible Institute, cerca de Tampa, donde descubrió su vocación de predicador; en 1939 fue ordenado como ministro bautista del sur. Completó su licenciatura en Wheaton College, Illinois, en 1943, el mismo año en que se casó con Ruth Bell, hija de misioneros presbiterianos en China, que sería su compañera durante 64 años.",
      },
      {
        type: "p",
        text: "Tras un breve pastorado, trabajó como evangelista de Juventud para Cristo, recorriendo Estados Unidos y Europa después de la guerra. En 1949, antes de su campaña en Los Ángeles, atravesó una crisis de dudas sobre la autoridad de la Biblia y decidió aceptarla por fe como Palabra de Dios. Esa campaña, prevista para tres semanas, se extendió a ocho y lo convirtió en figura nacional.",
      },
      { type: "h2", text: "Las cruzadas y un ministerio mundial" },
      {
        type: "p",
        text: "En 1950 fundó la Asociación Evangelística Billy Graham (BGEA) y comenzó el programa de radio The Hour of Decision. Para evitar escándalos, su equipo se comprometió a manejar el dinero con transparencia, no exagerar cifras, trabajar con las iglesias locales y cuidar la integridad moral de sus miembros. En 1956 impulsó la fundación de Christianity Today para dar al evangelicalismo una voz seria. La cruzada de Nueva York de 1957, en el Madison Square Garden, duró casi cuatro meses. A lo largo de su vida predicó en persona en más de 185 países y territorios, y su última cruzada fue de nuevo en Nueva York, en 2005.",
      },
      {
        type: "p",
        text: "Su mensaje era sencillo y directo: Dios te ama, el pecado te separa de él, Cristo murió y resucitó por ti, y debes arrepentirte y creer. Al final de cada sermón invitaba a pasar al frente mientras el coro cantaba un himno. Su base era el llamado de Jesús a nacer de nuevo: «el que no naciere otra vez, no puede ver el reino de Dios» (Juan 3:3, RV1909). Puedes repasar ese mensaje en [qué es el evangelio](/protestantismo/que-es-el-evangelio) y en [el camino de Romanos a la salvación](/protestantismo/el-camino-de-romanos-a-la-salvacion).",
      },
      { type: "h2", text: "Billy Graham y el mundo hispano" },
      {
        type: "p",
        text: "Graham predicó en Ciudad de México ya en 1958. En 1962 hizo una gira por Sudamérica en dos etapas, en enero-febrero y septiembre-octubre: pasó por Venezuela, Colombia, Ecuador y Perú, y luego por Paraguay, Argentina y Brasil, con una cruzada de ocho días en el estadio Luna Park de Buenos Aires. En una región donde los evangélicos todavía eran una minoría a veces perseguida, aquellas visitas les dieron visibilidad pública. En 1974 predicó en Río de Janeiro; en 1981 volvió a Ciudad de México, donde, al retirarse a último momento el permiso para usar el Estadio Olímpico, las reuniones se trasladaron a una arena más pequeña con dos cultos diarios; y en noviembre de 1991 celebró una cruzada en Buenos Aires.",
      },
      {
        type: "p",
        text: "En marzo de 1995, desde el estadio Hiram Bithorn de San Juan, Puerto Rico, predicó en la campaña Global Mission, transmitida por satélite a 185 países y traducida a más de un centenar de idiomas (ver [evangélicos en Puerto Rico](/protestantismo/evangelicos-en-puerto-rico-historia)). En España, en cambio, nunca llegó a predicar: según su propia asociación, recibió invitaciones de Barcelona y Madrid, pero el momento nunca fue el adecuado. Su hijo Franklin predicó en Barcelona en 2015 (ver [protestantes en España](/protestantismo/protestantes-en-espana)).",
      },
      {
        type: "h3",
        text: "Luis Palau y Lausana: líderes latinoamericanos",
      },
      {
        type: "p",
        text: "Su relación más fecunda con el mundo hispano fue con el argentino Luis Palau, que en 1962 fue su intérprete al español en la cruzada de Fresno, California, colaboró con su asociación y lo acompañó como intérprete en giras latinoamericanas. Graham apoyó después la organización evangelística de Palau, que llegó a predicar a millones en toda América Latina y entre los hispanos de Estados Unidos (ver [protestantes hispanos en Estados Unidos](/protestantismo/protestantes-hispanos-en-estados-unidos)).",
      },
      {
        type: "p",
        text: "Además, el Congreso Internacional de Evangelización Mundial que Graham convocó en Lausana (Suiza) en 1974 dio una plataforma mundial a teólogos latinoamericanos como el ecuatoriano René Padilla y el peruano Samuel Escobar, que insistieron en que el evangelio también tiene consecuencias sociales. Sus ideas sobre la misión integral influyeron en el Pacto de Lausana y en muchas iglesias de la región (ver [evangélicos en Perú](/protestantismo/evangelicos-en-peru-historia)).",
      },
      { type: "h2", text: "Política, raza y controversias" },
      {
        type: "p",
        text: "La relación de Graham con el poder es la parte más debatida de su vida, y conviene presentarla con equilibrio:",
      },
      {
        type: "ul",
        items: [
          "Presidentes: se reunió con todos los presidentes de Estados Unidos desde Harry Truman hasta Barack Obama, de ambos partidos. Sus defensores ven en ello un ministerio pastoral; sus críticos, una cercanía que le restó independencia profética.",
          "Nixon: su amistad con Richard Nixon lo dejó expuesto durante el escándalo Watergate. En 2002 se publicaron grabaciones de 1972 en las que Graham hacía comentarios despectivos sobre los judíos; pidió perdón públicamente y dijo no recordar la conversación.",
          "Raza: a mediados de los años cincuenta dejó de aceptar reuniones segregadas; en 1957 invitó a Martin Luther King Jr. a orar en su cruzada de Nueva York. Algunos activistas pensaron que pudo hacer más en favor de los derechos civiles.",
          "Distancia partidista: con los años advirtió contra identificar el evangelio con un partido político y en su vejez evitó respaldar candidatos, aunque su familia continuó su ministerio con posturas más definidas.",
        ],
      },
      {
        type: "p",
        text: "También recibió críticas desde dentro del mundo evangélico: los fundamentalistas más estrictos le reprocharon colaborar con iglesias protestantes liberales y con católicos en sus cruzadas, mientras que otros vieron en esa apertura una muestra de amor por la unidad en torno al evangelio.",
      },
      { type: "h2", text: "Últimos años y legado" },
      {
        type: "p",
        text: "La enfermedad de Parkinson y otros problemas de salud lo apartaron de la predicación después de 2005. Ruth murió en 2007. Billy Graham murió en su casa de Montreat el 21 de febrero de 2018, a los 99 años; fue velado en la Rotonda del Capitolio de Washington y sepultado junto a su esposa en la Biblioteca Billy Graham de Charlotte. Su asociación, hoy dirigida por su hijo Franklin, sigue organizando campañas, también en ciudades de habla hispana.",
      },
      {
        type: "p",
        text: "Su legado en América Latina es múltiple: dio visibilidad a iglesias evangélicas que eran minoría, formó y apoyó a evangelistas latinos, y a través de Lausana abrió espacio a teólogos de la región. Su libro Paz con Dios se ha leído en español durante décadas. Y su estilo de campaña unida de iglesias, heredero de [D. L. Moody](/protestantismo/dwight-l-moody-biografia), fue imitado por evangelistas de todo el continente (ver [evangélicos en México](/protestantismo/evangelicos-en-mexico-historia) y [evangélicos en Argentina](/protestantismo/evangelicos-en-argentina-historia)).",
      },
      { type: "h2", text: "Qué podemos aprender hoy de Billy Graham" },
      {
        type: "ul",
        items: [
          "La integridad protege el mensaje: transparencia con el dinero y cuidado moral.",
          "El evangelio puede predicarse con sencillez sin perder profundidad.",
          "La cercanía al poder tiene riesgos: el pastor debe hablar a todos sin convertirse en vocero de nadie.",
          "Reconocer los errores, como hizo Graham, también es parte del testimonio cristiano.",
        ],
      },
      {
        type: "p",
        text: "Graham repetía que su tarea era la de un embajador: «Así que, somos embajadores en nombre de Cristo, como si Dios rogase por medio nuestro; os rogamos en nombre de Cristo: Reconciliaos con Dios» (2 Corintios 5:20, RV1909). Si quieres vivir ese llamado en tu entorno, lee [la Gran Comisión](/estudio-biblico/la-gran-comision).",
      },
    ],
  },
];
