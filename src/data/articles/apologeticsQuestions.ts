import type { ProtestantArticle } from "../articleTypes";

/**
 * Answers to the most searched faith questions on Google
 * (suffering, God's existence, the deity of Christ, Bible reliability, what the Bible is).
 * Scripture quotations: Reina-Valera 1909 (public domain).
 */

const WEB_SOURCE = {
  label: "Reina-Valera 1909 (dominio público) — eBible.org",
  url: "https://ebible.org/find/details.php?id=spaRV1909",
};

export const apologeticsQuestionArticles: ProtestantArticle[] = [
  {
    pillar: "vida-cristiana",
    slug: "por-que-dios-permite-el-sufrimiento",
    title: "¿Por qué Dios permite el sufrimiento? Una respuesta cristiana",
    description:
      "¿Por qué Dios permite el sufrimiento y el mal? Una respuesta protestante clara: el libre albedrío, un mundo caído, Job, el lamento, la cruz y la esperanza de un mundo sin lágrimas.",
    keywords:
      "por qué Dios permite el sufrimiento, el problema del mal cristianismo, por qué Dios permite que pasen cosas malas, dónde está Dios en el sufrimiento",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía que responde la pregunta más buscada acerca de Dios.",
    readMinutes: 10,
    faq: [
      {
        q: "Si Dios es bueno y todopoderoso, ¿por qué existe el sufrimiento?",
        a: "Los cristianos responden que Dios creó un mundo con verdadera libertad moral, que la rebelión de la humanidad trajo a él el mal y la muerte, y que Dios está obrando ahora para derrotar el mal por completo por medio de Jesucristo. La Escritura no explica cada caso individual, pero muestra que el sufrimiento no es el final de la historia.",
      },
      {
        q: "¿Es el sufrimiento un castigo por mi pecado?",
        a: "No necesariamente. Jesús rechazó la idea de que un hombre hubiera nacido ciego por su propio pecado o el de sus padres (Juan 9:1–3). Parte del sufrimiento es consecuencia de malas decisiones, pero gran parte forma parte de vivir en un mundo quebrantado.",
      },
      {
        q: "¿Siente Dios nuestro dolor?",
        a: "Sí. «Y lloró Jesús» ante la tumba de su amigo (Juan 11:35), y Hebreos 4:15 dice que él se puede compadecer de nuestras flaquezas. En Cristo, Dios entró en el sufrimiento en lugar de observarlo desde lejos.",
      },
      {
        q: "¿Está mal enojarme con Dios cuando sufro?",
        a: "La Biblia incluye muchas oraciones de queja, llamadas lamentos, como el Salmo 13 y gran parte de Job. Dios invita a orar con honestidad. Llevarle tu enojo es un acto de fe, no un rechazo de ella.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Stanford Encyclopedia of Philosophy — El problema del mal",
        url: "https://plato.stanford.edu/entries/evil/",
      },
      {
        label: "Catecismo de Heidelberg (preguntas 1, 26–28) — consuelo y providencia",
        url: "https://www.crcna.org/welcome/beliefs/confessions/heidelberg-catechism",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "«¿Por qué Dios permite el sufrimiento?» aparece en el primer lugar, o muy cerca, de casi todas las listas de preguntas más buscadas acerca de Dios. No es solo un acertijo de filósofos. La gente la escribe después de un diagnóstico, de un aborto espontáneo, de un tiroteo en las noticias o de una llamada en medio de la noche. Toda respuesta honesta tiene que funcionar en dos niveles: la mente, que quiere que la pregunta tenga sentido, y el corazón, que quiere saber si Dios sigue ahí. El cristianismo no ofrece una fórmula que haga desaparecer el dolor, pero sí ofrece algo que ninguna otra cosmovisión ofrece de la misma manera: un Dios que responde al sufrimiento entrando en él.",
      },
      {
        type: "h2",
        text: "La pregunta planteada con claridad",
      },
      {
        type: "p",
        text: "Los filósofos lo llaman el problema del mal. Si Dios es todopoderoso, podría detener el sufrimiento. Si Dios es completamente bueno, querría detenerlo. Sin embargo, el sufrimiento existe. Por lo tanto, según el argumento, o Dios no es todopoderoso, o no es completamente bueno, o no existe. La pregunta merece respeto. Muchos creyentes se la han hecho, y la Escritura nunca nos dice que dejemos de preguntar. De hecho, libros enteros de la Biblia, como Job y Habacuc, giran en torno a ella.",
      },
      {
        type: "h2",
        text: "Parte de la respuesta: un mundo con libertad real",
      },
      {
        type: "p",
        text: "Dios hizo a los seres humanos a su imagen, capaces de amarlo a él y de amarse unos a otros. El amor forzado no es amor, así que Dios dio una verdadera libertad moral. Génesis 3 relata cómo la humanidad usó esa libertad para rechazar a Dios, y Romanos 5:12 explica que el pecado entró en el mundo por un hombre, y por el pecado la muerte. Gran parte de la miseria humana, desde la guerra y el abuso hasta la codicia y el abandono, brota directamente de decisiones humanas. Dios solo podría impedir cada acto malo quitando la libertad que hace posible el amor.",
      },
      {
        type: "p",
        text: "El filósofo cristiano Alvin Plantinga desarrolló esta idea en lo que se conoce como la defensa del libre albedrío. Su objetivo es modesto: muestra que no hay contradicción lógica entre un Dios bueno y todopoderoso y un mundo donde existe el mal. Hoy muchos filósofos, incluidos algunos que no son cristianos, consideran que esta defensa respondió a la versión estrictamente lógica del problema del mal.",
      },
      {
        type: "h2",
        text: "Una creación quebrantada, no solo personas quebrantadas",
      },
      {
        type: "p",
        text: "El libre albedrío no explica el cáncer, los terremotos ni las enfermedades infantiles. La Escritura también habla de esto. Cuando la humanidad cayó, la creación misma fue afectada. Romanos 8:20–22 dice que «las criaturas sujetas fueron a vanidad» y que «todas las criaturas gimen a una, y a una están de parto hasta ahora», esperando ser libradas. El mundo no es como debería ser. El sufrimiento natural es un síntoma de un cosmos desajustado, no una prueba de que Dios haya diseñado el dolor como meta.",
      },
      {
        type: "h2",
        text: "Lo que la Biblia no dice",
      },
      {
        type: "ul",
        items: [
          "No dice que toda tragedia sea un castigo por un pecado específico; Jesús rechazó esa idea en Juan 9 y Lucas 13.",
          "No dice que el sufrimiento sea una ilusión ni que una fe fuerte haga desaparecer el dolor.",
          "No dice que siempre sabremos por qué ocurrió un hecho en particular.",
          "No dice que Dios sea indiferente; los profetas y los salmos están llenos de su dolor ante el mal.",
        ],
      },
      {
        type: "h2",
        text: "Job: cuando la explicación no llega",
      },
      {
        type: "p",
        text: "Job pierde a sus hijos, sus riquezas y su salud. Sus amigos insisten en que debe haber pecado. Job insiste en que no y exige una respuesta de Dios. Cuando Dios por fin habla en los capítulos 38–41, no explica la conversación celestial que los lectores vieron en el capítulo 1. En cambio, le muestra a Job la inmensidad de la creación y le pregunta: «¿Dónde estabas cuando yo fundaba la tierra?». Job no queda aplastado por esto; queda consolado. Aprende que Dios es mucho más grande que sus preguntas, y que un Dios lo bastante grande para ser culpado también es lo bastante grande para que confiemos en él. Y Dios declara que las quejas honestas de Job fueron más rectas que la teología ordenadita de sus amigos (Job 42:7).",
      },
      {
        type: "h2",
        text: "La cruz: la respuesta de Dios es una persona",
      },
      {
        type: "p",
        text: "La afirmación cristiana central no es que Dios explica el sufrimiento desde arriba, sino que descendió a él. Jesús nació en la pobreza, fue refugiado, fue traicionado por un amigo, torturado y ejecutado. Ante la tumba de su amigo Lázaro, «lloró Jesús» (Juan 11:35), aunque estaba a punto de resucitarlo. En la cruz oró con las palabras del Salmo 22: «Dios mío, Dios mío, ¿por qué me has desamparado?». Cualquiera que sea el sufrimiento que enfrentes, no puedes decir que Dios no lo entiende.",
      },
      {
        type: "p",
        text: "La cruz también muestra cómo Dios puede sacar bien del peor mal. José dijo a los hermanos que lo vendieron como esclavo: «Vosotros pensasteis mal sobre mí, mas Dios lo encaminó a bien, para hacer lo que vemos hoy, para mantener en vida a mucho pueblo» (Génesis 50:20). En el Calvario, la mayor injusticia de la historia se convirtió en el medio de perdón para el mundo. Eso no hace bueno al mal. Muestra que el mal no tiene la última palabra.",
      },
      {
        type: "h2",
        text: "El final de la historia",
      },
      {
        type: "p",
        text: "La esperanza cristiana mira hacia adelante. Pablo, que fue azotado, naufragó y estuvo preso, escribió: «lo que en este tiempo se padece, no es de comparar con la gloria venidera que en nosotros ha de ser manifestada» (Romanos 8:18). Apocalipsis 21:4 promete una creación renovada donde «limpiará Dios toda lágrima de los ojos de ellos; y la muerte no será más; y no habrá más llanto, ni clamor, ni dolor». La resurrección de Jesús es la garantía de que esta promesa es real, no una ilusión.",
      },
      {
        type: "h2",
        text: "Vivir con el sufrimiento ahora",
      },
      {
        type: "ul",
        items: [
          "Ora con honestidad. Los salmos de lamento, como el Salmo 13 («¿Hasta cuándo, Jehová?»), dan palabras al enojo y al dolor.",
          "No sufras a solas. Pide a tu iglesia ayuda práctica y oración, y acéptala.",
          "Aférrate a lo que es claro: «Cercano está Jehová a los quebrantados de corazón» (Salmo 34:18).",
          "Busca apoyo profesional cuando el duelo o el trauma te abrumen; es un regalo, no una falta de fe.",
          "Busca maneras de consolar a otros con la consolación que recibes (2 Corintios 1:3–4).",
        ],
      },
      {
        type: "p",
        text: "Para tener Escritura que leer en los días difíciles, consulta nuestros versículos de la Biblia para el duelo y la guía para hacer crecer la fe en temporadas difíciles.",
      },
      {
        type: "h2",
        text: "Una oración en medio del sufrimiento",
      },
      {
        type: "p",
        text: "Dios, no entiendo lo que está pasando, y me duele. Tú conoces mis preguntas, y te las traigo en lugar de esconderlas. Gracias porque Jesús lloró, sufrió y murió, así que no estoy solo en esto. Sostenme cuando yo no pueda sostenerme. Saca bien de lo que es malo, y mantén mis ojos en el día en que enjugarás toda lágrima. Por Jesucristo, resucitado de entre los muertos, amén.",
      },
    ],
  },
  {
    pillar: "estudio-biblico",
    slug: "existe-dios",
    title: "¿Existe Dios? Evidencias y razones para creer",
    description:
      "¿Existe Dios? Los principales argumentos a favor de Dios —el comienzo del universo, el ajuste fino, la moral y la resurrección de Jesús— explicados con claridad desde una perspectiva cristiana.",
    keywords:
      "existe Dios, Dios es real, argumentos de la existencia de Dios, pruebas de que Dios existe",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía sobre los argumentos clásicos de la existencia de Dios.",
    readMinutes: 10,
    faq: [
      {
        q: "¿Se puede demostrar que Dios existe?",
        a: "No de la manera en que se demuestra una ecuación matemática. Pero los cristianos señalan razones sólidas que hacen que creer en Dios sea más razonable que no creer: la existencia y el comienzo del universo, su ajuste fino para la vida, la moral objetiva y la evidencia histórica de la resurrección de Jesús.",
      },
      {
        q: "¿Qué dice la Biblia sobre la existencia de Dios?",
        a: "La Biblia da por sentado que Dios existe y dice que la creación misma lo revela: «su eterna potencia y divinidad, se echan de ver desde la creación del mundo, siendo entendidas por las cosas que son hechas» (Romanos 1:20).",
      },
      {
        q: "Si Dios existe, ¿quién creó a Dios?",
        a: "Los argumentos dicen que todo lo que comienza a existir tiene una causa. Dios, por definición, es eterno y no comenzó a existir, así que no necesita una causa. La pregunta solo se aplica a lo que tiene un principio.",
      },
      {
        q: "¿La ciencia refuta a Dios?",
        a: "No. La ciencia estudia cómo funciona el mundo natural. Muchos fundadores de la ciencia moderna, como Johannes Kepler, Robert Boyle e Isaac Newton, creían que Dios hizo un mundo ordenado que podía estudiarse.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Stanford Encyclopedia of Philosophy — El argumento cosmológico",
        url: "https://plato.stanford.edu/entries/cosmological-argument/",
      },
      {
        label: "Stanford Encyclopedia of Philosophy — Argumentos teleológicos de la existencia de Dios",
        url: "https://plato.stanford.edu/entries/teleological-arguments/",
      },
      {
        label: "Stanford Encyclopedia of Philosophy — Argumentos morales de la existencia de Dios",
        url: "https://plato.stanford.edu/entries/moral-arguments-god/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "«¿Existe Dios?» y «¿Dios es real?» están entre las preguntas más buscadas en internet. Algunas personas preguntan porque dejaron de creer. Otras, porque nunca creyeron y empiezan a preguntarse. Los propios cristianos se lo preguntan en largas temporadas en que Dios parece guardar silencio. La pregunta merece tomarse en serio, y la fe cristiana nunca ha pedido a nadie que crea sin razones. Esta guía resume las principales líneas de evidencia en lenguaje sencillo y luego explica por qué, para los cristianos, la respuesta más fuerte es una persona y no un argumento.",
      },
      {
        type: "h2",
        text: "Qué quieren decir los cristianos con «Dios»",
      },
      {
        type: "p",
        text: "Antes de sopesar la evidencia, conviene definir el término. Los cristianos no se refieren a un ser poderoso dentro del universo, como un superhéroe o una figura mitológica. Se refieren al Creador eterno y personal que existe fuera del tiempo y del espacio, que dio existencia a todo lo demás y que es perfectamente bueno. Hebreos 11:6 dice que «es menester que el que a Dios se allega, crea que le hay, y que es galardonador de los que le buscan». Esa última frase importa: la Escritura presenta a Dios no como una hipótesis que se prueba en un laboratorio, sino como alguien a quien se puede buscar y hallar.",
      },
      {
        type: "h2",
        text: "1. ¿Por qué existe algo en lugar de nada?",
      },
      {
        type: "p",
        text: "El argumento cosmológico parte de la existencia misma. Todo lo que observamos depende de otra cosa para existir. Una cadena de cosas dependientes no puede explicarse a sí misma indefinidamente; debe haber algo que exista necesariamente, sin tomar prestada su existencia de nada más. Tomás de Aquino presentó este argumento en el siglo XIII. Una versión moderna, a menudo llamada argumento kalam, añade la evidencia de que el universo tuvo un comienzo. La cosmología estándar del big bang indica que el espacio, el tiempo y la materia comenzaron a existir hace un tiempo finito. Todo lo que comienza a existir tiene una causa, así que el universo tiene una causa que está más allá del espacio, el tiempo y la materia. Esa descripción encaja notablemente con el Dios de Génesis 1:1: «En el principio crió Dios los cielos y la tierra».",
      },
      {
        type: "h2",
        text: "2. Un universo ajustado para la vida",
      },
      {
        type: "p",
        text: "Los físicos han descubierto que varias constantes fundamentales, como la fuerza de la gravedad y la constante cosmológica, se encuentran dentro de rangos extremadamente estrechos que permiten la vida. Si fueran ligeramente distintas, no existirían las estrellas, los planetas ni la química misma. Algunos científicos responden proponiendo una enorme cantidad de universos no observados. Los cristianos sostienen que una mente detrás del universo es una explicación más sencilla y natural. Mucho antes de la física moderna, el Salmo 19:1 decía: «Los cielos cuentan la gloria de Dios, y la expansión denuncia la obra de sus manos».",
      },
      {
        type: "h2",
        text: "3. La realidad del bien y del mal",
      },
      {
        type: "p",
        text: "Casi todo el mundo cree que algunas cosas están realmente mal, no solo que son impopulares: torturar niños por diversión, por ejemplo. El argumento moral pregunta de dónde provienen esos deberes morales objetivos. Si los seres humanos son solo el producto de procesos ciegos, la moral parece un instinto útil más que una obligación real. Si existe un Dios perfectamente bueno, nuestro sentido del deber moral tiene sentido como reflejo de su carácter. C. S. Lewis hizo famoso este argumento en Mero cristianismo. Pablo dice algo parecido en Romanos 2:15, donde afirma que las personas muestran «la obra de la ley escrita en sus corazones, dando testimonio juntamente sus conciencias».",
      },
      {
        type: "h2",
        text: "4. El anhelo de sentido y de eternidad",
      },
      {
        type: "p",
        text: "Los seres humanos tienen hambre de sentido, belleza, justicia y amor duradero, de maneras que parecen apuntar más allá de esta vida. Eclesiastés 3:11 dice que Dios «todo lo hizo hermoso en su tiempo» y puso en el corazón del hombre un anhelo que lo sobrepasa (muchas traducciones dicen «eternidad»). No es una prueba formal, pero es una pista. Agustín lo expresó así en sus Confesiones: nuestro corazón está inquieto hasta que descansa en Dios. Juan Calvino habló de un «sentido de la divinidad» grabado en cada persona. Muchos filósofos modernos, como Alvin Plantinga, han argumentado que creer en Dios puede ser racional aun sin pasar primero por argumentos formales, de manera parecida a como confiamos en nuestra memoria o en la existencia de otras mentes.",
      },
      {
        type: "h2",
        text: "5. Jesús de Nazaret",
      },
      {
        type: "p",
        text: "Para los cristianos, la evidencia más decisiva no es abstracta. Es histórica. El cristianismo afirma que Dios se dio a conocer en una persona que vivió en la Palestina del siglo I. Casi todos los historiadores, creyentes y escépticos, aceptan que Jesús existió, que fue crucificado bajo Poncio Pilato y que sus seguidores pronto afirmaron haberlo visto vivo otra vez. Pablo enumera a esos testigos en 1 Corintios 15:3–8, un resumen que los eruditos fechan pocos años después de la crucifixión. Si Jesús resucitó de entre los muertos, entonces Dios existe y ha hablado. Nuestra guía sobre si Jesús es Dios examina sus afirmaciones con más detalle.",
      },
      {
        type: "h2",
        text: "Objeciones comunes en breve",
      },
      {
        type: "ul",
        items: [
          "«¿Quién hizo a Dios?»: solo lo que comienza a existir necesita una causa; el Dios eterno no tuvo comienzo.",
          "«La ciencia lo explica todo»: la ciencia explica procesos dentro de la naturaleza, no por qué existe la naturaleza ni por qué sigue leyes.",
          "«Hay demasiado sufrimiento»: un desafío serio, que respondemos en nuestra guía sobre por qué Dios permite el sufrimiento.",
          "«La religión es solo una ilusión»: eso corta en ambas direcciones; la incredulidad también puede ser lo que alguien desea que sea verdad. La pregunta es qué respalda la evidencia.",
        ],
      },
      {
        type: "h2",
        text: "Buscar a Dios con honestidad",
      },
      {
        type: "p",
        text: "En Atenas, Pablo dijo a una multitud de filósofos que Dios hizo las naciones «para que buscasen a Dios, si en alguna manera, palpando, le hallen; aunque cierto no está lejos de cada uno de nosotros» (Hechos 17:27). Si tienes dudas, lee uno de los Evangelios, como el Evangelio de Juan, de principio a fin. Pídele a Dios, si está ahí, que se te muestre. Habla con un cristiano de confianza o visita una iglesia donde se enseñe la Biblia. El cristianismo invita a investigar.",
      },
      {
        type: "h2",
        text: "La oración de quien busca",
      },
      {
        type: "p",
        text: "Dios, si eres real, quiero conocerte. Tengo preguntas y dudas, y te las traigo con honestidad. Muéstrame la verdad acerca de ti y dame el valor de seguirla adondequiera que me lleve. Si Jesús es quien dijo ser, ayúdame a verlo con claridad. Amén.",
      },
    ],
  },
  {
    pillar: "estudio-biblico",
    slug: "es-jesus-dios",
    title: "¿Es Jesús Dios? Lo que enseñan la Biblia y la Iglesia",
    description:
      "¿Es Jesús Dios? Lo que Jesús afirmó, lo que escribieron los apóstoles, Juan 1 y Juan 20, el Credo Niceno y Calcedonia, y por qué la deidad de Cristo importa para la salvación.",
    keywords:
      "Jesús es Dios, Jesús dijo que era Dios, la deidad de Cristo, Jesús es Dios o el Hijo de Dios",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía sobre la deidad de Cristo en la Escritura y en los credos históricos.",
    readMinutes: 10,
    faq: [
      {
        q: "¿Dijo Jesús alguna vez «Yo soy Dios»?",
        a: "No con esas palabras exactas, pero hizo la misma afirmación de maneras que sus oyentes entendieron: perdonando pecados, aceptando adoración, diciendo «Antes que Abraham fuese, yo soy» (Juan 8:58) y «Yo y el Padre una cosa somos» (Juan 10:30). Sus opositores intentaron apedrearlo por blasfemia porque entendieron que se declaraba igual a Dios.",
      },
      {
        q: "Si Jesús es Dios, ¿a quién oraba?",
        a: "Los cristianos creen en un solo Dios en tres personas: Padre, Hijo y Espíritu Santo. Cuando el Hijo se hizo hombre, oró al Padre como verdadero hombre, sin dejar de ser Dios. La oración muestra la relación real entre personas distintas, no entre dos dioses diferentes.",
      },
      {
        q: "¿Jesús es Dios o el Hijo de Dios?",
        a: "Ambas cosas. En la Biblia, «Hijo de Dios» describe la relación única de Jesús con el Padre y que comparte la naturaleza del Padre. El Credo Niceno dice que es «Dios verdadero de Dios verdadero, engendrado, no creado, de la misma naturaleza que el Padre».",
      },
      {
        q: "¿Por qué importa si Jesús es Dios?",
        a: "Porque solo Dios puede salvar. Si Jesús fuera solo un gran maestro o un ser creado, su muerte no podría pagar por los pecados del mundo ni llevarnos a Dios. Su deidad es lo que hace del evangelio una buena noticia.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — El Credo Niceno",
        url: "https://www.britannica.com/topic/Nicene-Creed",
      },
      {
        label: "Encyclopaedia Britannica — El Concilio de Calcedonia",
        url: "https://www.britannica.com/event/Council-of-Chalcedon",
      },
      {
        label: "Catecismo Menor de Westminster (preguntas 21–22) — el Redentor",
        url: "https://www.opc.org/sc.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "«¿Es Jesús Dios?» es una de las preguntas más buscadas sobre el cristianismo, y con razón. Muchas personas respetan a Jesús como maestro moral, profeta o guía espiritual. Los musulmanes lo honran como profeta; los testigos de Jehová lo llaman un dios creado; muchas personas seculares lo ven como un rabino sabio a quien sus seguidores divinizaron después. La afirmación del cristianismo es mucho más audaz: Jesús de Nazaret es Dios el Hijo, que se hizo plenamente humano sin dejar de ser plenamente Dios. Esta guía examina lo que Jesús dijo de sí mismo, lo que escribieron sus primeros seguidores y cómo la iglesia resumió esa enseñanza.",
      },
      {
        type: "h2",
        text: "Lo que Jesús dijo e hizo",
      },
      {
        type: "p",
        text: "Jesús rara vez anunció su identidad en una sola frase. En cambio, actuó de maneras en que solo Dios podía actuar, y su audiencia judía entendió exactamente lo que quería decir.",
      },
      {
        type: "ul",
        items: [
          "Perdonó pecados. Cuando le dijo a un paralítico «tus pecados te son perdonados», los escribas se preguntaron: «¿Quién puede perdonar pecados, sino solo Dios?» (Marcos 2:5–7). Entonces Jesús sanó al hombre para demostrar su autoridad.",
          "Usó el nombre mismo de Dios. «Antes que Abraham fuese, yo soy» (Juan 8:58) hace eco de la revelación de Dios a Moisés en Éxodo 3:14. Sus oyentes tomaron piedras para matarlo.",
          "Afirmó su unidad con el Padre. «Yo y el Padre una cosa somos» (Juan 10:30) provocó otro intento de apedrearlo, «porque tú, siendo hombre, te haces Dios» (10:33).",
          "Aceptó la adoración. Después de la resurrección, los discípulos lo adoraron (Mateo 28:17), algo que en la Escritura los ángeles y los apóstoles siempre rechazan.",
          "Afirmó ser el juez final de todas las personas (Mateo 25:31–46), un papel que el Antiguo Testamento atribuye solo a Dios.",
        ],
      },
      {
        type: "h2",
        text: "Lo que escribieron los apóstoles",
      },
      {
        type: "p",
        text: "Los escritores del Nuevo Testamento eran judíos que creían de todo corazón en un solo Dios. Sin embargo, hablaron de Jesús en los mismos términos que usaban para Dios. Juan comienza su Evangelio: «En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios» (Juan 1:1), y luego dice: «aquel Verbo fue hecho carne, y habitó entre nosotros» (1:14). Al final del mismo Evangelio, el discípulo que dudaba, Tomás, ve a Jesús resucitado y dice: «¡Señor mío, y Dios mío!» (Juan 20:28). Jesús no lo corrige.",
      },
      {
        type: "p",
        text: "Pablo escribe que «en él habita toda la plenitud de la divinidad corporalmente» (Colosenses 2:9). En Filipenses 2:6–7 dice que Cristo, «siendo en forma de Dios, no tuvo por usurpación ser igual a Dios: sin embargo, se anonadó a sí mismo, tomando forma de siervo». Tito 2:13 habla del «gran Dios y Salvador nuestro Jesucristo». Hebreos 1 dice que el Hijo es aquel «por el cual asimismo hizo el universo». No son leyendas tardías. Filipenses 2 quizá cite un himno cristiano primitivo, y las cartas de Pablo se escribieron entre unos veinte y treinta años después de la crucifixión.",
      },
      {
        type: "h2",
        text: "Plenamente Dios y plenamente hombre",
      },
      {
        type: "p",
        text: "El Nuevo Testamento es igual de claro en que Jesús fue verdaderamente humano. Nació, creció, se cansó, tuvo hambre, lloró y murió. Hebreos 4:15 dice que fue «tentado en todo según nuestra semejanza, pero sin pecado». El cristianismo no enseña que Jesús fuera Dios fingiendo ser hombre, ni un hombre que se convirtió en dios. Es una sola persona con dos naturalezas completas, divina y humana.",
      },
      {
        type: "h2",
        text: "Cómo defendió esta verdad la iglesia primitiva",
      },
      {
        type: "p",
        text: "En el siglo IV, un presbítero llamado Arrio enseñó que el Hijo era el primero y el mayor de los seres creados, pero no eterno. La iglesia respondió en el Concilio de Nicea del año 325, y el credo completado en Constantinopla en 381 confiesa a Jesús como «Dios verdadero de Dios verdadero, engendrado, no creado, de la misma naturaleza que el Padre». En 451, el Concilio de Calcedonia describió a Cristo como una sola persona «en dos naturalezas», sin confusión, sin cambio, sin división y sin separación. Las iglesias protestantes, desde luteranos y anglicanos hasta presbiterianos y bautistas, afirman estos credos porque resumen fielmente la Escritura. Los reformadores no inventaron un Jesús nuevo; insistieron en el Jesús bíblico.",
      },
      {
        type: "h2",
        text: "Por qué importa",
      },
      {
        type: "ul",
        items: [
          "Salvación: solo Dios puede salvar, y solo un ser humano puede ocupar nuestro lugar. Jesús es ambas cosas.",
          "Revelación: si Jesús es Dios, verlo a él es ver al Padre (Juan 14:9).",
          "Adoración: los cristianos pueden orar a Jesús y adorarlo sin caer en idolatría.",
          "Seguridad: quien murió por ti es el Hijo eterno, así que su obra es completa y suficiente.",
        ],
      },
      {
        type: "p",
        text: "C. S. Lewis argumentó en una frase célebre que las afirmaciones de Jesús dejan tres opciones: mentía, estaba trastornado o decía la verdad. Un maestro meramente bueno que afirmara perdonar los pecados de todos y ser el juez del mundo no sería en absoluto un buen maestro. Para un resumen de cómo encajan su muerte y su resurrección, lee ¿Qué es el evangelio?, y si todavía estás sopesando la pregunta mayor, consulta nuestra guía sobre si Dios existe.",
      },
      {
        type: "h2",
        text: "Una oración de fe en Cristo",
      },
      {
        type: "p",
        text: "Señor Jesús, como Tomás, quiero decir: ¡Señor mío, y Dios mío! Gracias porque eres el Hijo eterno, que se hizo uno de nosotros, vivió sin pecado, murió por mis pecados y resucitó. Ayúdame a conocerte, a confiar en ti y a adorarte como mereces. Amén.",
      },
    ],
  },
  {
    pillar: "biblia",
    slug: "es-confiable-la-biblia",
    title: "¿Es confiable la Biblia? Manuscritos e historia",
    description:
      "¿Es confiable la Biblia? La evidencia de los manuscritos, los rollos del mar Muerto, la arqueología, el testimonio de testigos oculares y cómo entienden los protestantes la veracidad de la Escritura.",
    keywords:
      "es confiable la Biblia, es verdad la Biblia, manuscritos de la Biblia evidencia, confiabilidad histórica de la Biblia",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía sobre la evidencia manuscrita, histórica y arqueológica de la Escritura.",
    readMinutes: 10,
    faq: [
      {
        q: "¿No ha sido cambiada la Biblia con el paso de los siglos?",
        a: "La evidencia dice que no. Los eruditos comparan miles de manuscritos de distintas épocas y lugares. La mayoría de las diferencias son de ortografía u orden de palabras, y ninguna creencia cristiana esencial depende de una lectura disputada. Los rollos del mar Muerto mostraron que el texto del Antiguo Testamento se había copiado con un cuidado notable durante unos mil años.",
      },
      {
        q: "¿Cuántos manuscritos del Nuevo Testamento existen?",
        a: "Hay catalogados más de 5.000 manuscritos y fragmentos griegos, además de miles de traducciones antiguas y de citas de escritores de la iglesia primitiva. Ningún otro libro antiguo se le acerca.",
      },
      {
        q: "¿La arqueología respalda la Biblia?",
        a: "La arqueología ha confirmado muchas personas, lugares y costumbres mencionados en la Escritura, como el estanque de Siloé, Poncio Pilato y la inscripción de la «Casa de David». No puede demostrar las afirmaciones espirituales, pero muestra que la Biblia está arraigada en la historia real.",
      },
      {
        q: "¿Qué creen los protestantes acerca de la Biblia?",
        a: "Los protestantes creen que «toda Escritura es inspirada divinamente» (2 Timoteo 3:16), completamente veraz y la autoridad final para la fe y la vida. Esta convicción se llama Sola Scriptura.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Los rollos del mar Muerto",
        url: "https://www.britannica.com/topic/Dead-Sea-Scrolls",
      },
      {
        label: "Instituto de Investigación Textual del Nuevo Testamento (INTF), Münster — base de datos de manuscritos",
        url: "https://ntvmr.uni-muenster.de/",
      },
      {
        label: "Confesión de Fe de Westminster, capítulo 1 — De las Santas Escrituras",
        url: "https://www.opc.org/wcf.html",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "«¿Es confiable la Biblia?» es una de las preguntas que más se hacen acerca del cristianismo, y está debajo de casi todas las demás. Si la Biblia es una colección de leyendas, editada y reescrita durante siglos, sus afirmaciones sobre Dios y sobre Jesús no merecen mucho peso. Si es un registro cuidadosamente preservado y arraigado en la historia real, sus afirmaciones merecen ser escuchadas con seriedad. Esta guía examina tres tipos de evidencia —los manuscritos, la historia y la arqueología, y el carácter de testimonio ocular del Nuevo Testamento— y luego explica cómo entienden los protestantes la veracidad de la Biblia.",
      },
      {
        type: "h2",
        text: "Qué significa aquí «confiable»",
      },
      {
        type: "p",
        text: "A menudo se mezclan dos preguntas. La primera es textual: ¿tenemos lo que escribieron los autores originales, o el texto se ha corrompido? La segunda es histórica: ¿los libros relatan con exactitud hechos, personas y lugares reales? Ninguna de las dos se resuelve solo por la fe, y los cristianos no necesitan que así sea. Ambas pueden examinarse con las mismas herramientas que los historiadores usan para cualquier escrito antiguo.",
      },
      {
        type: "h2",
        text: "1. La evidencia de los manuscritos",
      },
      {
        type: "p",
        text: "No se conserva ningún manuscrito original de ningún libro antiguo, sea de Platón, de César o de Pablo. Los historiadores reconstruyen el texto original comparando copias. Cuantas más copias haya, y cuanto más cercanas estén a la fecha original, más segura es la reconstrucción. Para la mayoría de las obras clásicas, los eruditos tienen desde un puñado hasta unos pocos cientos de manuscritos, a menudo copiados muchos siglos después de la vida del autor. Para el Nuevo Testamento, el Instituto de Investigación Textual del Nuevo Testamento de Münster cataloga más de 5.000 manuscritos y fragmentos griegos, junto con miles de traducciones antiguas al latín, al siríaco y al copto. Los escritores cristianos primitivos citaron además el Nuevo Testamento con tanta frecuencia que gran parte podría reconstruirse solo con sus citas.",
      },
      {
        type: "p",
        text: "Algunos manuscritos son muy antiguos. Un pequeño fragmento de papiro de Juan 18, conocido como P52 y conservado en Mánchester, suele fecharse en el siglo II. Grandes porciones de los Evangelios y de las cartas de Pablo se conservan en papiros de alrededor del año 200 d. C. Sí, las copias contienen diferencias. La mayoría son variantes ortográficas, de orden de palabras o descuidos evidentes. Un pequeño número es significativo, y las Biblias modernas las señalan en notas al pie, como el final de Marcos o el relato de la mujer sorprendida en adulterio en Juan 8. Ninguna creencia cristiana central depende de un pasaje disputado.",
      },
      {
        type: "h2",
        text: "2. Los rollos del mar Muerto",
      },
      {
        type: "p",
        text: "Antes de 1947, los manuscritos hebreos completos más antiguos del Antiguo Testamento databan de alrededor del año 1000 d. C. Entonces un pastor descubrió rollos en cuevas cerca de Qumrán, junto al mar Muerto. Entre ellos había un rollo casi completo de Isaías, fechado aproximadamente en el siglo II a. C., unos mil años más antiguo. Cuando los eruditos lo compararon con el texto medieval posterior, encontraron una concordancia abrumadora, con diferencias sobre todo de ortografía y de detalles menores de redacción. El descubrimiento mostró que los escribas judíos habían copiado las Escrituras con un cuidado extraordinario. Isaías 40:8 ya lo había dicho mucho antes: «la palabra del Dios nuestro permanece para siempre».",
      },
      {
        type: "h2",
        text: "3. Historia y arqueología",
      },
      {
        type: "p",
        text: "La Biblia no es un libro de mitos atemporales ambientados en una tierra imaginaria. Nombra reyes, ciudades, gobernadores y fechas que pueden verificarse. La arqueología no puede demostrar que Dios abrió el mar o resucitó a Jesús, pero sí puede comprobar si los escritores bíblicos conocían el mundo que describían.",
      },
      {
        type: "ul",
        items: [
          "La inscripción de Tel Dan, hallada en 1993, menciona la «Casa de David», lo que confirma a David como fundador histórico de una dinastía.",
          "La Piedra de Pilato, hallada en Cesarea en 1961, nombra a Poncio Pilato como prefecto de Judea, en concordancia con los Evangelios.",
          "El estanque de Siloé, donde Jesús sanó a un ciego en Juan 9, fue descubierto en Jerusalén en 2004.",
          "Los historiadores Tácito y Josefo mencionan a Jesús, su ejecución bajo Pilato y el movimiento cristiano primitivo.",
          "El libro de Hechos, escrito por Lucas, usa títulos locales precisos para los funcionarios de distintas ciudades, detalles confirmados repetidamente por inscripciones.",
        ],
      },
      {
        type: "h2",
        text: "4. Escrito por testigos oculares y sus colaboradores",
      },
      {
        type: "p",
        text: "Lucas comienza su Evangelio explicando su método: recogió lo que enseñaron «los que desde el principio lo vieron por sus ojos, y fueron ministros de la palabra», lo investigó todo «con diligencia» y lo escribió por orden «para que conozcas la verdad de las cosas en las cuales has sido enseñado» (Lucas 1:1–4). El resumen de la resurrección que hace Pablo en 1 Corintios 15:3–8 enumera testigos con nombre y señala que la mayoría de los quinientos que vieron a Jesús resucitado seguían vivos, invitando a los lectores a comprobarlo. Los Evangelios contienen detalles vergonzosos, como los fracasos de los discípulos y que las mujeres fueran las primeras testigos de la tumba vacía, que tienen poco sentido como propaganda inventada.",
      },
      {
        type: "h2",
        text: "Cómo entienden los protestantes la veracidad de la Escritura",
      },
      {
        type: "p",
        text: "Para los protestantes, la evidencia importa, pero la autoridad de la Biblia no descansa en última instancia en la arqueología ni en los manuscritos. Descansa en Dios mismo. Pablo escribe que «toda Escritura es inspirada divinamente» (2 Timoteo 3:16), y Pedro dice que «los santos hombres de Dios hablaron siendo inspirados del Espíritu Santo» (2 Pedro 1:21). La Confesión de Westminster enseña que nuestra plena seguridad de la verdad de la Biblia proviene de «la obra interna del Espíritu Santo», que da testimonio por la Palabra y con ella en nuestro corazón. Esta es la raíz de la Sola Scriptura: la Escritura es la autoridad final porque es la Palabra misma de Dios. La evidencia muestra que esta creencia no es ciega; el Espíritu da la confianza para descansar en ella.",
      },
      {
        type: "h2",
        text: "Adónde ir después",
      },
      {
        type: "p",
        text: "Si quieres entender qué es la Biblia y cómo se reunió, lee nuestra guía sobre qué es la Biblia y el panorama de los 66 libros de la Biblia. Mejor aún, compruébalo por ti mismo: lee el Evangelio de Lucas en el lector de la Santa Biblia y pregúntate si se lee como una leyenda o como historia.",
      },
    ],
  },
  {
    pillar: "biblia",
    slug: "que-es-la-biblia",
    title: "¿Qué es la Biblia? Una guía sencilla para todos",
    description:
      "¿Qué es la Biblia? Sus 66 libros, sus dos testamentos, sus autores e idiomas, su gran historia desde la creación hasta la nueva creación y cómo empezar a leerla hoy.",
    keywords:
      "qué es la Biblia, de qué trata la Biblia, la Biblia explicada, quién escribió la Biblia",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía para principiantes sobre qué es la Biblia y de qué trata.",
    readMinutes: 9,
    faq: [
      {
        q: "¿Qué es la Biblia en palabras sencillas?",
        a: "La Biblia es una colección de 66 libros, escritos a lo largo de muchos siglos, que los cristianos creen que es la Palabra de Dios. Cuenta la historia de Dios que crea el mundo, de la humanidad que se aparta de él y de Dios que rescata a las personas por medio de Jesucristo.",
      },
      {
        q: "¿Quién escribió la Biblia?",
        a: "Unos cuarenta autores humanos, entre ellos reyes, pastores, profetas, pescadores, un médico y un cobrador de impuestos, escribieron durante aproximadamente 1.500 años. Los cristianos creen que el Espíritu Santo los guio, así que la Biblia es a la vez plenamente humana y plenamente Palabra de Dios.",
      },
      {
        q: "¿Por qué las Biblias católicas tienen más libros?",
        a: "Las Biblias católicas y ortodoxas incluyen en el Antiguo Testamento escritos judíos adicionales, llamados apócrifos o libros deuterocanónicos. Los protestantes siguen los 39 libros de la Biblia hebrea, el canon que usaron Jesús y los apóstoles, y consideran los apócrifos como historia útil, pero no como Escritura.",
      },
      {
        q: "¿Por dónde debo empezar a leer la Biblia?",
        a: "A la mayoría le resulta útil empezar por uno de los Evangelios, como Marcos o Juan, que cuentan la historia de Jesús. Después, lee Génesis y algunos Salmos.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — La Biblia",
        url: "https://www.britannica.com/topic/Bible",
      },
      {
        label: "Wycliffe Global Alliance — estadísticas de acceso a la Escritura",
        url: "https://www.wycliffe.net/resources/statistics/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "«¿Qué es la Biblia?» es una de las preguntas de fe más buscadas en internet. Parece sencilla, pero abre la puerta a algo enorme. La Biblia es el libro más vendido y más traducido de la historia, ha moldeado leyes, arte e idiomas en todo el mundo, y miles de millones de personas la consideran sagrada. Sin embargo, muchas personas nunca la han leído y no están seguras de qué trata en realidad. Esta guía explica lo básico en lenguaje sencillo: qué es la Biblia, cómo está organizada, quién la escribió, qué historia cuenta y cómo empezar a leerla.",
      },
      {
        type: "h2",
        text: "Una biblioteca, no un solo libro",
      },
      {
        type: "p",
        text: "La palabra «Biblia» viene del griego biblia, que significa «libros». Es una buena descripción. La Biblia protestante contiene 66 libros reunidos en dos partes principales. El Antiguo Testamento tiene 39 libros, escritos sobre todo en hebreo, con algunos capítulos en arameo. El Nuevo Testamento tiene 27 libros, escritos en griego. En su interior encontrarás historia, ley, poesía, cantos, proverbios, profecía, biografías de Jesús, cartas y visiones. Unos cuarenta autores escribieron a lo largo de aproximadamente 1.500 años, desde contextos muy distintos: Moisés, el rey David, el profeta Isaías, un pescador llamado Pedro, un médico llamado Lucas y un antiguo perseguidor llamado Pablo.",
      },
      {
        type: "h2",
        text: "Cómo está organizada la Biblia",
      },
      {
        type: "ul",
        items: [
          "Ley (de Génesis a Deuteronomio): la creación, los patriarcas, el Éxodo y el pacto de Dios con Israel.",
          "Historia (de Josué a Ester): Israel en la tierra prometida, los reyes, el exilio y el regreso.",
          "Sabiduría y poesía (de Job a Cantares): oraciones, cantos y sabiduría práctica, incluidos los Salmos y los Proverbios.",
          "Profetas (de Isaías a Malaquías): los mensajeros de Dios que llaman a Israel a volver y prometen un rey venidero.",
          "Evangelios (Mateo, Marcos, Lucas, Juan): cuatro relatos de la vida, la muerte y la resurrección de Jesús.",
          "Hechos: la expansión de la iglesia primitiva desde Jerusalén hasta Roma.",
          "Cartas (de Romanos a Judas): apóstoles que enseñan a las iglesias cómo creer y vivir.",
          "Apocalipsis: una visión de la victoria de Cristo y de la renovación de todas las cosas.",
        ],
      },
      {
        type: "p",
        text: "Los números de capítulos y versículos se añadieron mucho después, en los siglos XIII y XVI, para facilitar la búsqueda de pasajes. Una referencia como Juan 3:16 significa el libro de Juan, capítulo 3, versículo 16.",
      },
      {
        type: "h2",
        text: "Una gran historia",
      },
      {
        type: "p",
        text: "Con toda su variedad, la Biblia cuenta una sola historia conectada. Comienza con Dios que crea un mundo bueno y hace a los seres humanos a su imagen para que lo conozcan (Génesis 1–2). La humanidad se aparta, y entran el pecado, el sufrimiento y la muerte (Génesis 3). Entonces Dios inicia un plan de rescate por medio de una familia, la de Abraham, prometiendo que en ella serían bendecidas todas las naciones. El Antiguo Testamento sigue los altibajos de Israel y mira hacia un rey venidero. El Nuevo Testamento anuncia que el rey ha llegado en Jesús, que muere por el pecado, resucita de entre los muertos y envía a su Espíritu para formar un pueblo en todo el mundo. La historia termina con Dios haciendo nuevas todas las cosas (Apocalipsis 21–22). Hebreos 1:1–2 lo resume: Dios, «habiendo hablado muchas veces y en muchas maneras en otro tiempo a los padres por los profetas, en estos postreros días nos ha hablado por el Hijo».",
      },
      {
        type: "h2",
        text: "Lo que los cristianos creen que es la Biblia",
      },
      {
        type: "p",
        text: "Los cristianos creen que la Biblia no es solo un libro acerca de Dios, sino un libro que viene de Dios. Pablo escribe: «Toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia» (2 Timoteo 3:16). Dios no dictó las palabras de manera mecánica; obró por medio de las personalidades, los idiomas y los contextos de los escritores humanos, de modo que el resultado es plenamente palabra de ellos y plenamente Palabra suya. Los protestantes sostienen que la Escritura es la autoridad final para la fe y la vida, una convicción conocida como Sola Scriptura. Nuestra guía sobre si la Biblia es confiable examina la evidencia histórica y manuscrita que respalda esa confianza.",
      },
      {
        type: "h2",
        text: "Biblias protestantes, católicas y ortodoxas",
      },
      {
        type: "p",
        text: "Todas las tradiciones cristianas comparten los mismos 27 libros del Nuevo Testamento. La diferencia está en el Antiguo Testamento. Las Biblias católicas y ortodoxas incluyen varios libros adicionales, como Tobías, Judit y 1–2 Macabeos, conocidos como apócrifos o libros deuterocanónicos. Durante la Reforma, los protestantes volvieron a los 39 libros de la Biblia hebrea, las Escrituras que usaban Jesús y la comunidad judía. Para más detalles, consulta nuestro panorama de los 66 libros de la Biblia.",
      },
      {
        type: "h2",
        text: "Traducciones",
      },
      {
        type: "p",
        text: "Como la Biblia se escribió en idiomas antiguos, la mayoría de las personas la leen traducida. Algunas versiones buscan una exactitud palabra por palabra, como la Reina-Valera o la Biblia de las Américas, mientras que otras buscan claridad pensamiento por pensamiento, como la Nueva Versión Internacional o la Nueva Traducción Viviente. Fe y Biblia usa la Reina-Valera 1909, la venerable traducción de Casiodoro de Reina revisada por Cipriano de Valera, de dominio público, que cualquiera puede leer y compartir libremente. Según Wycliffe Global Alliance, la Biblia completa está disponible hoy en más de 700 idiomas, y porciones de ella en miles más.",
      },
      {
        type: "h2",
        text: "Cómo empezar a leer",
      },
      {
        type: "ul",
        items: [
          "Empieza por un Evangelio. Marcos es breve y ágil; Juan explica quién es Jesús.",
          "Lee un poco cada día en lugar de mucho de vez en cuando. Diez minutos son un buen comienzo.",
          "Hazte preguntas sencillas: ¿Qué dice esto acerca de Dios? ¿Acerca de las personas? ¿Qué debo hacer?",
          "Usa un plan de lectura cuando estés listo para tener más estructura.",
          "Lee con otros en una iglesia o en un grupo pequeño, donde se puedan compartir las preguntas.",
        ],
      },
      {
        type: "p",
        text: "Puedes empezar ahora mismo en nuestro lector de la Santa Biblia, o seguir la guía paso a paso sobre cómo leer la Biblia para principiantes. Cuando estés listo para un plan, el plan de lectura de la Biblia en un año te llevará por toda la historia.",
      },
    ],
  },
];
