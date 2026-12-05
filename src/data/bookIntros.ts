/**
 * Editorial introductions for the 66 Bible book pages (/biblia/<book>/).
 * `keyVerse` is "chapter:verse" in RV1909 numbering; scripts/audit-chapter-summaries.mjs checks every entry.
 */
export type BookIntro = {
  /** Short theme for titles and meta descriptions (lowercase start, no final period, ≤ 70 chars). */
  theme: string;
  /** 2–3 sentences: author/context as traditionally held, content, and main theme. */
  intro: string;
  /** Key verse, "chapter:verse". */
  keyVerse: string;
  /** Exact RV1909 fragment to display when the verse carries a heading (e.g. Salmo 119's "NUN."). */
  quote?: string;
};

export const BOOK_INTROS: Record<string, BookIntro> = {
  // --- Pentateuco ---
  genesis: {
    theme: "la creación, la caída y las promesas de Dios a los patriarcas",
    intro:
      "Génesis, el primer libro de la Biblia y del Pentateuco atribuido a Moisés, narra los comienzos: la creación, la caída del ser humano, el diluvio y la torre de Babel. Desde el capítulo 12 sigue a Abraham, Isaac, Jacob y José, con quienes Dios establece su pacto y su promesa de bendecir a todas las familias de la tierra.",
    keyVerse: "12:3",
  },
  exodo: {
    theme: "la liberación de Israel de Egipto y el pacto en el Sinaí",
    intro:
      "Éxodo cuenta cómo Dios libra a Israel de la esclavitud en Egipto por medio de Moisés, con las plagas, la Pascua y el paso del mar Rojo. En el monte Sinaí, Dios entrega los Diez Mandamientos y hace pacto con su pueblo. El libro termina con la construcción del tabernáculo, donde la gloria de Jehová llena su morada.",
    keyVerse: "20:2",
  },
  levitico: {
    theme: "la santidad de Dios, los sacrificios y el sacerdocio",
    intro:
      "Levítico reúne las leyes que Dios dio a Israel en el Sinaí sobre los sacrificios, el sacerdocio, la pureza y las fiestas, incluido el gran Día de la Expiación. Su mensaje central es que un Dios santo habita en medio de su pueblo y lo llama a ser santo. Para el cristiano, sus sacrificios apuntan a la obra perfecta de Cristo (Hebreos 9–10).",
    keyVerse: "19:2",
  },
  numeros: {
    theme: "los cuarenta años de Israel en el desierto",
    intro:
      "Números toma su nombre de los censos del pueblo y narra el viaje de Israel desde el Sinaí hasta las llanuras de Moab. Por su incredulidad en Cades, aquella generación vaga cuarenta años en el desierto, mientras Dios sigue proveyendo y guiando. Incluye la bendición sacerdotal, la serpiente de bronce y las profecías de Balaam.",
    keyVerse: "6:24",
  },
  deuteronomio: {
    theme: "los discursos de Moisés y la renovación del pacto",
    intro:
      "Deuteronomio recoge los últimos discursos de Moisés a la nueva generación antes de entrar en Canaán. Repasa la historia de Israel, vuelve a enseñar la ley y llama a amar a Jehová con todo el corazón y a elegir la vida obedeciendo su palabra. Termina con el cántico y la bendición de Moisés y el relato de su muerte en el monte Nebo.",
    keyVerse: "6:5",
  },

  // --- Libros históricos ---
  josue: {
    theme: "la entrada y la conquista de la tierra prometida",
    intro:
      "Josué narra cómo Israel, bajo el liderazgo del sucesor de Moisés, cruza el Jordán, conquista Canaán y reparte la tierra entre las tribus. Episodios como la caída de Jericó muestran que la victoria viene de Dios. El libro cierra con el llamado de Josué a servir solo a Jehová.",
    keyVerse: "24:15",
  },
  jueces: {
    theme: "los ciclos de pecado y liberación antes de los reyes",
    intro:
      "Jueces describe el período entre Josué y la monarquía, cuando Israel cae una y otra vez en idolatría, es oprimido, clama a Dios y es librado por jueces como Débora, Gedeón y Sansón. El estribillo del libro explica la decadencia: no había rey en Israel y cada uno hacía lo que bien le parecía.",
    keyVerse: "21:25",
  },
  rut: {
    theme: "la lealtad de Rut y la redención en Belén",
    intro:
      "Rut cuenta la historia de una mujer moabita que, tras enviudar, se queda con su suegra Noemí y abraza al Dios de Israel. En Belén conoce a Booz, pariente redentor que se casa con ella. La historia muestra la providencia de Dios en lo cotidiano y termina con la genealogía del rey David.",
    keyVerse: "1:16",
  },
  "1-samuel": {
    theme: "Samuel, el rey Saúl y la unción de David",
    intro:
      "1 Samuel narra la transición de los jueces a la monarquía: el nacimiento y ministerio del profeta Samuel, la elección de Saúl como primer rey y su desobediencia. Dios escoge a David, el joven pastor que vence a Goliat y es perseguido por Saúl. El libro enseña que Jehová mira el corazón.",
    keyVerse: "16:7",
  },
  "2-samuel": {
    theme: "el reinado de David, el pacto davídico y sus consecuencias",
    intro:
      "2 Samuel relata el reinado de David: su unción sobre todo Israel, la conquista de Jerusalén y la promesa de Dios de un reino eterno para su descendencia. También muestra su pecado con Betsabé, su arrepentimiento y las tragedias familiares que siguieron, como la rebelión de Absalón.",
    keyVerse: "7:16",
  },
  "1-reyes": {
    theme: "Salomón, el templo y la división del reino",
    intro:
      "1 Reyes comienza con el reinado de Salomón, su sabiduría y la construcción del templo de Jerusalén. Tras su muerte, el reino se divide entre Israel al norte y Judá al sur. La segunda mitad presenta al profeta Elías frente al rey Acab y los profetas de Baal en el monte Carmelo.",
    keyVerse: "18:21",
  },
  "2-reyes": {
    theme: "la caída de Israel y Judá y el ministerio de Eliseo",
    intro:
      "2 Reyes continúa la historia de los dos reinos, desde el ministerio del profeta Eliseo hasta la caída de Samaria ante Asiria y la de Jerusalén ante Babilonia. Evalúa a cada rey según su fidelidad a Jehová; reyes como Ezequías y Josías traen reformas, pero la idolatría persistente lleva al exilio.",
    keyVerse: "17:13",
  },
  "1-cronicas": {
    theme: "las genealogías de Israel y el reinado de David",
    intro:
      "1 Crónicas vuelve a contar la historia de Israel desde Adán hasta David, con el fin de mostrar a los que volvieron del exilio sus raíces y su esperanza. Después de largas genealogías, se centra en David, el traslado del arca a Jerusalén y los preparativos para el templo y su adoración.",
    keyVerse: "16:34",
  },
  "2-cronicas": {
    theme: "la historia de Judá desde Salomón hasta el exilio",
    intro:
      "2 Crónicas narra el reinado de Salomón y la dedicación del templo, y luego la historia de los reyes de Judá hasta la destrucción de Jerusalén. Destaca los avivamientos bajo reyes que buscaron a Dios, y termina con el decreto de Ciro que permite el regreso, una nota de esperanza.",
    keyVerse: "7:14",
  },
  esdras: {
    theme: "el regreso del exilio y la reconstrucción del templo",
    intro:
      "Esdras relata el regreso de los judíos de Babilonia tras el decreto de Ciro y la reconstrucción del templo en Jerusalén a pesar de la oposición. Más tarde llega Esdras, escriba y sacerdote, que enseña la ley de Dios y llama al pueblo al arrepentimiento.",
    keyVerse: "7:10",
  },
  nehemias: {
    theme: "la reconstrucción de los muros de Jerusalén",
    intro:
      "Nehemías, copero del rey persa, recibe permiso para volver a Jerusalén y dirigir la reconstrucción de sus muros. Con oración y trabajo constante vence la burla y la oposición, y el muro se termina en cincuenta y dos días. Luego Esdras lee la ley y el pueblo renueva su pacto con Dios.",
    keyVerse: "8:10",
  },
  ester: {
    theme: "la providencia de Dios en la historia de la reina Ester",
    intro:
      "Ester cuenta cómo una joven judía llega a ser reina de Persia y, con valentía, intercede ante el rey para salvar a su pueblo del plan de exterminio de Amán. Aunque el nombre de Dios no aparece, su providencia se ve en cada giro de la historia. Explica el origen de la fiesta de Purim.",
    keyVerse: "4:14",
  },

  // --- Libros poéticos y de sabiduría ---
  job: {
    theme: "el sufrimiento del justo y la soberanía de Dios",
    intro:
      "Job es la historia de un hombre íntegro que lo pierde todo y discute con sus amigos sobre la causa de su sufrimiento. Ellos insisten en que sufre por su pecado, y Job clama a Dios por una respuesta. Al final Dios habla desde un torbellino, revela su sabiduría y poder, y restaura a Job.",
    keyVerse: "19:25",
  },
  salmos: {
    theme: "las 150 oraciones y cantos del pueblo de Dios",
    intro:
      "Salmos es el libro de oración y alabanza de la Biblia: 150 cantos escritos por David, Asaf, los hijos de Coré, Moisés y otros. Expresan toda la vida de fe, con alabanza, gratitud, lamento, confesión y confianza en medio de la angustia. Varios salmos anuncian al Mesías y son citados en el Nuevo Testamento.",
    keyVerse: "119:105",
    quote: "Lámpara es a mis pies tu palabra, y lumbrera a mi camino.",
  },
  proverbios: {
    theme: "la sabiduría práctica para vivir en el temor de Dios",
    intro:
      "Proverbios reúne dichos de sabiduría atribuidos en su mayoría a Salomón, con consejos para la vida diaria: el trabajo, las palabras, la familia, el dinero y las amistades. Su punto de partida es que el temor de Jehová es el principio de la sabiduría. Termina con el retrato de la mujer virtuosa.",
    keyVerse: "1:7",
  },
  eclesiastes: {
    theme: "el sentido de la vida «debajo del sol»",
    intro:
      "Eclesiastés, escrito por el Predicador, hijo de David, examina el trabajo, el placer, la riqueza y la sabiduría, y concluye que todo es vanidad cuando se vive solo «debajo del sol». Invita a disfrutar los dones de Dios con gratitud y termina con la conclusión de todo: teme a Dios y guarda sus mandamientos.",
    keyVerse: "12:13",
  },
  cantares: {
    theme: "el amor entre el esposo y la esposa",
    intro:
      "Cantares, el cantar de los cantares de Salomón, es un poema de amor entre un esposo y su esposa que celebra el amor y el matrimonio como dones de Dios. Muchos lectores cristianos también ven en él una figura del amor de Cristo por su iglesia.",
    keyVerse: "8:7",
  },

  // --- Profetas mayores ---
  isaias: {
    theme: "el juicio, el consuelo y el Siervo de Jehová",
    intro:
      "Isaías profetizó en Judá durante el siglo VIII a. C. Anuncia juicio sobre el pecado de Judá y de las naciones, pero también consuelo y restauración. Contiene profecías mesiánicas centrales, como la del niño llamado Admirable y la del Siervo sufriente del capítulo 53, cumplidas en Jesucristo.",
    keyVerse: "53:5",
  },
  jeremias: {
    theme: "el llamado al arrepentimiento antes del exilio y el nuevo pacto",
    intro:
      "Jeremías, el «profeta llorón», advirtió a Judá durante cuarenta años que se arrepintiera antes de la caída de Jerusalén ante Babilonia. Fue rechazado, perseguido y encarcelado, pero siguió fiel. En medio del juicio anuncia esperanza: Dios hará un nuevo pacto y escribirá su ley en el corazón.",
    keyVerse: "31:33",
  },
  lamentaciones: {
    theme: "el lamento por la destrucción de Jerusalén",
    intro:
      "Lamentaciones son cinco poemas de duelo por la destrucción de Jerusalén y del templo, atribuidos tradicionalmente a Jeremías. Expresan el dolor del juicio con honestidad, pero en el centro del libro brilla la esperanza: las misericordias de Jehová nunca decayeron y son nuevas cada mañana.",
    keyVerse: "3:22",
  },
  ezequiel: {
    theme: "la gloria de Dios, el juicio y la restauración de Israel",
    intro:
      "Ezequiel, sacerdote llevado cautivo a Babilonia, recibe visiones de la gloria de Dios. Anuncia la caída de Jerusalén y luego la restauración: un corazón nuevo, el Espíritu de Dios en su pueblo y el valle de los huesos secos que vuelven a la vida. Termina con la visión de un templo nuevo.",
    keyVerse: "36:26",
  },
  daniel: {
    theme: "la fidelidad en el exilio y el reino eterno de Dios",
    intro:
      "Daniel narra la fidelidad de un joven judío y sus amigos en la corte de Babilonia: el horno de fuego, la escritura en la pared y el foso de los leones. La segunda mitad contiene visiones sobre los imperios del mundo y el reino eterno que Dios dará al Hijo del hombre.",
    keyVerse: "2:44",
  },

  // --- Profetas menores ---
  oseas: {
    theme: "el amor fiel de Dios hacia un pueblo infiel",
    intro:
      "Oseas profetizó al reino del norte y vivió en su propio matrimonio una parábola: Dios le mandó casarse con Gomer, que le fue infiel, como figura de la idolatría de Israel. Aun así, Dios sigue amando a su pueblo y lo llama a volver a él con arrepentimiento.",
    keyVerse: "6:6",
  },
  joel: {
    theme: "el día de Jehová y el derramamiento del Espíritu",
    intro:
      "Joel usa una plaga de langostas como advertencia del día de Jehová y llama al pueblo a convertirse de todo corazón. Promete restauración y anuncia que Dios derramará su Espíritu sobre toda carne, profecía que Pedro cita el día de Pentecostés (Hechos 2:16–21).",
    keyVerse: "2:28",
  },
  amos: {
    theme: "la justicia social y el juicio sobre Israel",
    intro:
      "Amós, un pastor de Tecoa, fue enviado al próspero reino del norte para denunciar la injusticia, la opresión del pobre y la religión vacía. Anuncia que el juicio vendrá, pero termina con la promesa de que Dios levantará el tabernáculo caído de David.",
    keyVerse: "5:24",
  },
  abdias: {
    theme: "el juicio sobre Edom por su orgullo",
    intro:
      "Abdías, el libro más corto del Antiguo Testamento, anuncia el juicio sobre Edom, descendiente de Esaú, por su orgullo y por alegrarse de la caída de Jerusalén. Termina afirmando que el reino será de Jehová.",
    keyVerse: "1:15",
  },
  jonas: {
    theme: "la misericordia de Dios hacia las naciones",
    intro:
      "Jonás huye cuando Dios lo envía a predicar a Nínive, la capital de Asiria, y termina en el vientre de un gran pez. Al fin obedece, la ciudad se arrepiente y Dios la perdona, para enojo del profeta. El libro revela un Dios clemente y misericordioso que ama también a otras naciones.",
    keyVerse: "4:2",
  },
  miqueas: {
    theme: "la justicia, la misericordia y el Rey que nacerá en Belén",
    intro:
      "Miqueas denunció la corrupción de los líderes de Israel y Judá y anunció juicio sobre Samaria y Jerusalén. También proclamó esperanza: el monte de Jehová será exaltado y de Belén saldrá el gobernante de Israel. Resume lo que Dios pide: hacer juicio, amar misericordia y humillarse ante él.",
    keyVerse: "6:8",
  },
  nahum: {
    theme: "la caída de Nínive y la justicia de Dios",
    intro:
      "Nahúm anuncia la destrucción de Nínive, la capital del imperio asirio que había oprimido a muchas naciones. Muestra a un Dios lento para la ira pero justo, que no tendrá por inocente al culpable, y que es fortaleza para los que en él confían.",
    keyVerse: "1:7",
  },
  habacuc: {
    theme: "las preguntas del profeta y la fe que espera en Dios",
    intro:
      "Habacuc dialoga con Dios sobre la injusticia: ¿por qué permite el mal en Judá y por qué usará a los caldeos, más malvados aún? Dios responde que el justo por su fe vivirá, palabra clave para Pablo y la Reforma. El libro termina con una oración de confianza aunque falte todo.",
    keyVerse: "2:4",
  },
  sofonias: {
    theme: "el día de Jehová y el gozo de Dios por su pueblo",
    intro:
      "Sofonías profetizó en tiempos del rey Josías y anuncia el día de Jehová, un día de juicio sobre Judá y las naciones. Llama a buscar a Jehová con humildad y termina con una de las promesas más tiernas: Dios se gozará sobre su pueblo con cánticos.",
    keyVerse: "3:17",
  },
  hageo: {
    theme: "la prioridad de reconstruir la casa de Dios",
    intro:
      "Hageo habla a los judíos que volvieron del exilio y dejaron sin terminar el templo mientras arreglaban sus propias casas. Los llama a considerar sus caminos y a reanudar la obra, con la promesa de que Dios está con ellos y de que la gloria de la nueva casa será mayor.",
    keyVerse: "1:5",
  },
  zacarias: {
    theme: "visiones de restauración y la venida del Rey humilde",
    intro:
      "Zacarías, contemporáneo de Hageo, anima a reconstruir el templo con ocho visiones nocturnas y mensajes de esperanza. Es rico en profecías mesiánicas: el Rey que entra en Jerusalén sobre un asno, el pastor herido y el traspasado al que mirarán. Enseña que la obra se hace no con ejército ni con fuerza, sino con el Espíritu de Dios.",
    keyVerse: "4:6",
  },
  malaquias: {
    theme: "el llamado a la fidelidad y el anuncio del mensajero",
    intro:
      "Malaquías, el último libro del Antiguo Testamento, confronta a un pueblo con un culto frío, sacrificios defectuosos y matrimonios rotos. Dios afirma su amor y su fidelidad, llama a volver a él y anuncia a su mensajero, que preparará el camino del Señor.",
    keyVerse: "3:1",
  },

  // --- Evangelios y Hechos ---
  mateo: {
    theme: "Jesús, el Mesías prometido y Rey de los judíos",
    intro:
      "Mateo, el recaudador de impuestos que llegó a ser apóstol, presenta a Jesús como el Mesías prometido, hijo de David y de Abraham, y muestra cómo cumple las Escrituras. Incluye el Sermón del Monte y muchas parábolas del reino de los cielos, y termina con la Gran Comisión.",
    keyVerse: "28:19",
  },
  marcos: {
    theme: "Jesús, el Siervo que vino a dar su vida",
    intro:
      "Marcos, el evangelio más breve, presenta a Jesús en acción: sus milagros, su autoridad sobre los demonios y la naturaleza, y su camino hacia la cruz. La tradición lo vincula con la predicación de Pedro. Muestra a Jesús como el Hijo de Dios que vino a servir y a dar su vida en rescate por muchos.",
    keyVerse: "10:45",
  },
  lucas: {
    theme: "Jesús, el Salvador que busca a los perdidos",
    intro:
      "Lucas, médico y compañero de Pablo, escribió un relato ordenado de la vida de Jesús para Teófilo. Destaca la compasión de Jesús por los pobres, las mujeres y los marginados, e incluye parábolas únicas como la del buen samaritano y la del hijo pródigo. Resume su misión: buscar y salvar lo que se había perdido.",
    keyVerse: "19:10",
  },
  juan: {
    theme: "Jesús, el Hijo de Dios, para que creas y tengas vida",
    intro:
      "El evangelio de Juan, escrito por el discípulo amado, presenta a Jesús como el Verbo eterno hecho carne. Narra señales escogidas y los grandes «Yo soy» de Jesús: el pan de vida, la luz del mundo, el buen pastor, la resurrección y la vida. Su propósito es que creas que Jesús es el Cristo y tengas vida en su nombre.",
    keyVerse: "20:31",
  },
  hechos: {
    theme: "el Espíritu Santo y la expansión de la iglesia",
    intro:
      "Hechos, escrito por Lucas, continúa su evangelio: después de la ascensión de Jesús, el Espíritu Santo desciende en Pentecostés y la iglesia nace en Jerusalén. El evangelio avanza a Judea, Samaria y las naciones, primero con Pedro y luego con los viajes misioneros de Pablo, hasta llegar a Roma.",
    keyVerse: "1:8",
  },

  // --- Cartas de Pablo ---
  romanos: {
    theme: "la justificación por la fe y el evangelio de la gracia",
    intro:
      "Romanos es la exposición más completa del evangelio en las cartas de Pablo. Muestra que todos pecaron, que somos justificados gratuitamente por la fe en Cristo y que el Espíritu nos da vida nueva. Fue decisiva para la Reforma protestante, y termina con exhortaciones prácticas para la vida de la iglesia.",
    keyVerse: "1:16",
  },
  "1-corintios": {
    theme: "la corrección de una iglesia dividida y el amor",
    intro:
      "Pablo escribe a la iglesia de Corinto, rica en dones pero dividida y con problemas morales. Trata las divisiones, la inmoralidad, el matrimonio, la cena del Señor y los dones espirituales, y presenta el amor como el camino más excelente. Cierra con la gran enseñanza sobre la resurrección.",
    keyVerse: "15:3",
  },
  "2-corintios": {
    theme: "el ministerio, el consuelo y el poder en la debilidad",
    intro:
      "En esta carta personal, Pablo defiende su ministerio frente a falsos apóstoles y abre su corazón sobre sus sufrimientos. Habla del consuelo de Dios en la tribulación, del ministerio de la reconciliación y de la ofrenda generosa. Aprende que el poder de Dios se perfecciona en la debilidad.",
    keyVerse: "12:9",
  },
  galatas: {
    theme: "la libertad en Cristo y la justificación por la fe",
    intro:
      "Pablo escribe con urgencia a las iglesias de Galacia, que estaban siendo presionadas a guardar la ley para ser salvas. Defiende que el hombre es justificado por la fe en Cristo y no por las obras de la ley, y llama a vivir en la libertad de Cristo, andando en el Espíritu y dando su fruto.",
    keyVerse: "2:20",
  },
  efesios: {
    theme: "las riquezas de la gracia y la unidad de la iglesia",
    intro:
      "Efesios celebra las bendiciones espirituales que tenemos en Cristo: elección, redención y salvación por gracia mediante la fe. Presenta a la iglesia como un solo cuerpo de judíos y gentiles, y enseña a vivir de manera digna en la familia y el trabajo, vestidos con toda la armadura de Dios.",
    keyVerse: "2:8",
  },
  filipenses: {
    theme: "el gozo en Cristo en toda circunstancia",
    intro:
      "Pablo escribe desde la prisión a la iglesia de Filipos, a la que ama profundamente. A pesar de las cadenas, la carta rebosa gozo. Presenta la humildad de Cristo como modelo, anima a proseguir a la meta y enseña el contentamiento: todo lo puede en Cristo que lo fortalece.",
    keyVerse: "4:13",
  },
  colosenses: {
    theme: "la supremacía y suficiencia de Cristo",
    intro:
      "Pablo escribe a los colosenses ante enseñanzas que mezclaban filosofía, reglas humanas y culto a los ángeles. Responde exaltando a Cristo: imagen del Dios invisible, creador de todo y cabeza de la iglesia, en quien habita toda la plenitud. De esa verdad brota una vida nueva en el hogar y la comunidad.",
    keyVerse: "1:15",
  },
  "1-tesalonicenses": {
    theme: "la fe perseverante y la esperanza en la venida de Cristo",
    intro:
      "Pablo escribe a una iglesia joven que había recibido el evangelio en medio de tribulación. Agradece su fe, su amor y su esperanza, les anima a vivir en santidad y responde sus dudas sobre los creyentes que habían muerto, con la esperanza de la venida del Señor.",
    keyVerse: "4:16",
  },
  "2-tesalonicenses": {
    theme: "la perseverancia y el día del Señor",
    intro:
      "En su segunda carta, Pablo anima a los tesalonicenses que sufrían persecución y corrige la idea de que el día del Señor ya había llegado. Explica lo que debe suceder antes y exhorta a los que habían dejado de trabajar a vivir con orden, sin cansarse de hacer el bien.",
    keyVerse: "3:3",
  },
  "1-timoteo": {
    theme: "el orden de la iglesia y la sana doctrina",
    intro:
      "Pablo escribe a Timoteo, su hijo en la fe, que pastoreaba la iglesia de Éfeso. Le da instrucciones sobre la oración, los requisitos de los ancianos y diáconos, el cuidado de las viudas y el peligro de los falsos maestros y del amor al dinero. Lo anima a pelear la buena batalla de la fe.",
    keyVerse: "2:5",
  },
  "2-timoteo": {
    theme: "el último encargo de Pablo: predicar la Palabra",
    intro:
      "Es la última carta de Pablo, escrita desde la prisión poco antes de su muerte. Anima a Timoteo a no avergonzarse del evangelio, a sufrir penalidades como buen soldado y a predicar la Palabra, porque toda la Escritura es inspirada por Dios. Pablo termina: «He peleado la buena batalla».",
    keyVerse: "3:16",
  },
  tito: {
    theme: "la sana doctrina que produce buenas obras",
    intro:
      "Pablo escribe a Tito, a quien dejó en Creta para poner en orden las iglesias y establecer ancianos. Le enseña a corregir a los falsos maestros y a promover una vida piadosa en cada grupo de la iglesia, porque la gracia de Dios que trae salvación nos enseña a vivir sobria, justa y piadosamente.",
    keyVerse: "3:5",
  },
  filemon: {
    theme: "el perdón y la reconciliación en Cristo",
    intro:
      "En esta breve carta, Pablo intercede ante Filemón por Onésimo, su esclavo fugitivo que se había convertido en Cristo. Le pide recibirlo no ya como siervo, sino como hermano amado. Es un retrato del evangelio que reconcilia y transforma las relaciones.",
    keyVerse: "1:16",
  },

  // --- Cartas generales y Apocalipsis ---
  hebreos: {
    theme: "la superioridad de Cristo y su sacerdocio eterno",
    intro:
      "Hebreos se dirige a creyentes judíos tentados a volver a la antigua religión. Muestra que Jesús es superior a los ángeles, a Moisés y al sacerdocio levítico, y que su sacrificio único es suficiente para siempre. El capítulo 11 presenta a los héroes de la fe y llama a correr la carrera con los ojos puestos en Jesús.",
    keyVerse: "4:12",
  },
  santiago: {
    theme: "la fe verdadera que se muestra en obras",
    intro:
      "Santiago, hermano del Señor, escribe una carta práctica a creyentes dispersos. Habla de las pruebas, la sabiduría que viene de Dios, el cuidado de la lengua, el favoritismo y la riqueza. Insiste en que la fe viva se demuestra en obras, y anima a ser hacedores de la palabra y no solo oidores.",
    keyVerse: "1:22",
  },
  "1-pedro": {
    theme: "la esperanza viva en medio del sufrimiento",
    intro:
      "Pedro escribe a cristianos que sufrían por su fe y les recuerda la esperanza viva que tienen por la resurrección de Jesucristo. Los llama a vivir en santidad como extranjeros en el mundo, a sujetarse con buena conducta y a padecer haciendo el bien, siguiendo el ejemplo de Cristo.",
    keyVerse: "1:3",
  },
  "2-pedro": {
    theme: "el crecimiento en la gracia frente a los falsos maestros",
    intro:
      "En su segunda carta, escrita poco antes de su muerte, Pedro anima a crecer en la gracia y el conocimiento de Jesucristo. Advierte contra los falsos maestros y los burladores que niegan la venida del Señor, y explica que Dios no tarda, sino que es paciente, no queriendo que ninguno perezca.",
    keyVerse: "3:9",
  },
  "1-juan": {
    theme: "la comunión con Dios, el amor y la seguridad de la salvación",
    intro:
      "Juan escribe a creyentes inquietos por falsos maestros que negaban que Jesús vino en carne. Enseña que Dios es luz y amor, que si confesamos nuestros pecados él es fiel para perdonarnos, y que el amor a los hermanos es señal de vida nueva. Escribe para que sepamos que tenemos vida eterna.",
    keyVerse: "1:9",
  },
  "2-juan": {
    theme: "andar en la verdad y en el amor",
    intro:
      "En esta breve carta, el anciano Juan escribe a «la señora elegida y a sus hijos», probablemente una iglesia local. Los anima a andar en la verdad y en el amor, guardando los mandamientos, y advierte que no reciban a los engañadores que niegan que Jesucristo vino en carne.",
    keyVerse: "1:6",
  },
  "3-juan": {
    theme: "la hospitalidad hacia los obreros del evangelio",
    intro:
      "Juan escribe a su amigo Gayo y lo elogia por andar en la verdad y recibir con hospitalidad a los hermanos que viajaban predicando el evangelio. En contraste, reprende a Diótrefes, que buscaba el primer lugar y rechazaba a los hermanos.",
    keyVerse: "1:4",
  },
  judas: {
    theme: "contender por la fe frente a los falsos maestros",
    intro:
      "Judas, hermano de Jacobo, pensaba escribir sobre la salvación, pero se vio obligado a exhortar a contender por la fe dada una vez a los santos. Advierte contra hombres impíos infiltrados en la iglesia y termina con una doxología al Dios que puede guardarnos sin caída.",
    keyVerse: "1:3",
  },
  apocalipsis: {
    theme: "la victoria de Cristo y la nueva creación",
    intro:
      "Apocalipsis es la revelación de Jesucristo que recibió el apóstol Juan en la isla de Patmos. Comienza con cartas a siete iglesias y sigue con visiones del trono de Dios, el Cordero, los juicios sobre el mal y la caída de Babilonia. Termina con la victoria de Cristo y los cielos nuevos y la tierra nueva, donde Dios enjugará toda lágrima.",
    keyVerse: "21:4",
  },
};
