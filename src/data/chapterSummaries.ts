/**
 * Editorial summaries for Bible chapter pages (/biblia/<book>/<chapter>/).
 * `keyVerse` is the RV1909 verse number the page highlights; it overrides the verse that articles cite most.
 * Keys are "bookSlug/chapter". Verse numbers are checked against RV1909 by scripts/audit-chapter-summaries.mjs.
 */
export type ChapterSummary = {
  /** 2–3 sentences: what happens or what the chapter teaches, in neutral Latin-American Spanish. */
  summary: string;
  keyVerse: number;
  /**
   * Exact RV1909 fragment of the key verse to display, when the full verse carries a psalm title
   * ("Salmo de David. Jehová es mi pastor…"). Must be a substring of the verse (audited).
   */
  quote?: string;
};

export const CHAPTER_SUMMARIES: Record<string, ChapterSummary> = {
  // --- Antiguo Testamento: historia ---
  "genesis/1": {
    summary:
      "Dios crea los cielos y la tierra por su palabra en seis días: la luz, el firmamento, la tierra seca, las plantas, los astros, los animales y, al final, al ser humano. El hombre y la mujer son hechos a imagen de Dios y reciben la tarea de llenar la tierra y cuidarla. Todo lo creado es declarado «bueno en gran manera».",
    keyVerse: 27,
  },
  "genesis/3": {
    summary:
      "La serpiente engaña a Eva, y ella y Adán comen del árbol que Dios había prohibido. El pecado trae vergüenza, culpa y separación de Dios, y la creación queda bajo maldición. Aun así, Dios busca al hombre, lo viste y promete que la simiente de la mujer herirá la cabeza de la serpiente, el primer anuncio del evangelio.",
    keyVerse: 15,
  },
  "exodo/14": {
    summary:
      "Faraón persigue a Israel hasta el mar Rojo y el pueblo, atrapado, clama con miedo. Moisés les manda estar quietos y ver la salvación de Jehová: Dios abre el mar, Israel pasa en seco y las aguas vuelven sobre el ejército egipcio. El pueblo teme a Jehová y cree en él y en Moisés su siervo.",
    keyVerse: 14,
  },
  "exodo/15": {
    summary:
      "Después de cruzar el mar Rojo, Moisés e Israel cantan a Jehová por su victoria sobre Faraón, y María, la profetisa, responde con panderos y danzas. Luego, en el desierto de Shur, las aguas amargas de Mara se vuelven dulces, y Dios se presenta como «Jehová tu Sanador». El capítulo termina con el descanso en Elim y sus doce fuentes.",
    keyVerse: 2,
  },
  "deuteronomio/7": {
    summary:
      "Moisés recuerda a Israel que es un pueblo santo, escogido por Jehová no por ser grande, sino porque Dios lo amó y guardó el juramento hecho a sus padres. Les advierte que no hagan alianzas con las naciones de Canaán ni sirvan a sus dioses. Dios es fiel y guarda su pacto y su misericordia por mil generaciones con los que le aman.",
    keyVerse: 9,
  },
  "deuteronomio/32": {
    summary:
      "Es el cántico de Moisés antes de morir: alaba a Dios como la Roca, perfecto y justo, y recuerda cómo cuidó de Israel como el águila que revolotea sobre sus polluelos. También denuncia la ingratitud del pueblo, que se volvió a dioses ajenos, y anuncia juicio y, al final, restauración. Dios ordena a Moisés subir al monte Nebo para ver la tierra prometida.",
    keyVerse: 4,
  },
  "josue/1": {
    summary:
      "Tras la muerte de Moisés, Dios llama a Josué para guiar a Israel a cruzar el Jordán y tomar la tierra prometida. Le promete estar con él como estuvo con Moisés y le manda ser fuerte y valiente, meditar en el libro de la ley de día y de noche y no apartarse de ella. El pueblo se compromete a obedecer a Josué.",
    keyVerse: 9,
  },
  "rut/1": {
    summary:
      "Por el hambre, Elimelec y Noemí se van de Belén a Moab, donde mueren Elimelec y sus dos hijos. Noemí decide volver y anima a sus nueras moabitas a quedarse, pero Rut se niega a dejarla y promete seguirla y servir a su Dios. Las dos llegan a Belén al comienzo de la siega de la cebada.",
    keyVerse: 16,
  },
  "1-samuel/1": {
    summary:
      "Ana, esposa de Elcana, sufre por no tener hijos y por las burlas de Penina. En el templo de Silo derrama su alma ante Jehová y promete dedicar a su hijo al Señor; el sacerdote Elí la bendice. Dios le concede a Samuel, y Ana cumple su voto llevándolo a servir en la casa de Jehová.",
    keyVerse: 27,
  },
  "2-reyes/18": {
    summary:
      "Ezequías comienza a reinar en Judá y hace lo recto: quita los lugares altos, destruye la serpiente de bronce que el pueblo adoraba y confía en Jehová como ningún otro rey. Mientras tanto, Asiria lleva cautivo al reino del norte. Senaquerib invade Judá y su general, el Rabsaces, se burla de Jerusalén y desafía al pueblo a no confiar en su Dios.",
    keyVerse: 5,
  },

  // --- Antiguo Testamento: Salmos ---
  "salmos/1": {
    summary:
      "El salmo que abre el libro contrasta dos caminos. Bienaventurado el que no sigue el consejo de los malos y se deleita en la ley de Jehová: es como un árbol plantado junto a corrientes de aguas. Los malos son como el tamo que arrebata el viento, porque Jehová conoce el camino de los justos.",
    keyVerse: 2,
  },
  "salmos/3": {
    summary:
      "David escribe este salmo cuando huía de su hijo Absalón. Aunque sus enemigos se multiplican y dicen que Dios no lo salvará, confía en Jehová como su escudo y el que levanta su cabeza. Por eso puede acostarse, dormir y despertar en paz, porque la salvación es de Jehová.",
    keyVerse: 5,
  },
  "salmos/4": {
    summary:
      "David clama a Dios en medio de la angustia y recuerda que Jehová oye a los que ha escogido. Exhorta a no pecar en el enojo y a confiar en Jehová. Termina con una confianza serena: Dios pone en su corazón más alegría que la abundancia de la cosecha, y por eso duerme en paz.",
    keyVerse: 8,
  },
  "salmos/16": {
    summary:
      "David declara que Jehová es la porción de su herencia y su único bien, y que se goza en los santos de la tierra. Bendice a Dios que le aconseja y tiene al Señor siempre delante. Confía en que Dios no dejará su alma en el sepulcro, palabras que el Nuevo Testamento aplica a la resurrección de Cristo (Hechos 2:25–31).",
    keyVerse: 11,
  },
  "salmos/18": {
    summary:
      "Es el cántico de David el día que Dios lo libró de sus enemigos y de Saúl. Describe a Jehová como su roca, su castillo y su libertador, que desciende con poder desde los cielos para rescatarlo. David alaba a Dios, que lo fortalece para la batalla y muestra misericordia a su ungido.",
    keyVerse: 2,
  },
  "salmos/23": {
    summary:
      "David describe a Jehová como su pastor: lo hace descansar en delicados pastos, lo guía por sendas de justicia y lo acompaña aun en el valle de sombra de muerte. Por eso no teme mal alguno. El salmo termina con la imagen de una mesa preparada y la certeza de morar en la casa de Jehová para siempre.",
    keyVerse: 1,
    quote: "Jehová es mi pastor; nada me faltará.",
  },
  "salmos/27": {
    summary:
      "David confiesa que Jehová es su luz y su salvación, y por eso no teme aunque un ejército acampe contra él. Su mayor deseo es habitar en la casa de Jehová y contemplar su hermosura. Aunque su padre y su madre lo dejaran, Dios lo recogerá; termina animando a esperar en Jehová con valor.",
    keyVerse: 1,
    quote: "Jehová es mi luz y mi salvación: ¿de quién temeré? Jehová es la fortaleza de mi vida: ¿de quién he de atemorizarme?",
  },
  "salmos/28": {
    summary:
      "David clama a Jehová, su roca, para que no calle ante su ruego ni lo trate como a los malos que hablan paz pero traman maldad. Luego bendice a Dios porque oyó su súplica. Jehová es su fortaleza y su escudo, y le pide que salve y pastoree a su pueblo para siempre.",
    keyVerse: 7,
  },
  "salmos/30": {
    summary:
      "David alaba a Jehová, que lo sacó del sepulcro y no dejó que sus enemigos se alegraran de él. Reconoce que en su prosperidad se sintió seguro, pero cuando Dios escondió su rostro se turbó y clamó. Dios cambió su lamento en baile: por un momento será su ira, pero su favor dura toda la vida.",
    keyVerse: 5,
  },
  "salmos/32": {
    summary:
      "David celebra la dicha del perdón: bienaventurado aquel cuya transgresión ha sido perdonada. Mientras calló su pecado, sus huesos se envejecieron; cuando lo confesó, Dios lo perdonó. Dios promete enseñar y guiar al que confía en él, y la misericordia rodea al que espera en Jehová.",
    keyVerse: 1,
    quote: "Bienaventurado aquel cuyas iniquidades son perdonadas, y borrados sus pecados.",
  },
  "salmos/33": {
    summary:
      "Es un llamado a cantar a Jehová con cántico nuevo, porque su palabra es recta y por ella fueron hechos los cielos. Dios frustra los planes de las naciones, pero su consejo permanece para siempre. Bienaventurada la nación cuyo Dios es Jehová; el caballo no salva, pero los ojos de Dios están sobre los que esperan en su misericordia.",
    keyVerse: 12,
  },
  "salmos/37": {
    summary:
      "David aconseja no impacientarse por la prosperidad de los malos, porque como la hierba pronto serán cortados. Invita a confiar en Jehová, hacer el bien, deleitarse en él y encomendarle el camino. Los mansos heredarán la tierra, y David afirma que nunca ha visto al justo desamparado.",
    keyVerse: 5,
  },
  "salmos/42": {
    summary:
      "Un hijo de Coré, lejos del templo, tiene sed de Dios como el ciervo de las corrientes de agua. Recuerda con dolor cuando iba con la multitud a la casa de Dios, mientras otros le preguntan dónde está su Dios. Dialoga con su propia alma abatida y la anima a esperar en Dios, porque aún ha de alabarle.",
    keyVerse: 1,
    quote: "Como el ciervo brama por las corrientes de las aguas, así clama por ti, oh Dios, el alma mía.",
  },
  "salmos/43": {
    summary:
      "Continúa el lamento del Salmo 42: el salmista pide a Dios que defienda su causa contra gente impía y engañosa. Ruega que Dios envíe su luz y su verdad para que lo guíen de regreso a su santo monte y a su altar. Termina con el mismo estribillo: espera en Dios, porque aún ha de alabarle.",
    keyVerse: 3,
  },
  "salmos/46": {
    summary:
      "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones; por eso no temeremos aunque la tierra tiemble y los montes caigan al mar. Un río alegra la ciudad de Dios, porque él está en medio de ella. El salmo termina con el llamado de Dios: «Estad quietos, y conoced que yo soy Dios».",
    keyVerse: 1,
    quote: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.",
  },
  "salmos/61": {
    summary:
      "Desde el cabo de la tierra, con el corazón desmayado, David pide a Dios que lo lleve a la roca más alta que él. Dios ha sido su refugio y torre fuerte, y desea habitar en su tabernáculo y refugiarse bajo sus alas. Pide larga vida para el rey y promete cantar al nombre de Dios cada día.",
    keyVerse: 2,
  },
  "salmos/91": {
    summary:
      "El que habita al abrigo del Altísimo descansa bajo la sombra del Omnipotente. El salmo describe la protección de Dios frente al temor de la noche, la pestilencia y los peligros, y su cuidado mediante sus ángeles. Termina con la promesa de Dios para quien le ama: lo librará, estará con él en la angustia y le mostrará su salvación.",
    keyVerse: 1,
  },
  "salmos/127": {
    summary:
      "Este cántico gradual, dedicado a Salomón, enseña que si Jehová no edifica la casa ni guarda la ciudad, todo el esfuerzo humano es en vano. Es inútil madrugar y trasnochar con afán, porque Dios da el sueño a sus amados. Los hijos son herencia y bendición de Jehová, como saetas en la mano del valiente.",
    keyVerse: 1,
    quote: "Si Jehová no edificare la casa, en vano trabajan los que la edifican: si Jehová no guardare la ciudad, en vano vela la guarda.",
  },

  // --- Antiguo Testamento: sabiduría y profetas ---
  "proverbios/1": {
    summary:
      "Salomón explica el propósito del libro: dar sabiduría, instrucción y prudencia al joven y al sabio. Establece el fundamento: el temor de Jehová es el principio de la sabiduría. Advierte contra la presión de los malos que buscan ganancia violenta, y presenta a la Sabiduría clamando en las calles a los que la desprecian.",
    keyVerse: 7,
  },
  "proverbios/3": {
    summary:
      "Un padre aconseja a su hijo que no olvide su ley, que guarde la misericordia y la verdad, y que confíe en Jehová de todo corazón en vez de apoyarse en su propia prudencia. Lo anima a honrar a Dios con sus bienes y a no despreciar su corrección. La sabiduría vale más que la plata y el oro, y trae paz y seguridad.",
    keyVerse: 5,
  },
  "proverbios/31": {
    summary:
      "El rey Lemuel recuerda los consejos de su madre: no entregarse al vino y defender la causa del pobre. Luego viene el poema acróstico de la mujer virtuosa: trabajadora, sabia, generosa con el necesitado y digna de la confianza de su esposo. Su valor no está en la gracia ni la hermosura, sino en el temor de Jehová.",
    keyVerse: 30,
  },
  "eclesiastes/3": {
    summary:
      "El Predicador afirma que todo tiene su tiempo bajo el cielo: tiempo de nacer y de morir, de llorar y de reír, de callar y de hablar. Dios hizo todo hermoso en su tiempo y puso eternidad en el corazón humano, aunque no podamos entender toda su obra. Lo bueno es alegrarse, hacer el bien y disfrutar del trabajo como don de Dios.",
    keyVerse: 1,
  },
  "isaias/53": {
    summary:
      "Isaías describe al Siervo de Jehová: despreciado, varón de dolores, que llevó nuestras enfermedades y fue herido por nuestras rebeliones. Como cordero fue llevado al matadero sin abrir su boca, y Jehová cargó en él el pecado de todos. Después de su aflicción verá luz y justificará a muchos. El Nuevo Testamento lo aplica a Jesucristo (Hechos 8:32–35).",
    keyVerse: 5,
  },
  "jeremias/51": {
    summary:
      "Es la última parte del juicio de Jeremías contra Babilonia, la gran potencia que destruyó Jerusalén. Dios anuncia que la levantará contra ella a los medos y que su caída será repentina, y llama a su pueblo a salir de en medio de ella. Jeremías envía la profecía escrita con Seraías para leerla en Babilonia y luego hundirla en el Éufrates como señal.",
    keyVerse: 6,
  },
  "miqueas/4": {
    summary:
      "Miqueas anuncia que en los postreros días el monte de la casa de Jehová será exaltado y las naciones subirán a aprender sus caminos. Las espadas se volverán azadones y cada uno se sentará bajo su vid sin temor. Dios promete reunir a los dispersos y redimir a Sion de la mano de sus enemigos, aunque antes deba ir a Babilonia.",
    keyVerse: 2,
  },

  // --- Nuevo Testamento: Evangelios ---
  "mateo/4": {
    summary:
      "Jesús es llevado al desierto, ayuna cuarenta días y es tentado por el diablo; responde cada tentación con la Escritura: «Escrito está». Luego comienza a predicar en Galilea el arrepentimiento, porque el reino de los cielos se ha acercado. Llama a Pedro, Andrés, Jacobo y Juan, y sana a muchos enfermos.",
    keyVerse: 4,
  },
  "mateo/6": {
    summary:
      "En el Sermón del Monte, Jesús enseña a dar, orar y ayunar en secreto y no para ser vistos. Enseña el Padre Nuestro y la necesidad de perdonar. Llama a hacer tesoros en el cielo y a no afanarse por la comida ni el vestido: el Padre cuida de las aves y los lirios, así que buscad primero su reino y su justicia.",
    keyVerse: 33,
  },
  "mateo/25": {
    summary:
      "Jesús enseña sobre su regreso con tres cuadros: las diez vírgenes, de las que solo las prudentes estaban preparadas; los talentos, donde cada siervo da cuentas de lo que recibió; y el juicio de las naciones. El Hijo del hombre separará a las ovejas de los cabritos, y lo que hacemos a los más pequeños de sus hermanos se lo hacemos a él.",
    keyVerse: 40,
  },
  "lucas/2": {
    summary:
      "Por el censo de César Augusto, José y María van a Belén, donde nace Jesús y es acostado en un pesebre. Un ángel anuncia a los pastores las nuevas de gran gozo, y una multitud celestial alaba a Dios. Jesús es presentado en el templo, donde Simeón y Ana lo reconocen; a los doce años lo hallan entre los doctores de la ley.",
    keyVerse: 11,
  },
  "lucas/10": {
    summary:
      "Jesús envía a setenta discípulos a anunciar el reino y se alegra cuando vuelven. Un intérprete de la ley pregunta quién es su prójimo, y Jesús responde con la parábola del buen samaritano, que muestra misericordia al herido. Al final, en casa de Marta y María, enseña que escuchar su palabra es la buena parte.",
    keyVerse: 27,
  },
  "juan/3": {
    summary:
      "Nicodemo, un fariseo, visita a Jesús de noche, y Jesús le enseña que es necesario nacer de nuevo, del agua y del Espíritu, para ver el reino de Dios. Explica que el Hijo del hombre será levantado como la serpiente en el desierto, porque Dios amó tanto al mundo que dio a su Hijo. Juan el Bautista dice: «A él conviene crecer, mas a mí menguar».",
    keyVerse: 16,
  },
  "juan/14": {
    summary:
      "En la última cena, Jesús consuela a sus discípulos: va a preparar lugar para ellos en la casa de su Padre y volverá por ellos. A la pregunta de Tomás responde: «Yo soy el camino, y la verdad, y la vida». Promete enviar al Consolador, el Espíritu Santo, y les deja su paz, una paz que el mundo no puede dar.",
    keyVerse: 6,
  },

  // --- Nuevo Testamento: cartas ---
  "romanos/6": {
    summary:
      "Pablo responde a la pregunta de si debemos seguir pecando para que abunde la gracia: de ninguna manera. Por el bautismo fuimos unidos a Cristo en su muerte y resurrección, para andar en vida nueva. Ya no somos esclavos del pecado, sino siervos de la justicia, porque la paga del pecado es muerte, pero la dádiva de Dios es vida eterna.",
    keyVerse: 23,
  },
  "romanos/8": {
    summary:
      "No hay condenación para los que están en Cristo Jesús, porque el Espíritu nos libra de la ley del pecado y de la muerte. El Espíritu nos hace hijos de Dios, nos ayuda en nuestra debilidad e intercede por nosotros. Todas las cosas ayudan a bien a los que aman a Dios, y nada nos podrá separar del amor de Dios en Cristo.",
    keyVerse: 28,
  },
  "romanos/12": {
    summary:
      "Por las misericordias de Dios, Pablo ruega presentar nuestros cuerpos en sacrificio vivo y no conformarnos a este siglo, sino transformarnos por la renovación del entendimiento. La iglesia es un cuerpo con muchos miembros y dones diferentes. El amor debe ser sin fingimiento: bendecir a los que persiguen y vencer con el bien el mal.",
    keyVerse: 2,
  },
  "1-corintios/3": {
    summary:
      "Pablo reprende a los corintios por sus celos y divisiones, pues unos dicen ser de Pablo y otros de Apolos. Explica que los siervos solo plantan y riegan, pero Dios da el crecimiento, y que el único fundamento es Jesucristo. La iglesia es templo de Dios y el Espíritu de Dios mora en ella.",
    keyVerse: 11,
  },
  "1-corintios/12": {
    summary:
      "Pablo enseña sobre los dones espirituales: hay diversidad de dones, pero un mismo Espíritu, que los reparte a cada uno para provecho común. Compara la iglesia con un cuerpo: muchos miembros con funciones distintas, todos necesarios. Si un miembro padece, todos padecen con él; y prepara el camino para el amor del capítulo 13.",
    keyVerse: 27,
  },
  "1-corintios/13": {
    summary:
      "Es el gran capítulo del amor (la caridad en la Reina-Valera 1909). Sin amor, el hablar lenguas, la profecía, la fe y aun dar todos los bienes no sirven de nada. El amor es sufrido, benigno, no tiene envidia ni busca lo suyo, todo lo soporta y nunca deja de ser; de la fe, la esperanza y el amor, el mayor es el amor.",
    keyVerse: 13,
  },
  "efesios/2": {
    summary:
      "Pablo recuerda que estábamos muertos en delitos y pecados, pero Dios, rico en misericordia, nos dio vida juntamente con Cristo. Somos salvos por gracia mediante la fe, no por obras, y creados para buenas obras. Cristo derribó la pared de separación entre judíos y gentiles, y ahora formamos un solo pueblo y un templo santo.",
    keyVerse: 8,
  },
  "filipenses/3": {
    summary:
      "Pablo advierte contra confiar en la carne y repasa sus credenciales religiosas, que ahora tiene por pérdida comparadas con conocer a Cristo. No busca su propia justicia por la ley, sino la que viene por la fe. Sin haberlo alcanzado todo, prosigue a la meta, porque nuestra ciudadanía está en los cielos.",
    keyVerse: 14,
  },

  // --- Nuevo Testamento: Apocalipsis ---
  "apocalipsis/22": {
    summary:
      "El último capítulo de la Biblia muestra el río de agua de vida que sale del trono de Dios y del Cordero, y el árbol de la vida para sanidad de las naciones. Ya no habrá maldición y los siervos de Dios verán su rostro. Jesús promete: «He aquí, vengo presto», y la Biblia termina con el clamor «Amén, sea así. Ven, Señor Jesús».",
    keyVerse: 20,
  },
};
