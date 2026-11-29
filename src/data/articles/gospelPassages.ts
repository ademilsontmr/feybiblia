import type { ProtestantArticle } from "../articleTypes";

/**
 * Guides to classic gospel passages: the Romans Road, the Great Commission,
 * Isaiah 53 (the suffering servant), and Psalm 27.
 * Scripture quotations: Reina-Valera 1909 (public domain).
 */

const WEB_SOURCE = {
  label: "Reina-Valera 1909 (dominio público) — eBible.org",
  url: "https://ebible.org/find/details.php?id=spaRV1909",
};

export const gospelPassageArticles: ProtestantArticle[] = [
  {
    pillar: "protestantismo",
    slug: "el-camino-de-romanos-a-la-salvacion",
    title: "El camino de Romanos a la salvación, paso a paso",
    description:
      "El camino de Romanos explicado versículo por versículo: el pecado, la paga del pecado, el amor de Dios, confesar a Jesús como Señor, la paz con Dios y cómo compartirlo con un amigo.",
    keywords:
      "camino de Romanos a la salvación, versículos del camino de Romanos, camino de Romanos explicado, cómo compartir el evangelio con Romanos",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía paso a paso del camino de Romanos y de cómo compartirlo.",
    readMinutes: 10,
    faq: [
      {
        q: "¿Qué versículos forman el camino de Romanos?",
        a: "El núcleo habitual es Romanos 3:23, 6:23, 5:8 y 10:9–10, a menudo junto con 10:13. Muchos maestros añaden Romanos 5:1 y 8:1 para mostrar los resultados de la fe: paz con Dios y ninguna condenación.",
      },
      {
        q: "¿Quién creó el camino de Romanos?",
        a: "No se conoce un autor único. Surgió de la evangelización personal evangélica del siglo XX, cuando pastores y laicos marcaban una cadena de versículos en sus Biblias para guiar a un amigo por la carta de Pablo. Los versículos, por supuesto, provienen del apóstol Pablo.",
      },
      {
        q: "¿Tengo que hacer una oración específica para ser salvo?",
        a: "No. La salvación viene por confiar en Cristo, no por recitar palabras exactas. Una oración es simplemente una manera de decirle a Dios lo que tu corazón ya está haciendo: apartarse del pecado y descansar en Jesús.",
      },
      {
        q: "¿El camino de Romanos es todo el evangelio?",
        a: "Es un resumen fiel, no un sustituto de toda la Biblia. Funciona mejor como una puerta que lleva al nuevo creyente a leer Romanos, los Evangelios y el resto de la Escritura dentro de una iglesia local.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Romanos en la Reina-Valera Antigua (1909)",
        url: "https://www.biblegateway.com/passage/?search=Romanos+1&version=RVA",
      },
      {
        label: "Catecismo de Heidelberg (pregunta 60) — justos delante de Dios",
        url: "https://www.crcna.org/welcome/beliefs/confessions/heidelberg-catechism",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "El camino de Romanos es un recorrido sencillo por la carta de Pablo a los Romanos que explica cómo una persona puede ser reconciliada con Dios. Generaciones de maestros de escuela dominical, líderes de jóvenes y miembros comunes de iglesia lo han usado porque cabe en una servilleta y no sale de un solo libro de la Biblia. No necesitas un título en teología para seguirlo. Solo necesitas saber dónde están los versículos y por qué van en ese orden. Esta guía recorre cada paso, muestra cómo se conectan los versículos con el argumento general de Pablo y ofrece consejos prácticos para compartir el camino con alguien a quien amas.",
      },
      {
        type: "p",
        text: "Pablo escribió Romanos alrededor del año 57 d. C. a una iglesia que todavía no había visitado. Es la explicación más cuidadosamente razonada del evangelio en el Nuevo Testamento, y por eso Martín Lutero, Juan Calvino y Juan Wesley atribuyeron a esta carta momentos decisivos de su vida o de su ministerio. Para una visión más amplia del mensaje en sí, consulta nuestra guía sobre [qué es el evangelio](/protestantismo/que-es-el-evangelio).",
      },
      {
        type: "h2",
        text: "Primer paso: todos tenemos un problema con el pecado (Romanos 3:23)",
      },
      {
        type: "p",
        text: "«Por cuanto todos pecaron, y están destituídos de la gloria de Dios». El camino empieza con malas noticias, y empieza con todos. En [Romanos 3](/biblia/romanos/3) Pablo acaba de demostrar que tanto los judíos, que tienen la ley, como los gentiles, que no la tienen, están culpables delante de Dios. «Todos» no deja excepciones para los religiosos, los respetables ni los sinceros. El pecado no es solo una lista de malas acciones. Es estar destituido de la gloria de Dios, errar el propósito para el que fuimos creados. La mayoría de las personas ya lo intuye. Saben que han quebrantado sus propias normas, cuánto más las de Dios.",
      },
      {
        type: "h2",
        text: "Segundo paso: el pecado tiene un costo y Dios ofrece una dádiva (Romanos 6:23)",
      },
      {
        type: "p",
        text: "«Porque la paga del pecado es muerte: mas la dádiva de Dios es vida eterna en Cristo Jesús Señor nuestro». Pablo pone dos economías lado a lado. La paga se gana; es lo que merecemos. La dádiva se recibe; es lo que nunca podríamos ganar. La paga del pecado es la muerte, que en la Escritura significa más que el fin del cuerpo: es la separación del Dios que es la vida misma. Sin embargo, la misma frase gira sobre la palabra «mas». Dios no nos deja con nuestro salario. Ofrece vida eterna, y la sitúa en una sola persona: Cristo Jesús, Señor nuestro.",
      },
      {
        type: "h2",
        text: "Tercer paso: Dios ya actuó por amor (Romanos 5:8)",
      },
      {
        type: "p",
        text: "«Mas Dios encarece su caridad para con nosotros, porque siendo aún pecadores, Cristo murió por nosotros». Esta es la bisagra del camino. Dios no esperó a que las personas se limpiaran a sí mismas. El momento importa: siendo aún pecadores, Cristo murió. La cruz no es la recompensa de Dios por el buen comportamiento, sino su iniciativa hacia personas que no tenían nada que ofrecer. Cuando un amigo te diga: «Dios nunca podría aceptar a alguien como yo», este es el versículo que debes abrir. El amor de Dios se demuestra en la historia, no solo se anuncia.",
      },
      {
        type: "h2",
        text: "Cuarto paso: responder con fe y confesión (Romanos 10:9–10, 13)",
      },
      {
        type: "p",
        text: "«Que si confesares con tu boca al Señor Jesús, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo. Porque con el corazón se cree para justicia; mas con la boca se hace confesión para salud». La respuesta que describe Pablo tiene un lado interior y uno exterior. Por dentro, la persona confía en que Dios levantó a Jesús de los muertos, es decir, confía en que su muerte realmente pagó por el pecado y en que hoy vive. Por fuera, esa confianza habla: Jesús es el Señor. En el primer siglo esta era una afirmación costosa, pues el César también exigía que lo llamaran señor.",
      },
      {
        type: "p",
        text: "Luego Pablo amplía la invitación con una cita del profeta Joel: «Porque todo aquel que invocare el nombre del Señor, será salvo». Fíjate en las palabras «todo aquel». El llamado no está limitado por el origen, la nacionalidad ni el pasado. Todo el que clama al Señor con confianza genuina es recibido.",
      },
      {
        type: "h2",
        text: "Quinto paso: los resultados de la fe (Romanos 5:1 y 8:1)",
      },
      {
        type: "p",
        text: "Muchas versiones del camino de Romanos terminan en el capítulo 10, pero dos versículos más muestran lo que trae la fe. «Justificados pues por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo». Y: «Ahora pues, ninguna condenación hay para los que están en Cristo Jesús, los que no andan conforme a la carne, mas conforme al espíritu». La paz con Dios no es un sentimiento que va y viene; es una relación establecida. Ninguna condenación significa que el veredicto ya se dictó, y es a favor del creyente.",
      },
      {
        type: "h2",
        text: "Justificación solo por la fe",
      },
      {
        type: "p",
        text: "El camino de Romanos es la Reforma en miniatura. La justificación es un término legal: Dios declara justa a una persona culpable. Pablo dice que los creyentes son «justificados gratuitamente por su gracia, por la redención que es en Cristo Jesús» (Romanos 3:24). Los reformadores lo resumieron como sola fide, solo por la fe, junto con solo por gracia y solo Cristo. La fe no es una obra que gana la salvación. Es la mano vacía que recibe lo que Cristo ha hecho. Las buenas obras importan muchísimo, pero son el fruto de la salvación, no su raíz. Nuestra guía de las [Cinco Solas](/protestantismo/las-cinco-solas) explica cómo encajan estas convicciones.",
      },
      {
        type: "h2",
        text: "Cómo compartir el camino de Romanos",
      },
      {
        type: "ul",
        items: [
          "Marca el camino en tu propia Biblia. Escribe en el margen, junto a cada versículo, la siguiente referencia para pasar de 3:23 a 6:23 y a 5:8 sin tener que buscar.",
          "Pide permiso antes de empezar. Una pregunta como «¿Puedo mostrarte algo que cambió mi vida?» respeta a tu amigo y mantiene la conversación honesta.",
          "Deja que los versículos hagan el trabajo. Lee cada uno en voz alta y pregunta qué nota tu amigo antes de explicarlo.",
          "Comparte brevemente tu propia historia. Describe dónde estabas cuando estas verdades se hicieron reales para ti, sin exagerar.",
          "No apresures la respuesta. Algunas personas están listas para confiar en Cristo ese mismo día; otras necesitan semanas de preguntas. Mantente disponible en ambos casos.",
          "Señala hacia una iglesia. Los nuevos creyentes necesitan el bautismo, la enseñanza y amigos que caminen con ellos.",
        ],
      },
      {
        type: "p",
        text: "La meta no es ganar una discusión, sino presentarle a una persona a Jesús. La mansedumbre y la paciencia son parte del mensaje, porque reflejan la paciencia que Dios tuvo con nosotros.",
      },
      {
        type: "h2",
        text: "Una oración de respuesta",
      },
      {
        type: "p",
        text: "Si has recorrido el camino de Romanos y quieres confiar en Cristo, no hay palabras mágicas, pero podrías orar algo así: Señor Dios, reconozco que he pecado y que estoy destituido de tu gloria. Merezco la paga del pecado, pero te doy gracias porque mostraste tu amor al enviar a Jesús a morir por mí cuando todavía era pecador. Creo que lo levantaste de los muertos. Confieso que Jesús es el Señor, e invoco su nombre ahora. Perdóname, hazme tu hijo y dame paz contigo. Enséñame a seguir a Jesús por el resto de mi vida. Amén.",
      },
      {
        type: "p",
        text: "Si hiciste esa oración con sinceridad, cuéntaselo a un amigo cristiano o a un pastor, empieza a leer Romanos desde el principio y pregunta acerca del bautismo. No estás comenzando un proyecto de superación personal; estás comenzando una vida nueva sostenida por la gracia.",
      },
    ],
  },
  {
    pillar: "estudio-biblico",
    slug: "la-gran-comision",
    title: "La Gran Comisión: significado de Mateo 28:19",
    description:
      "¿Qué es la Gran Comisión? Mateo 28:18–20, Hechos 1:8 y Marcos 16:15 explicados: hacer discípulos, bautizar, enseñar y una breve historia de las misiones.",
    keywords:
      "la Gran Comisión, Gran Comisión significado, Mateo 28:19-20 explicación, id y haced discípulos a todas las naciones",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nuevo estudio bíblico sobre la Gran Comisión en Mateo, Marcos y Hechos.",
    readMinutes: 10,
    faq: [
      {
        q: "¿Qué es la Gran Comisión en la Biblia?",
        a: "Es el encargo final de Jesús a sus discípulos en Mateo 28:18–20: hacer discípulos de todas las naciones, bautizándolos y enseñándoles a guardar sus mandamientos, con la promesa de que él estará con ellos todos los días. Encargos paralelos aparecen en Marcos 16:15, Lucas 24:46–49, Juan 20:21 y Hechos 1:8.",
      },
      {
        q: "¿Quién la llamó por primera vez la Gran Comisión?",
        a: "El nombre no está en la Biblia. Se popularizó entre los líderes misioneros protestantes del siglo XIX, y a menudo se asocia con el misionero neerlandés Justinian von Welz en el siglo XVII y, más tarde, con Hudson Taylor, quien usó mucho la expresión.",
      },
      {
        q: "¿La Gran Comisión es solo para misioneros y pastores?",
        a: "No. Jesús la dio a sus discípulos como representantes de toda la iglesia, y prometió estar con ellos hasta el fin del mundo, lo que muestra que va más allá de los apóstoles. Todo creyente participa en ella, ya sea yendo, enviando, orando o haciendo discípulos en su propio entorno.",
      },
      {
        q: "¿Por qué algunas Biblias ponen entre corchetes el final de Marcos?",
        a: "Los manuscritos griegos completos más antiguos terminan el Evangelio de Marcos en 16:8. Los versículos 9–20, que incluyen 16:15, aparecen en la mayoría de los manuscritos posteriores. Muchas Biblias los imprimen con una nota, y los eruditos generalmente los consideran un resumen antiguo que concuerda con los otros Evangelios.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Mateo 28 en la Reina-Valera Antigua (1909)",
        url: "https://www.biblegateway.com/passage/?search=Mateo+28&version=RVA",
      },
      {
        label: "El Pacto de Lausana (1974) — Movimiento de Lausana",
        url: "https://lausanne.org/statement/lausanne-covenant",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Pocos pasajes han moldeado la vida de la iglesia tan directamente como los últimos tres versículos del Evangelio de Mateo. Los cristianos los llaman la Gran Comisión, y explican por qué las iglesias bautizan, por qué existen las escuelas dominicales y por qué los creyentes han cruzado océanos para traducir la Biblia a idiomas que nunca se habían escrito. Sin embargo, las palabras se citan a menudo tan rápido que se pierde su estructura. Este estudio observa de cerca lo que Jesús realmente dijo, lo compara con los encargos paralelos de Marcos y Hechos, y termina con maneras prácticas de participar hoy.",
      },
      {
        type: "h2",
        text: "El escenario: un monte en Galilea",
      },
      {
        type: "p",
        text: "En [Mateo 28](/biblia/mateo/28) Jesús resucitado se encuentra con sus once discípulos en un monte de Galilea. Mateo añade un detalle honesto: cuando lo vieron, «le adoraron: mas algunos dudaban». Jesús no espera una fe perfecta para enviarlos. Comisiona a adoradores que todavía tienen preguntas, lo cual anima a cualquiera que se sienta incapaz. Galilea también importa. Era la región que Mateo había llamado antes «Galilea de los Gentiles», un lugar apropiado para lanzar una misión a todas las naciones.",
      },
      {
        type: "h2",
        text: "Leer Mateo 28:18–20 frase por frase",
      },
      {
        type: "p",
        text: "En la Reina-Valera 1909 el pasaje dice: «Y llegando Jesús, les habló, diciendo: Toda potestad me es dada en el cielo y en la tierra. Por tanto, id, y doctrinad a todos los Gentiles, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo: Enseñándoles que guarden todas las cosas que os he mandado: y he aquí, yo estoy con vosotros todos los días, hasta el fin del mundo. Amén».",
      },
      {
        type: "h3",
        text: "El fundamento: toda potestad",
      },
      {
        type: "p",
        text: "La comisión comienza con una afirmación, no con una orden. Jesús ha recibido toda potestad en el cielo y en la tierra. Esto hace eco de Daniel 7, donde uno como un hijo de hombre recibe un dominio eterno sobre todos los pueblos. La misión descansa en quién es Jesús. Los cristianos no van porque crean que su cultura es superior ni porque disfruten persuadiendo a la gente. Van porque el Señor resucitado ya reina, y las naciones le pertenecen.",
      },
      {
        type: "h3",
        text: "El mandato principal: hacer discípulos",
      },
      {
        type: "p",
        text: "En griego, el único verbo en imperativo de la frase es «haced discípulos», que la Reina-Valera 1909 traduce como «doctrinad». Las palabras traducidas «id», «bautizándolos» y «enseñándoles» son participios que describen cómo se hacen los discípulos. Esa observación protege contra dos errores. Uno trata la misión como un simple viaje a algún lugar; el otro la trata como reunir decisiones sin crecimiento continuo. Un discípulo es un aprendiz y seguidor de Jesús, alguien que está siendo formado a su semejanza a lo largo de toda la vida. Nuestra guía sobre el [discipulado en la vida diaria](/vida-cristiana/discipulado-en-la-vida-diaria) explora cómo se ve eso en la vida común.",
      },
      {
        type: "h3",
        text: "Bautizar en el nombre trino",
      },
      {
        type: "p",
        text: "Los nuevos discípulos son bautizados «en el nombre del Padre, y del Hijo, y del Espíritu Santo». La palabra «nombre», en singular, unida a tres personas, se convirtió en uno de los anclajes bíblicos más claros de la doctrina de la Trinidad. El bautismo marca públicamente a una persona como perteneciente a este Dios y a su pueblo. Las iglesias protestantes difieren sobre si se debe bautizar a los hijos pequeños de los creyentes, pero todas coinciden en que el bautismo es un mandato de Cristo. Consulta nuestro artículo sobre [qué es el bautismo](/protestantismo/que-es-el-bautismo) para conocer esas posturas.",
      },
      {
        type: "h3",
        text: "Enseñar la obediencia",
      },
      {
        type: "p",
        text: "Jesús no dice «enseñándoles todas las cosas», sino «enseñándoles que guarden todas las cosas». La meta es la obediencia, no solo la información. Eso incluye el Sermón del Monte, el llamado a amar a los enemigos y el mandato de perdonar. Por eso, hacer discípulos requiere relaciones pacientes en las que los creyentes lean juntos la Escritura y se ayuden mutuamente a vivirla.",
      },
      {
        type: "h3",
        text: "La promesa: yo estoy con vosotros",
      },
      {
        type: "p",
        text: "El Evangelio de Mateo comenzó con el nombre Emmanuel, «Con nosotros Dios», y termina con la promesa de Jesús: «yo estoy con vosotros todos los días». La comisión es imposible con la sola fuerza humana, por eso termina con presencia y no con presión. La frase «hasta el fin del mundo» muestra además que la tarea no caducó con los primeros apóstoles.",
      },
      {
        type: "h2",
        text: "Hechos 1:8 y Marcos 16:15",
      },
      {
        type: "p",
        text: "Lucas registra un encargo paralelo justo antes de la ascensión: «Mas recibiréis la virtud del Espíritu Santo que vendrá sobre vosotros; y me sereís testigos en Jerusalem, y en toda Judea, y Samaria, y hasta lo último de la tierra». Este versículo funciona como el índice del libro de los Hechos. El evangelio se extiende en Jerusalén (capítulos 1–7), luego por Judea y Samaria (capítulos 8–12) y después hacia Roma y más allá. Mateo enfatiza la autoridad; Lucas, el poder del Espíritu. Ambos son necesarios.",
      },
      {
        type: "p",
        text: "Marcos 16:15 añade una versión breve: «Y les dijo: Id por todo el mundo; predicad el evangelio a toda criatura». Conviene saber que este versículo está en Marcos 16:9–20, una sección ausente en los dos manuscritos griegos completos más antiguos, que terminan en el versículo 8. La mayoría de las Biblias incluyen el final largo con una nota al pie. Los eruditos evangélicos generalmente lo consideran una adición temprana más que las palabras originales de Marcos; aun así, su llamado a predicar el evangelio en todas partes concuerda plenamente con Mateo, Lucas y Juan, de modo que ninguna doctrina depende solo de él.",
      },
      {
        type: "h2",
        text: "Breve historia de la comisión en las misiones",
      },
      {
        type: "p",
        text: "La iglesia primitiva tomó en serio la comisión mucho antes de que tuviera nombre. En pocos siglos, el cristianismo se había extendido por el mundo romano y más allá, hasta Etiopía, Armenia y Persia. Más tarde, monjes irlandeses como Columba llevaron la fe a Escocia, y los misioneros llegaron a muchos de los pueblos del norte de Europa.",
      },
      {
        type: "p",
        text: "Entre los protestantes, el movimiento misionero moderno suele fecharse en 1792, cuando William Carey, un zapatero bautista inglés, publicó un folleto en el que sostenía que la Gran Comisión todavía obligaba a la iglesia. Al año siguiente zarpó hacia la India y pasó décadas traduciendo la Escritura. Otros lo siguieron: Adoniram y Ann Judson en Birmania, Hudson Taylor en el interior de China e innumerables hombres y mujeres menos conocidos, muchos de ellos creyentes locales que evangelizaron a su propio pueblo. En el siglo XX, encuentros como el Congreso de Lausana de 1974 renovaron el llamado a la evangelización mundial, y hoy la mayoría de los cristianos vive fuera de Europa y Norteamérica, muchos de ellos en América Latina.",
      },
      {
        type: "h2",
        text: "Cómo participar hoy",
      },
      {
        type: "ul",
        items: [
          "Haz discípulos donde estás: invita cada semana a un creyente más nuevo a leer contigo un Evangelio mientras toman un café.",
          "Ora de manera específica por los misioneros que apoya tu iglesia y por los pueblos que tienen poco acceso a la Biblia.",
          "Ofrenda con generosidad y sabiduría para la obra del evangelio, en tu país y en el extranjero.",
          "Recibe a los extranjeros e inmigrantes de tu ciudad, que quizá nunca han tenido un amigo cristiano.",
          "Pregúntale a Dios con honestidad si te está llamando a ir, por una temporada o para toda la vida.",
        ],
      },
      {
        type: "h2",
        text: "Una oración por la Gran Comisión",
      },
      {
        type: "p",
        text: "Señor Jesús, toda potestad en el cielo y en la tierra te pertenece. Gracias por enviar a tus discípulos a las naciones y por las personas que llevaron las buenas nuevas hasta que llegaron a mí. Hazme un discípulo fiel que ayude a otros a seguirte. Llena a tu iglesia con el poder de tu Espíritu, abre puertas en cada nación y recuérdanos que estás con nosotros todos los días, hasta el fin del mundo. Amén.",
      },
    ],
  },
  {
    pillar: "biblia",
    slug: "isaias-53-significado",
    title: "Isaías 53 significado: el siervo sufriente",
    description:
      "Isaías 53 explicado: quién es el siervo sufriente, los puntos clave versículo por versículo, cómo lo leen Hechos 8 y 1 Pedro 2, y en qué difieren las lecturas judía y cristiana.",
    keywords:
      "Isaías 53 significado, el siervo sufriente de Isaías, Isaías 53 explicación, Isaías 53 y Jesús, herido fue por nuestras rebeliones",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía del capítulo Isaías 53 y su uso en el Nuevo Testamento.",
    readMinutes: 11,
    faq: [
      {
        q: "¿Quién es el siervo sufriente de Isaías 53?",
        a: "Desde los apóstoles, los cristianos han identificado al siervo con Jesucristo, cuyo rechazo, muerte, sepultura y vindicación coinciden estrechamente con el pasaje. Muchos intérpretes judíos entienden que el siervo es el pueblo de Israel o una figura justa dentro de Israel.",
      },
      {
        q: "¿Dónde comienza Isaías 53?",
        a: "El cántico del siervo comienza en realidad en Isaías 52:13 y llega hasta 53:12. La división en capítulos se añadió mucho después, así que leer desde 52:13 te da el poema completo.",
      },
      {
        q: "¿Isaías 53:5 promete sanidad física?",
        a: "Pedro aplica «por su llaga» principalmente a la sanidad del pecado (1 Pedro 2:24), mientras que Mateo 8:17 relaciona el versículo 4 con el ministerio de sanidad de Jesús. Los cristianos creen que la cruz asegura una sanidad completa al final, pero no que toda enfermedad será quitada en esta vida.",
      },
      {
        q: "¿Cuándo se escribió Isaías 53?",
        a: "Se escribió siglos antes de Jesús. El Gran Rollo de Isaías, de los Rollos del Mar Muerto, copiado alrededor del siglo II a. C., contiene el pasaje completo, lo que confirma que existía mucho antes de los acontecimientos de los Evangelios.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Isaías 53 en la Reina-Valera Antigua (1909)",
        url: "https://www.biblegateway.com/passage/?search=Isa%C3%ADas+53&version=RVA",
      },
      {
        label: "Encyclopaedia Britannica — Rollos del Mar Muerto",
        url: "https://www.britannica.com/topic/Dead-Sea-Scrolls",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Se ha dicho que Isaías 53 es el capítulo más importante del Antiguo Testamento para entender la cruz. Escrito siglos antes del nacimiento de Jesús, describe a un siervo de Dios que es rechazado, herido, que guarda silencio ante sus acusadores, es sepultado con los impíos y luego exaltado. También es uno de los capítulos más debatidos de la Biblia hebrea, leído de manera diferente por judíos y cristianos. Esta guía recorre el poema, resalta los versículos clave, muestra cómo lo usa el Nuevo Testamento y presenta con respeto las principales posturas de interpretación.",
      },
      {
        type: "h2",
        text: "Dónde comienza el cántico: Isaías 52:13–15",
      },
      {
        type: "p",
        text: "La división del capítulo confunde. El poema empieza tres versículos antes, al final de [Isaías 52](/biblia/isaias/52): «He aquí que mi siervo será prosperado, será engrandecido y ensalzado, y será muy sublimado». Dios habla primero, y empieza por el final: el siervo será honrado. Luego viene la sorpresa: «en tanta manera fue desfigurado de los hombres su parecer». El siervo será a la vez ensalzado y desfigurado, y el resultado es que «él rociará muchas gentes». Los reyes cerrarán la boca ante algo que nadie esperaba.",
      },
      {
        type: "p",
        text: "Este es el cuarto de los llamados cánticos del siervo en Isaías 40–55 (los otros suelen identificarse en los capítulos 42, 49 y 50). Juntos presentan a un siervo que trae justicia a las naciones, es luz para los gentiles y acepta el sufrimiento sin volverse atrás.",
      },
      {
        type: "h2",
        text: "Puntos clave versículo por versículo",
      },
      {
        type: "h3",
        text: "Versículos 1–3: sin atractivo y desechado",
      },
      {
        type: "p",
        text: "Ahora la voz cambia a «nosotros». Un grupo de personas confiesa cuánto se equivocó al juzgar al siervo: «¿Quién ha creído a nuestro anuncio? ¿y sobre quién se ha manifestado el brazo de Jehová?». El brazo del Señor, imagen de su poder salvador, se revela en alguien que «subirá cual renuevo delante de él, y como raíz de tierra seca». No tenía majestad exterior. «Despreciado y desechado entre los hombres, varón de dolores, experimentado en quebranto». El poder de Dios llega con apariencia de debilidad.",
      },
      {
        type: "h3",
        text: "Versículos 4–6: el gran intercambio",
      },
      {
        type: "p",
        text: "Aquí está el corazón del poema. «Ciertamente llevó él nuestras enfermedades, y sufrió nuestros dolores; y nosotros le tuvimos por azotado, por herido de Dios y abatido». Los espectadores suponían que el siervo era castigado por sus propias faltas. Luego amanece la verdad: «Mas él herido fue por nuestras rebeliones, molido por nuestros pecados: el castigo de nuestra paz sobre él; y por su llaga fuimos nosotros curados». El siervo sufre en lugar de otros. El versículo 6 amplía la confesión a todos: «Todos nosotros nos descarriamos como ovejas, cada cual se apartó por su camino: mas Jehová cargó en él el pecado de todos nosotros». La teología protestante llama a esto expiación sustitutiva, y pocos pasajes lo expresan con tanta claridad.",
      },
      {
        type: "h3",
        text: "Versículos 7–9: callado, cortado y sepultado",
      },
      {
        type: "p",
        text: "«Como cordero fue llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió su boca». El siervo no se defiende. Fue «cortado de la tierra de los vivientes» mediante un juicio injusto. El versículo 9 añade un detalle sorprendente: «Y dispúsose con los impíos su sepultura, mas con los ricos fue en su muerte; porque nunca hizo él maldad, ni hubo engaño en su boca». Los Evangelios registran que Jesús fue crucificado entre malhechores y sepultado en la tumba de José de Arimatea, un hombre rico.",
      },
      {
        type: "h3",
        text: "Versículos 10–12: una ofrenda que termina en victoria",
      },
      {
        type: "p",
        text: "La última estrofa revela el propósito de Dios detrás del sufrimiento: «Con todo eso Jehová quiso quebrantarlo». No es crueldad, sino el plan de la redención, pues su vida se convierte en «expiación por el pecado». Entonces el poema hace algo notable para una figura que ha muerto: «verá linaje, vivirá por largos días». Después de su sufrimiento, «del trabajo de su alma verá y será saciado». Los cristianos leen esto como una señal de la resurrección. El versículo 11 usa el lenguaje de la justificación: «con su conocimiento justificará mi siervo justo a muchos, y él llevará las iniquidades de ellos». El cántico se cierra con el siervo orando por los transgresores, las mismas personas por las que murió.",
      },
      {
        type: "h2",
        text: "Cómo lee el Nuevo Testamento Isaías 53",
      },
      {
        type: "p",
        text: "En [Hechos 8](/biblia/hechos/8), un funcionario de la corte etíope regresa a casa desde Jerusalén leyendo a Isaías en voz alta. El pasaje que lee se cita según el Antiguo Testamento griego: «Como oveja a la muerte fue llevado; y como cordero mudo delante del que le trasquila, así no abrió su boca». Él le hace a Felipe la pregunta que todo lector del capítulo debe enfrentar: «¿de quién el profeta dice esto? ¿de sí, ó de otro alguno?». Lucas registra la respuesta: «Entonces Felipe, abriendo su boca, y comenzando desde esta escritura, le anunció el evangelio de Jesús». El funcionario cree y es bautizado ese mismo día.",
      },
      {
        type: "p",
        text: "Pedro, al escribir a creyentes que sufrían injustamente, entreteje el capítulo en su exhortación: «El cual mismo llevó nuestros pecados en su cuerpo sobre el madero, para que nosotros siendo muertos a los pecados, vivamos a la justicia: por la herida del cual habéis sido sanados. Porque vosotros erais como ovejas descarriadas; mas ahora habéis vuelto al Pastor y Obispo de vuestras almas» (1 Pedro 2:24–25). Pedro toma las heridas, la sanidad y las ovejas descarriadas de Isaías 53 y las aplica a Cristo. Otros ecos en el Nuevo Testamento incluyen Mateo 8:17, Lucas 22:37, Juan 12:38 y Romanos 10:16. El mismo Jesús dijo en la última cena que debía cumplirse en él lo que está escrito: «Y con los malos fue contado» (Lucas 22:37).",
      },
      {
        type: "h2",
        text: "Lecturas judías y cristianas",
      },
      {
        type: "p",
        text: "Conviene saber que Isaías 53 se entiende de otra manera en la tradición judía. Desde la Edad Media, muchos comentaristas judíos prominentes, entre ellos Rashi, han identificado al siervo con el pueblo de Israel, que sufrió entre las naciones y cuya vindicación asombrará a los reyes de la tierra. Isaías sí llama a Israel siervo de Dios en varios lugares, como 41:8 y 49:3, así que esta postura tiene raíces textuales reales. Algunas fuentes judías anteriores, incluidos ciertos pasajes del Targum y del Talmud, relacionaron partes del capítulo con el Mesías, aunque no con uno que muere y resucita en el sentido cristiano.",
      },
      {
        type: "p",
        text: "Los cristianos responden que, dentro de los cánticos del siervo, el siervo también tiene una misión hacia Israel (49:5–6), y que la figura del capítulo 53 es inocente, sufre voluntariamente y muere por los pecados de otros, rasgos que encajan mejor con un individuo que con una nación. Lo más decisivo es que los apóstoles, que eran judíos, leyeron el pasaje como cumplido en Jesús. Estos desacuerdos son serios, y es mejor conversarlos con humildad y amistad que con desprecio. Los cristianos deben recordar la larga historia de maltrato contra el pueblo judío por parte de quienes decían llevar el nombre de Cristo, y acercarse a la conversación con honestidad y amor.",
      },
      {
        type: "h2",
        text: "Vivir a la luz de Isaías 53",
      },
      {
        type: "ul",
        items: [
          "Lee todo el poema, de 52:13 a 53:12, de una sola vez antes de concentrarte en versículos sueltos.",
          "Léelo junto con los relatos de la Pasión en los Evangelios durante la Semana Santa.",
          "Deja que el versículo 6 te lleve a una confesión honesta, y luego que el versículo 5 te lleve a la gratitud.",
          "Cuando sufras injustamente, recuerda que Pedro usó este capítulo para consolar a personas exactamente en esa situación.",
        ],
      },
      {
        type: "p",
        text: "Para saber más sobre cómo la muerte de Cristo nos lleva a Dios, consulta nuestra guía sobre [qué es el evangelio](/protestantismo/que-es-el-evangelio) y lee el capítulo completo de [Isaías 53](/biblia/isaias/53).",
      },
      {
        type: "h2",
        text: "Una oración desde Isaías 53",
      },
      {
        type: "p",
        text: "Señor Jesús, me he descarriado como oveja y me he apartado por mi propio camino. Gracias porque fuiste herido por mis rebeliones y molido por mis pecados, y porque por tu llaga he sido curado. Guardaste silencio ante tus acusadores para que yo pudiera ser declarado justo. Ayúdame a volver a ti, el Pastor y Obispo de mi alma, y a vivir para la justicia cada día. Amén.",
      },
    ],
  },
  {
    pillar: "biblia",
    slug: "salmo-27-significado",
    title: "Salmo 27 significado: Jehová es mi luz",
    description:
      "El Salmo 27 explicado: «mi luz y mi salvación», la única cosa que David pidió, buscar el rostro de Dios y por qué el salmo termina con el llamado a esperar en Jehová.",
    keywords:
      "Salmo 27 significado, Jehová es mi luz y mi salvación, Salmo 27 explicación, aguarda a Jehová Salmo 27:14, una cosa he demandado a Jehová",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía del Salmo 27 versículo por versículo.",
    readMinutes: 9,
    faq: [
      {
        q: "¿Qué dice el Salmo 27:1?",
        a: "En la Reina-Valera 1909: «Jehová es mi luz y mi salvación: ¿de quién temeré? Jehová es la fortaleza de mi vida: ¿de quién he de atemorizarme?». Muchas traducciones modernas traducen el nombre divino como «el Señor».",
      },
      {
        q: "¿Cuál es la única cosa que David pidió en el Salmo 27?",
        a: "En el versículo 4 pide estar en la casa de Jehová todos los días de su vida, contemplar su hermosura e inquirir en su templo. Por encima de la seguridad o la victoria, quiere cercanía con Dios.",
      },
      {
        q: "¿Quién escribió el Salmo 27?",
        a: "El encabezado se lo atribuye a David. Las referencias del salmo a ejércitos, testigos falsos y enemigos encajan con las muchas temporadas de peligro en la vida de David, aunque no se menciona un acontecimiento específico.",
      },
      {
        q: "¿Qué significa esperar en el Señor?",
        a: "En los salmos, esperar es una confianza activa, no una resignación pasiva. Significa seguir orando, obedeciendo y esperando mientras la respuesta de Dios todavía no llega; por eso el versículo 14 une la espera con esforzarse y alentar el corazón.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Salmo 27 en la Reina-Valera Antigua (1909)",
        url: "https://www.biblegateway.com/passage/?search=Salmos+27&version=RVA",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "El Salmo 27 es un cántico para personas que tienen miedo y se niegan a dejar que el temor tenga la última palabra. Comienza con una de las declaraciones de confianza más audaces del Salterio, a mitad de camino se convierte en una súplica urgente de ayuda y termina diciéndole al lector que espere. Ese movimiento de la confianza a la petición y a la paciencia es lo que hace al salmo tan honesto. La fe del Salmo 27 no es una línea recta hacia arriba. Es un corazón que sigue volviendo a Dios mientras los enemigos todavía están cerca.",
      },
      {
        type: "p",
        text: "La Reina-Valera 1909 usa el nombre divino Jehová donde muchas Biblias modernas escriben «el Señor» o «el SEÑOR». Ambos apuntan al nombre del pacto que Dios reveló a Moisés. Puedes leer todo el poema en el [Salmo 27](/biblia/salmos/27).",
      },
      {
        type: "h2",
        text: "Versículos 1–3: luz, salvación y fortaleza",
      },
      {
        type: "p",
        text: "«Jehová es mi luz y mi salvación: ¿de quién temeré? Jehová es la fortaleza de mi vida: ¿de quién he de atemorizarme?». David usa tres imágenes. La luz ahuyenta las tinieblas y muestra el camino. La salvación significa ser rescatado del peligro. La fortaleza es una plaza fuerte donde una persona perseguida puede esconderse. Cada imagen es personal: mi luz, mi salvación, la fortaleza de mi vida. Es el único lugar del Antiguo Testamento donde a Dios se le llama directamente «mi luz», una imagen que el Nuevo Testamento retoma cuando Jesús dice que él es la luz del mundo.",
      },
      {
        type: "p",
        text: "Las dos preguntas no buscan información. Son un desafiante encogimiento de hombros ante cualquier amenaza. Luego David recuerda el pasado, cuando los malignos «tropezaron y cayeron», y proyecta esa confianza hacia el futuro: «Aunque se asiente campo contra mí, no temerá mi corazón: aunque contra mí se levante guerra, yo en esto confío». El recuerdo de la fidelidad de Dios se convierte en combustible para el valor.",
      },
      {
        type: "h2",
        text: "Versículos 4–6: una sola cosa",
      },
      {
        type: "p",
        text: "«Una cosa he demandado a Jehová, ésta buscaré: que esté yo en la casa de Jehová todos los días de mi vida, para contemplar la hermosura de Jehová, y para inquirir en su templo». En medio de un salmo sobre enemigos, la petición más profunda de David no es la victoria. Es Dios mismo. Quiere vivir en la presencia de Dios, contemplar su hermosura y buscar su dirección. Esa prioridad reordena todo lo demás. La seguridad importa, pero no es lo principal.",
      },
      {
        type: "p",
        text: "Jesús le dijo algo parecido a Marta en Lucas 10, cuando le explicó que solo una cosa es necesaria y que María había escogido la buena parte al sentarse a sus pies. Una vida ocupada y ansiosa puede desplazar esa única cosa. El Salmo 27:4 invita a un deseo más sencillo. Luego los versículos 5–6 explican por qué la cercanía con Dios es también el lugar más seguro: «Porque él me esconderá en su tabernáculo en el día del mal; ocultaráme en lo reservado de su pabellón; pondráme en alto sobre una roca». El resultado es adoración: «cantaré y salmearé a Jehová».",
      },
      {
        type: "h2",
        text: "Versículos 7–12: cambia el tono",
      },
      {
        type: "p",
        text: "De pronto la voz confiada se convierte en un clamor: «Oye, oh Jehová, mi voz con que a ti clamo; y ten misericordia de mí, respóndeme». Algunos eruditos han sugerido que el Salmo 27 eran originalmente dos poemas, pero el cambio tiene mucho sentido como una sola oración. La fe verdadera a menudo habla con audacia acerca de Dios y, un momento después, le suplica. El salmo da permiso para ambas cosas.",
      },
      {
        type: "p",
        text: "El versículo 8 es un pequeño diálogo: «Mi corazón ha dicho de ti: Buscad mi rostro. Tu rostro buscaré, oh Jehová». Aquí la oración comienza con la invitación de Dios, y el corazón simplemente responde que sí. Buscar el rostro de alguien es desear su atención personal y su favor, no solo su ayuda. Por eso la siguiente línea es tan cruda: «No escondas tu rostro de mí».",
      },
      {
        type: "p",
        text: "El versículo 10 es uno de los más tiernos de los Salmos: «Aunque mi padre y mi madre me dejaran, Jehová con todo me recogerá». Ya sea que David hable literalmente o use la imagen más fuerte posible del abandono, la promesa es clara. Aunque fallen los lazos humanos más cercanos, Dios recibe a su hijo. Muchos lectores que han sufrido el rechazo de su familia han encontrado en este versículo un salvavidas. David también pide dirección, «Enséñame, oh Jehová, tu camino, y guíame por senda de rectitud», y protección contra los testigos falsos y «los que respiran crueldad».",
      },
      {
        type: "h2",
        text: "Versículos 13–14: todavía confiado, todavía esperando",
      },
      {
        type: "p",
        text: "«Hubiera yo desmayado, si no creyese que tengo de ver la bondad de Jehová en la tierra de los vivientes». Las palabras «si no creyese» llevan el peso de todo lo anterior. Después de los clamores y las acusaciones falsas, David no ha perdido la esperanza. Espera ver la bondad de Dios no solo en la vida venidera, sino aquí, en la tierra de los vivientes. Los cristianos sostienen ambas esperanzas: evidencias diarias de la bondad de Dios ahora y la plenitud de su bondad en la nueva creación.",
      },
      {
        type: "p",
        text: "El salmo termina con David hablándose a sí mismo, o quizá a cada lector: «Aguarda a Jehová; esfuérzate, y aliéntese tu corazón: sí, espera a Jehová». El mandato de esperar aparece dos veces y enmarca el llamado al valor. Esperar no es rendirse. Es el acto valiente de negarse a tomar las cosas en tus propias manos mientras Dios obra. Isaías 40:31 hace una promesa parecida a los que esperan, y nuestra guía sobre [Isaías 40:31](/biblia/isaias-40-31-significado) la explora con más detalle.",
      },
      {
        type: "h2",
        text: "Orar el Salmo 27 hoy",
      },
      {
        type: "ul",
        items: [
          "Nombra tus temores con honestidad y luego responde a cada uno en voz alta con el versículo 1.",
          "Pregúntate en qué se ha convertido tu «una cosa» y lleva el versículo 4 a Dios como una petición para reordenar tus deseos.",
          "Cuando Dios parezca distante, ora los versículos 8–9 palabra por palabra; el salmo te da lenguaje cuando el tuyo se agota.",
          "Si tu familia te ha herido, lee despacio el versículo 10 y deja que la bienvenida de Dios hable más fuerte que el rechazo humano.",
          "Termina cada tiempo de oración con el versículo 14, eligiendo esperar con valor en lugar de preocuparte.",
        ],
      },
      {
        type: "p",
        text: "El Salmo 27 combina bien con el [Salmo 23](/estudio-biblico/salmo-23-significado), donde el Señor es pastor en el valle, y con el [Salmo 46:10](/biblia/salmo-46-10-significado), que llama al pueblo de Dios a estar quieto. Si el temor te presiona con fuerza ahora mismo, nuestra [oración para la ansiedad y la paz](/oraciones/oracion-para-la-ansiedad-y-la-paz) puede ayudarte a poner este salmo en palabras.",
      },
      {
        type: "h2",
        text: "Una oración desde el Salmo 27",
      },
      {
        type: "p",
        text: "Señor, tú eres mi luz y mi salvación, la fortaleza de mi vida. Cuando el temor me rodee, recuérdame que no tengo por qué tener miedo. Haz que la única cosa que busque sea estar cerca de ti, contemplar tu hermosura y conocer tu voluntad. Cuando parezcas escondido, ayuda a mi corazón a responder a tu invitación de buscar tu rostro. Dame valor para esperarte, confiado en que veré tu bondad en la tierra de los vivientes. En el nombre de Jesús, amén.",
      },
    ],
  },
];
