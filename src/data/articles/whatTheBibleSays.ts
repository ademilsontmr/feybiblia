import type { ProtestantArticle } from "../articleTypes";

/**
 * "What does the Bible say about…" guides for common Christian living questions
 * (tattoos, divorce, alcohol, tithing).
 * Scripture quotations: Reina-Valera 1909 (public domain).
 */

const WEB_SOURCE = {
  label: "Reina-Valera 1909 (dominio público) — eBible.org",
  url: "https://ebible.org/find/details.php?id=spaRV1909",
};

export const whatTheBibleSaysArticles: ProtestantArticle[] = [
  {
    pillar: "vida-cristiana",
    slug: "que-dice-la-biblia-sobre-los-tatuajes",
    title: "¿Qué dice la Biblia sobre los tatuajes?",
    description:
      "¿Tatuarse es pecado? Levítico 19:28 leído en su contexto, la ley ceremonial y la ley moral, la libertad cristiana y preguntas sabias antes de hacerte un tatuaje.",
    keywords:
      "qué dice la Biblia sobre los tatuajes, es pecado tatuarse, Levítico 19:28 tatuajes, puede un cristiano tatuarse, versículo bíblico sobre tatuajes",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía sobre Levítico 19:28 y la libertad cristiana frente a los tatuajes.",
    readMinutes: 8,
    faq: [
      {
        q: "¿Hacerse un tatuaje es pecado para los cristianos?",
        a: "La mayoría de los maestros protestantes concluyen que un tatuaje no es pecado en sí mismo. Levítico 19:28 prohibía marcas ligadas a ritos paganos de luto en el antiguo Israel. Lo que importa hoy es el motivo, el contenido, la conciencia y el amor por los demás.",
      },
      {
        q: "¿Qué dice exactamente Levítico 19:28?",
        a: "En la Reina-Valera 1909 dice: «Y no haréis rasguños en vuestra carne por un muerto, ni imprimiréis en vosotros señal alguna: Yo Jehová». El versículo está entre leyes que separaban a Israel de las prácticas religiosas cananeas, especialmente de los rituales por los muertos.",
      },
      {
        q: "¿La frase «tu cuerpo es templo» descarta los tatuajes?",
        a: "1 Corintios 6:19–20 trata sobre la pureza sexual y sobre pertenecer a Dios, no sobre el arte corporal. Sí llama a los creyentes a glorificar a Dios con su cuerpo, lo cual es una buena pregunta para cualquier decisión sobre un tatuaje, pero no lo prohíbe directamente.",
      },
      {
        q: "¿Y si mis padres o mi iglesia piensan que los tatuajes están mal?",
        a: "Toma en serio su preocupación y conversa con respeto. Pablo pide a los creyentes que no usen su libertad de una manera que hiera a otros (Romanos 14). A veces esperar, o decidir no hacerlo, es el camino más amoroso.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Levítico 19 (Reina-Valera 1909)",
        url: "https://www.biblegateway.com/passage/?search=Lev%C3%ADtico+19&version=RVA",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Una adolescente le muestra a su pastor de jóvenes el dibujo de una cruz que quiere tatuarse en la muñeca. Un exmilitar se pregunta si la insignia de su unidad en el brazo desagrada a Dios. Una madre se preocupa en silencio por el brazo tatuado de su hijo. Pocos temas despiertan tantas emociones en los pasillos de la iglesia como los tatuajes, y casi todo el debate vuelve a un solo versículo de Levítico. Leer ese versículo con cuidado, y luego leer el resto de la Biblia, da una respuesta mucho más serena y clara que los lemas de cualquiera de los dos bandos.",
      },
      {
        type: "h2",
        text: "La pregunta sobre los tatuajes en palabras sencillas",
      },
      {
        type: "p",
        text: "Los cristianos quieren saber dos cosas. Primero, ¿prohíbe la Biblia los tatuajes a los creyentes de hoy? Segundo, aunque no los prohíba, ¿es sabio hacerse uno? Son preguntas distintas. La primera trata del mandato de Dios; la segunda, del discernimiento dentro de la libertad. Confundirlas lleva al legalismo, donde el gusto personal se convierte en regla para todos, o al descuido, donde no se evalúa nada.",
      },
      {
        type: "h2",
        text: "Levítico 19:28 en su contexto",
      },
      {
        type: "p",
        text: "Este es el versículo junto con los dos que lo preceden en [Levítico 19](/biblia/levitico/19):",
      },
      {
        type: "ul",
        items: [
          "«No comeréis cosa alguna con sangre. No seréis agoreros, ni adivinaréis». (Levítico 19:26)",
          "«No cortaréis en redondo las extremidades de vuestras cabezas, ni dañarás la punta de tu barba». (Levítico 19:27)",
          "«Y no haréis rasguños en vuestra carne por un muerto, ni imprimiréis en vosotros señal alguna: Yo Jehová». (Levítico 19:28)",
        ],
      },
      {
        type: "p",
        text: "Observa en qué compañía aparece el versículo. La adivinación, un corte de cabello particular, la barba recortada y las heridas hechas «por un muerto» apuntan a las costumbres religiosas de las naciones vecinas, especialmente a sus ritos de duelo y a sus intentos de comunicarse con los difuntos o aplacarlos. Las marcas del versículo 28 estaban ligadas a esas prácticas. Dios estaba formando un pueblo que lloraría, adoraría e incluso se arreglaría de una manera que anunciara que le pertenecía solo a Él, no a los dioses de Canaán.",
      },
      {
        type: "p",
        text: "El mismo capítulo dice: «Tu haza no sembrarás con mistura de semillas, y no te pondrás vestidos con mezcla de diversas cosas» (Levítico 19:19). Muy pocos cristianos piensan que una camisa de algodón y poliéster sea pecado. Eso debería hacernos cuidadosos antes de sacar el versículo 28 de su capítulo y aplicarlo directamente mientras ignoramos los versículos que lo rodean.",
      },
      {
        type: "h2",
        text: "La ley ceremonial y la ley moral",
      },
      {
        type: "p",
        text: "La teología protestante ha distinguido desde hace mucho entre la ley moral, que refleja el carácter inmutable de Dios (no matarás, no hurtarás, ama a tu prójimo), y las leyes ceremoniales y civiles que gobernaban a Israel como nación y apuntaban a Cristo. Levítico 19 mezcla ambas: el versículo 18 manda «amarás a tu prójimo como a ti mismo», algo que Jesús repite, mientras que el versículo 19 regula semillas y telas.",
      },
      {
        type: "p",
        text: "El Nuevo Testamento enseña que las señales distintivas del antiguo pacto se han cumplido. Pablo escribe: «Por tanto, nadie os juzgue en comida, ó en bebida, ó en parte de día de fiesta, ó de nueva luna, ó de sábados: lo cual es la sombra de lo por venir; mas el cuerpo es de Cristo» (Colosenses 2:16–17). Como la prohibición del versículo 28 estaba ligada a ritos paganos de luto y a la identidad particular de Israel, la mayoría de los intérpretes protestantes la ubican del lado ceremonial. El principio moral que la sostiene —no participar en la adoración falsa— sigue vigente.",
      },
      {
        type: "h2",
        text: "Lo que la Biblia no dice sobre los tatuajes",
      },
      {
        type: "ul",
        items: [
          "Nunca menciona los tatuajes decorativos modernos tal como existen hoy, elegidos por arte, memoria o identidad.",
          "No enseña que una persona tatuada sea menos salva, menos santa o menos bienvenida a la Mesa del Señor.",
          "No hace de la apariencia exterior la medida del corazón; Dios le dijo a Samuel que el hombre mira lo que está delante de sus ojos, «mas Jehová mira el corazón» (1 Samuel 16:7).",
          "No exige que quien se arrepiente de un tatuaje lo elimine para ser perdonado.",
        ],
      },
      {
        type: "h2",
        text: "La libertad cristiana y sus límites",
      },
      {
        type: "p",
        text: "«Estad, pues, firmes en la libertad con que Cristo nos hizo libres», dice Pablo (Gálatas 5:1). La libertad en Cristo es real. Pero Pablo enseña enseguida que la libertad existe para el amor, no para la exhibición personal. En otro debate, sobre la comida, escribió: «Todo me es lícito, mas no todo conviene: todo me es lícito, mas no todo edifica» (1 Corintios 10:23). Y termina esa discusión con un principio que se aplica perfectamente a los tatuajes: «Si pues coméis, ó bebéis, ó hacéis otra cosa, hacedlo todo a gloria de Dios» (1 Corintios 10:31).",
      },
      {
        type: "p",
        text: "Muchos creyentes sinceros, a menudo de generaciones mayores o de ciertas culturas, todavía ven los tatuajes como algo rebelde o mundano. Otros los ven como una forma creativa de dar testimonio. Romanos 14 pide a ambos grupos que no se menosprecien ni se juzguen. Quien no está plenamente convencido debe abstenerse, porque «todo lo que no es de fe, es pecado» (Romanos 14:23). Quien sí está convencido debe seguir siendo amable con quienes no están de acuerdo.",
      },
      {
        type: "h2",
        text: "Preguntas de sabiduría antes de tatuarte",
      },
      {
        type: "ul",
        items: [
          "Motivo: ¿Lo hago para honrar a Dios, marcar un momento significativo, o solo para provocar o encajar?",
          "Contenido: ¿Me alegraría que Jesús leyera estas palabras o viera esta imagen? ¿Celebra algo que la Escritura llama malo?",
          "Permanencia: ¿Seguirá reflejando quién quiero ser dentro de veinte o cuarenta años?",
          "Relaciones: Si vivo en casa de mis padres o estoy bajo autoridad, ¿he honrado a mis padres, a mi cónyuge o a mi empleador conversando con ellos?",
          "Testimonio: En mi entorno, ¿abrirá esto puertas para hablar de Cristo o las cerrará?",
          "Mayordomía: ¿Es razonable el costo, y el estudio es seguro e higiénico, sabiendo que mi cuerpo pertenece a Dios (1 Corintios 6:19–20)?",
        ],
      },
      {
        type: "p",
        text: "Si ya tienes tatuajes de los que te arrepientes, recuerda que la gracia cubre el pasado. Algunos creyentes eligen cubrirlos o eliminarlos; otros dejan que la tinta antigua forme parte de su testimonio de lo que Dios ha cambiado. Ambas cosas pueden hacerse en libertad. Si todavía estás orando por una decisión, lee despacio [Levítico 19](/biblia/levitico/19) y [1 Corintios 10](/biblia/1-corintios/10), y conversa con un creyente maduro de tu confianza.",
      },
      {
        type: "h2",
        text: "Una oración por discernimiento",
      },
      {
        type: "p",
        text: "Señor, gracias porque te pertenezco en cuerpo y espíritu. Examina mi corazón y muéstrame mis verdaderos motivos. Dame sabiduría para usar mi libertad para Tu gloria y para el bien de los demás, y guárdame de juzgar a los hermanos y hermanas que deciden de otra manera. Sean cuales sean las marcas que lleve en la piel, que mi vida lleve la marca más clara de Tu gracia. En el nombre de Jesús, amén.",
      },
    ],
  },
  {
    pillar: "vida-cristiana",
    slug: "que-dice-la-biblia-sobre-el-divorcio",
    title: "¿Qué dice la Biblia sobre el divorcio?",
    description:
      "Qué dice la Biblia sobre el divorcio: Malaquías 2, Mateo 19, 1 Corintios 7 y las posturas protestantes sobre adulterio, abandono, nuevas nupcias y abuso.",
    keywords:
      "qué dice la Biblia sobre el divorcio, causas bíblicas de divorcio, divorcio y nuevo matrimonio en la Biblia, Mateo 19 divorcio, es pecado divorciarse",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía sobre el divorcio, las segundas nupcias, el abuso y la gracia en las Escrituras.",
    readMinutes: 10,
    faq: [
      {
        q: "¿La Biblia permite el divorcio?",
        a: "La Escritura presenta el matrimonio como un pacto para toda la vida y trata el divorcio como una tragedia. Muchas iglesias protestantes, siguiendo Mateo 19:9 y 1 Corintios 7:15, reconocen la infidelidad sexual y el abandono por parte de un cónyuge no creyente como situaciones en las que el divorcio está permitido, aunque nunca es obligatorio.",
      },
      {
        q: "¿Puede volver a casarse un cristiano divorciado?",
        a: "Los protestantes difieren. Muchos sostienen que una persona divorciada por causas bíblicas es libre de volver a casarse. Otros creen que un nuevo matrimonio solo es permitido tras la muerte del cónyuge. Habla con tu pastor y estudia los textos con cuidado, pero ten la certeza de que los creyentes divorciados son miembros plenos de la familia de Dios.",
      },
      {
        q: "¿Qué debo hacer si mi cónyuge me maltrata?",
        a: "Tu seguridad es lo primero. Ve a un lugar seguro, comunícate con los servicios de emergencia de tu país si estás en peligro y busca apoyo especializado en violencia doméstica (en Estados Unidos, la Línea Nacional sobre la Violencia Doméstica, con atención en español, es el 1-800-799-7233). Dios no te pide que te quedes donde corres peligro. Busca ayuda de personas de confianza y de un pastor que tome en serio el abuso.",
      },
      {
        q: "¿Dios odia a las personas divorciadas?",
        a: "No. Malaquías 2 condena el trato desleal y violento hacia el cónyuge, no a las personas que lo sufren. El evangelio ofrece perdón y un nuevo comienzo a todos, incluidos aquellos cuyo matrimonio ha terminado.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Confesión de Fe de Westminster, capítulo 24 (Del matrimonio y el divorcio) — OPC",
        url: "https://www.opc.org/wcf.html",
      },
      {
        label: "Bible Gateway — Mateo 19 (Reina-Valera 1909)",
        url: "https://www.biblegateway.com/passage/?search=Mateo+19&version=RVA",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "El divorcio rara vez llega como una pregunta teológica abstracta. Llega como una noche de insomnio, una carta de un abogado, un hijo que pregunta por qué papá se fue de la casa o un temor silencioso de que Dios se haya alejado. Algunos lectores intentan salvar su matrimonio; otros lloran uno que ya terminó; y otros se preguntan si se les permite salir de un hogar peligroso. La Escritura les habla a todos, con seriedad sobre el matrimonio y con ternura hacia los heridos.",
      },
      {
        type: "p",
        text: "Si estás en peligro ahora mismo, por favor deja de leer y ponte a salvo. Llama a los servicios de emergencia de tu país o, en Estados Unidos, a la Línea Nacional sobre la Violencia Doméstica al 1-800-799-7233. Nada en la Biblia te obliga a permanecer donde te están haciendo daño.",
      },
      {
        type: "h2",
        text: "La pregunta sobre el divorcio, planteada con claridad",
      },
      {
        type: "p",
        text: "Los cristianos preguntan: ¿Se permite el divorcio en algún caso? Si es así, ¿por qué causas? ¿Puede una persona divorciada volver a casarse? ¿Y cómo debe tratar la iglesia a quienes han visto romperse su matrimonio? Las iglesias protestantes coinciden en una visión elevada del matrimonio, pero responden a estas preguntas específicas de maneras algo distintas. Una lectura justa de los pasajes clave ayuda a entender por qué.",
      },
      {
        type: "h2",
        text: "Malaquías 2: fidelidad al pacto",
      },
      {
        type: "p",
        text: "En tiempos de Malaquías, los hombres de Israel abandonaban a las esposas con las que se habían casado en su juventud. Dios rechazó su adoración «porque Jehová ha atestiguado entre ti y la mujer de tu mocedad, contra la cual tú has sido desleal, siendo ella tu compañera, y la mujer de tu pacto» (Malaquías 2:14). Luego viene la frase que muchos citan: «Jehová Dios de Israel ha dicho que él aborrece que sea repudiada; y cubra la iniquidad con su vestido» (Malaquías 2:16).",
      },
      {
        type: "p",
        text: "El blanco de la ira de Dios es el cónyuge desleal que desecha a una pareja fiel. El pasaje defiende a la esposa abandonada. Nunca debe usarse para avergonzar a una víctima ni para mantener a alguien encadenado a una persona que está rompiendo el pacto mediante la crueldad.",
      },
      {
        type: "h2",
        text: "Jesús en Mateo 19",
      },
      {
        type: "p",
        text: "Los fariseos le preguntaron a Jesús: «¿Es lícito al hombre repudiar a su mujer por cualquiera causa?» (Mateo 19:3). Los rabinos de la época debatían qué tan ampliamente debía leerse Deuteronomio 24:1. Jesús se remontó más atrás, a la creación: «Así que, no son ya más dos, sino una carne: por tanto, lo que Dios juntó, no lo aparte el hombre» (Mateo 19:6). Cuando ellos apelaron a Moisés, respondió: «Por la dureza de vuestro corazón Moisés os permitió repudiar a vuestras mujeres: mas al principio no fue así» (Mateo 19:8).",
      },
      {
        type: "p",
        text: "Luego añadió: «Y yo os digo que cualquiera que repudiare a su mujer, si no fuere por causa de fornicación, y se casare con otra, adultera» (Mateo 19:9; compara Mateo 5:32). Jesús elevó la norma muy por encima del divorcio fácil de su tiempo, pero también nombró una excepción. La infidelidad sexual destroza la unión de una sola carne de una manera que puede liberar al cónyuge inocente. Puedes leer todo el diálogo en [Mateo 19](/biblia/mateo/19).",
      },
      {
        type: "h2",
        text: "Pablo en 1 Corintios 7",
      },
      {
        type: "p",
        text: "Pablo repite la enseñanza del Señor de que los cónyuges no deben separarse, y que si lo hacen, la mujer «se quede sin casar, ó reconcíliese con su marido» (1 Corintios 7:11). Luego aborda una situación nueva: un creyente casado con un no creyente. Si el cónyuge no creyente está dispuesto a quedarse, el creyente no debe dejarlo. «Pero si el infiel se aparta, apártese: que no es el hermano ó la hermana sujeto a servidumbre en semejante caso; antes a paz nos llamó Dios» (1 Corintios 7:15). Lee el capítulo completo en [1 Corintios 7](/biblia/1-corintios/7).",
      },
      {
        type: "h2",
        text: "Cómo han aplicado los protestantes estos textos",
      },
      {
        type: "p",
        text: "Muchas tradiciones protestantes reconocen dos causas por las que el divorcio está permitido, aunque nunca mandado: el adulterio y el abandono. La Confesión de Fe de Westminster (capítulo 24) lo enseña así, y describe el abandono deliberado que no puede remediarse como causa suficiente para disolver el vínculo. Donde el arrepentimiento es real, la reconciliación siempre es la primera esperanza.",
      },
      {
        type: "ul",
        items: [
          "Postura de la permanencia: algunos evangélicos sostienen que el matrimonio solo termina con la muerte, de modo que la persona divorciada debe permanecer soltera mientras viva su excónyuge.",
          "Postura de las dos causas: muchas iglesias reformadas, bautistas y evangélicas permiten el divorcio, y un nuevo matrimonio para la parte inocente, después del adulterio o el abandono.",
          "Postura amplia del pacto: varios pastores y estudiosos sostienen que el abuso persistente es en sí mismo una forma de abandonar los votos de amar y cuidar, y que equivale a romper el pacto.",
        ],
      },
      {
        type: "p",
        text: "Hay cristianos de buena fe en cada una de estas posturas. Sea cual sea la enseñanza de tu iglesia sobre las segundas nupcias, sus líderes deberían aplicarla con humildad y cuidado por las personas reales.",
      },
      {
        type: "h2",
        text: "El abuso y la seguridad",
      },
      {
        type: "p",
        text: "Digámoslo con claridad: si tu cónyuge te golpea, te amenaza, te coacciona sexualmente o te controla por medio del miedo, debes buscar seguridad y ayuda. Irte para protegerte a ti y a tus hijos no es rebelarte contra Dios. La Escritura condena repetidamente la violencia y la opresión, y el mismo Malaquías relaciona la deslealtad hacia el cónyuge con la iniquidad que cubre el vestido. Separarse por seguridad es sabio y correcto. Comunícate con los servicios de emergencia o con un programa contra la violencia doméstica, documenta lo que está pasando y cuéntaselo a amigos de confianza y a un pastor que te crea. Una iglesia que presiona a una víctima para que regrese a un hogar inseguro no está siguiendo a Cristo.",
      },
      {
        type: "h2",
        text: "Lo que la Biblia no dice sobre el divorcio",
      },
      {
        type: "ul",
        items: [
          "No llama al divorcio el pecado imperdonable ni excluye a las personas divorciadas de la vida de la iglesia.",
          "No ordena a nadie someterse a la violencia con el pretexto de mantener unido un matrimonio.",
          "No culpa al cónyuge abandonado o traicionado por las decisiones de la otra persona.",
          "No trata a los hijos de padres divorciados como miembros de segunda clase en la familia de Dios.",
        ],
      },
      {
        type: "h2",
        text: "Gracia para los divorciados",
      },
      {
        type: "p",
        text: "Muchos lectores cargan con culpa por su parte en un matrimonio que terminó. Otros cargan heridas que no merecían. El evangelio habla a ambos. Pablo les recordó a los corintios, muchos de los cuales tenían un pasado complicado: «Y esto erais algunos: mas ya sois lavados, mas ya sois santificados, mas ya sois justificados en el nombre del Señor Jesús, y por el Espíritu de nuestro Dios» (1 Corintios 6:11). Y el salmista promete que Dios «sana a los quebrantados de corazón, y liga sus heridas» (Salmo 147:3). Si te cuesta perdonar o recibir perdón, nuestros [versículos bíblicos sobre el perdón](/vida-cristiana/versiculos-biblicos-sobre-el-perdon) pueden ayudarte.",
      },
      {
        type: "ul",
        items: [
          "Si tu matrimonio atraviesa dificultades pero es seguro, busca pronto a un consejero y a tu pastor; consulta nuestra guía sobre los [principios bíblicos del matrimonio cristiano](/vida-cristiana/matrimonio-cristiano-principios-biblicos).",
          "Si estás divorciado, busca una comunidad de iglesia donde puedas hacer tu duelo con honestidad y servir con libertad.",
          "Si estás pensando en volver a casarte, date tiempo para sanar y estudia la cuestión con consejo sabio.",
          "Si conoces a alguien que está pasando por un divorcio, ofrécele comidas, cuidado de los niños y tu presencia antes que tus opiniones.",
        ],
      },
      {
        type: "h2",
        text: "Una oración por los quebrantados de corazón",
      },
      {
        type: "p",
        text: "Dios fiel, Tú guardas el pacto cuando nosotros fallamos y cuando otros nos fallan. Donde mi matrimonio está herido, dame sabiduría y valor. Donde ha terminado, sana lo que se ha roto. Protege a todos los que viven con miedo y guíalos a un lugar seguro y a personas que los ayuden. Perdona mis pecados, líbrame de la amargura y recuérdame que soy plenamente amado en Jesucristo. Amén.",
      },
    ],
  },
  {
    pillar: "vida-cristiana",
    slug: "que-dice-la-biblia-sobre-el-alcohol",
    title: "¿Qué dice la Biblia sobre el alcohol?",
    description:
      "¿Beber alcohol es pecado? El vino en la Escritura, las advertencias contra la embriaguez, la libertad cristiana, la abstinencia y ayuda ante la adicción.",
    keywords:
      "qué dice la Biblia sobre el alcohol, es pecado tomar alcohol, versículos bíblicos sobre beber vino, la borrachera en la Biblia, los cristianos y el alcohol",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía sobre el vino, la embriaguez y la abstinencia en las Escrituras.",
    readMinutes: 9,
    faq: [
      {
        q: "¿Es pecado que un cristiano beba alcohol?",
        a: "La Escritura no prohíbe beber alcohol con moderación; Jesús convirtió el agua en vino y el Salmo 104 llama al vino un regalo. Lo que sí condena claramente es la embriaguez (Efesios 5:18). Muchos cristianos eligen la abstinencia total por sabiduría, por amor a los demás o por su historia personal, y esa decisión merece respeto.",
      },
      {
        q: "¿El vino de la Biblia tenía alcohol?",
        a: "Sí. El vino común del mundo antiguo era fermentado, y por eso la Biblia puede advertir contra embriagarse con él. Algunos defensores de la abstinencia han sostenido que ciertos pasajes se refieren a jugo sin fermentar, pero la mayoría de los estudiosos actuales entienden que el vino bíblico era alcohólico.",
      },
      {
        q: "¿Por qué los metodistas y los bautistas suelen evitar el alcohol?",
        a: "En los siglos XVIII y XIX, muchos metodistas y bautistas vieron la devastación que el licor barato causaba en las familias y entre los pobres. Se convirtieron en líderes del movimiento de templanza y a menudo adoptaron la abstinencia como norma de la iglesia, una convicción que muchos miembros siguen teniendo.",
      },
      {
        q: "¿Y si creo que tengo un problema con la bebida?",
        a: "Pide ayuda hoy mismo. Cuéntaselo a un médico, a un pastor o a un amigo de confianza, y considera un grupo de recuperación. En Estados Unidos, la Línea Nacional de Ayuda de SAMHSA (1-800-662-4357) es gratuita, confidencial y atiende en español; en otros países, busca los servicios de salud o de atención a las adicciones locales. Pedir ayuda es un acto de fe y de valentía, no de debilidad.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Britannica — Movimiento de templanza (en inglés)",
        url: "https://www.britannica.com/topic/temperance-movement",
      },
      {
        label: "Bible Gateway — Proverbios 23 (Reina-Valera 1909)",
        url: "https://www.biblegateway.com/passage/?search=Proverbios+23&version=RVA",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "En la comida compartida de una iglesia, la ponchera tiene jugo de uva y todos dan por sentado que el alcohol está prohibido. En otra iglesia al otro lado de la ciudad, el grupo pequeño se reúne en una cervecería. Ambas congregaciones abren la misma Biblia. La pregunta de si los cristianos pueden beber es una en la que creyentes sinceros llegan a conclusiones distintas, y vale la pena entender sus razones antes de sacar conclusiones unos sobre otros.",
      },
      {
        type: "h2",
        text: "La pregunta sobre el alcohol, planteada con claridad",
      },
      {
        type: "p",
        text: "¿Beber alcohol es pecado en sí mismo? Si no lo es, ¿dónde está el límite? ¿Y deberían los creyentes abstenerse por el bien de otros o para su propia protección? La Escritura responde las dos primeras preguntas de forma bastante directa. La tercera requiere sabiduría, conciencia y amor.",
      },
      {
        type: "h2",
        text: "El vino como regalo en las Escrituras",
      },
      {
        type: "p",
        text: "La Biblia habla a menudo del vino como parte de la buena provisión de Dios. El Salmo 104 alaba al Creador por hacer crecer las plantas para que la gente produzca «el vino que alegra el corazón del hombre, y el aceite que hace lucir el rostro, y el pan que sustenta el corazón del hombre» (Salmo 104:15). El vino aparece en las fiestas, en las ofrendas y en las imágenes proféticas del reino venidero.",
      },
      {
        type: "p",
        text: "La primera señal de Jesús ocurrió en una boda en Caná, donde convirtió el agua en vino. El maestresala quedó tan sorprendido por la calidad que le dijo al esposo: «Mas tú has guardado el buen vino hasta ahora» (Juan 2:10). Pablo incluso aconsejó a Timoteo: «No bebas de aquí adelante agua, sino usa de un poco de vino por causa del estómago, y de tus continuas enfermedades» (1 Timoteo 5:23). Y en la Última Cena, Jesús usó la copa de vino para representar su sangre del nuevo pacto.",
      },
      {
        type: "h2",
        text: "La embriaguez, claramente condenada",
      },
      {
        type: "p",
        text: "La misma Biblia habla sin rodeos del peligro. «El vino es escarnecedor, la cerveza alborotadora; y cualquiera que por ello errare, no será sabio» (Proverbios 20:1). Proverbios 23 pinta un retrato vívido del bebedor empedernido: «¿Para quién será el ay? ¿para quién el ay? ¿para quién las rencillas? ¿para quién las quejas? ¿para quién las heridas en balde? ¿para quién lo amoratado de los ojos? Para los que se detienen mucho en el vino» (Proverbios 23:29–30). El pasaje termina con el bebedor que despierta golpeado y quiere otra ronda: una descripción dolorosamente exacta de la adicción escrita hace miles de años.",
      },
      {
        type: "p",
        text: "El mandato del Nuevo Testamento es breve y directo: «Y no os embriaguéis de vino, en lo cual hay disolución; mas sed llenos de Espíritu» (Efesios 5:18). La embriaguez aparece en la lista de Pablo de las obras de la carne (Gálatas 5:21) y entre las conductas que no corresponden a quienes pertenecen a Cristo. El problema no es solo la sustancia, sino la pérdida del dominio propio y todo lo que viene después.",
      },
      {
        type: "h2",
        text: "La libertad cristiana y el hermano débil",
      },
      {
        type: "p",
        text: "La mayoría de los intérpretes protestantes concluyen que el consumo moderado de alcohol por parte de los adultos es un asunto de libertad cristiana. Pero la libertad siempre está moldeada por el amor. Pablo escribe: «Bueno es no comer carne, ni beber vino, ni nada en que tu hermano tropiece, ó se ofenda, ó sea debilitado» (Romanos 14:21). En otro lugar advierte: «Mas mirad que esta vuestra libertad no sea tropezadero a los que son flacos» (1 Corintios 8:9).",
      },
      {
        type: "p",
        text: "En la práctica, esto significa que un creyente que bebe rechazará una copa cuando cene con un amigo en recuperación, no presionará a otros y nunca hará del alcohol una insignia de madurez espiritual. Del mismo modo, un creyente que se abstiene no debería tratar como cristianos de segunda clase a quienes beben con moderación.",
      },
      {
        type: "h2",
        text: "Las tradiciones de abstinencia en la historia protestante",
      },
      {
        type: "p",
        text: "Durante gran parte de la historia de la iglesia, el vino y la cerveza eran normales en las mesas cristianas, incluso en los hogares de reformadores como Martín Lutero. Las cosas cambiaron cuando los licores destilados se volvieron baratos y comunes en la era industrial. Juan Wesley se opuso firmemente a la venta y al consumo de licores, y los primeros metodistas se hicieron conocidos por su postura contra ellos. En el siglo XIX, en Estados Unidos, metodistas, bautistas y otros evangélicos ayudaron a liderar el movimiento de templanza después de ver cómo el alcohol devastaba familias, salarios y barrios enteros; esa convicción llegó también a muchas iglesias evangélicas de América Latina por medio de los misioneros.",
      },
      {
        type: "p",
        text: "Un resultado duradero fue el uso de jugo de uva en la comunión. Un dentista metodista llamado Thomas Welch desarrolló un método para conservar el jugo de uva sin fermentar, de modo que las iglesias pudieran celebrar la Cena del Señor sin vino. Muchas congregaciones bautistas y metodistas todavía piden a sus miembros, y especialmente a sus líderes, que se abstengan. Puedes conocer más sobre estas familias de iglesias en nuestras guías sobre la [tradición metodista y wesleyana](/protestantismo/tradicion-metodista-wesleyana) y la [tradición bautista](/protestantismo/iglesia-bautista-explicada). La abstinencia, entendida como consejo sabio y amor al prójimo, es una convicción respetable; solo se vuelve un problema cuando se enseña como si la Escritura misma prohibiera todo consumo de alcohol.",
      },
      {
        type: "h2",
        text: "Lo que la Biblia no dice sobre el alcohol",
      },
      {
        type: "ul",
        items: [
          "No dice que cada sorbo de alcohol sea pecado, ya que Jesús mismo proveyó vino.",
          "No dice que la embriaguez sea inofensiva o un tropiezo menor; la trata como un pecado grave.",
          "No dice que los cristianos que se abstienen sean legalistas, ni que quienes beben con moderación sean mundanos.",
          "No anula las leyes del país, incluidas las de edad mínima para beber y las de tránsito, que los creyentes deben obedecer (Romanos 13:1).",
        ],
      },
      {
        type: "h2",
        text: "Adicción, recuperación y ayuda",
      },
      {
        type: "p",
        text: "Para algunas personas, esta pregunta no es teórica. Si descubres que no puedes parar una vez que empiezas, escondes cuánto bebes o sigues rompiendo las promesas que te haces a ti y a otros, quizá estés enfrentando una adicción. Eso no es motivo de vergüenza; es motivo para buscar ayuda. Dios promete que no nos ha tomado tentación que no sea humana y que «dará también juntamente con la tentación la salida, para que podáis aguantar» (1 Corintios 10:13). A menudo esa salida llega por medio de personas: un médico, un consejero, un grupo de recuperación o un ministerio de la iglesia.",
      },
      {
        type: "ul",
        items: [
          "Cuéntaselo esta semana a alguien de confianza, en lugar de esperar a una crisis.",
          "Habla con un profesional de la salud antes de dejar de golpe un consumo excesivo, porque la abstinencia puede ser peligrosa.",
          "En Estados Unidos, llama a la Línea Nacional de Ayuda de SAMHSA, gratuita, confidencial y con atención en español, al 1-800-662-4357; en otros países, acude a los servicios de salud locales.",
          "Busca cerca de ti un grupo de recuperación cristocéntrico o general, y deja que tu iglesia camine contigo.",
          "Si alguien a quien amas está luchando, establece límites sanos mientras sigues orando y ofreciendo apoyo.",
        ],
      },
      {
        type: "h2",
        text: "Una oración por dominio propio",
      },
      {
        type: "p",
        text: "Señor, gracias por cada buen regalo que nos das. Enséñame a recibir Tus dones con gratitud y dominio propio, y a amar a mi prójimo más que a mi propia libertad. Donde esté atrapado en algo que no puedo romper, dame honestidad para pedir ayuda y valor para dar el siguiente paso. Lléname de Tu Espíritu, para que mi gozo venga de Ti. En el nombre de Jesús, amén.",
      },
    ],
  },
  {
    pillar: "vida-cristiana",
    slug: "que-dice-la-biblia-sobre-el-diezmo",
    title: "¿Qué dice la Biblia sobre el diezmo?",
    description:
      "¿Deben los cristianos diezmar el 10 %? El diezmo del AT, la generosidad de 2 Corintios 8–9, las distintas posturas y el evangelio de la prosperidad.",
    keywords:
      "qué dice la Biblia sobre el diezmo, es bíblico diezmar, los cristianos deben dar el 10 por ciento, Malaquías 3:10 diezmo, las ofrendas en el Nuevo Testamento",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía sobre el diezmo, la generosidad y el evangelio de la prosperidad.",
    readMinutes: 9,
    faq: [
      {
        q: "¿Los cristianos están obligados a diezmar el 10 por ciento?",
        a: "Los protestantes difieren. Algunos enseñan el diezmo como una norma vigente; muchos otros sostienen que el Nuevo Testamento llama a dar de forma proporcional, alegre y sacrificial, sin un porcentaje fijo. La mayoría coincide en que el 10 por ciento es un punto de partida útil para muchos creyentes, no un techo.",
      },
      {
        q: "¿Debo diezmar sobre mi ingreso bruto o neto?",
        a: "La Biblia no habla de los sistemas tributarios modernos. Pregúntate qué honra a Dios y refleja un corazón generoso, y decídelo en oración con tu familia. 2 Corintios 9:7 dice que cada uno dé «como propuso en su corazón».",
      },
      {
        q: "¿Malaquías 3:10 promete que Dios me hará rico si doy?",
        a: "Malaquías 3 se refería a las ofrendas del pacto de Israel que proveían alimento para el templo y sus servidores. Dios sí promete proveer para su pueblo, pero el pasaje no es una fórmula financiera, y el Nuevo Testamento advierte contra quienes quieren enriquecerse.",
      },
      {
        q: "¿Y si tengo deudas y no puedo dar mucho?",
        a: "Empieza donde estás. Jesús elogió las dos pequeñas monedas de la viuda pobre (Lucas 21:1–4). Da algo con regularidad y alegría, trabaja hacia la estabilidad financiera y busca consejo sabio. Dios mira el corazón, no el tamaño de la ofrenda.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — 2 Corintios 8 (Reina-Valera 1909)",
        url: "https://www.biblegateway.com/passage/?search=2+Corintios+8&version=RVA",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "El platillo de la ofrenda pasa por la fila, y una pareja joven con préstamos estudiantiles duda. Una jubilada se pregunta si todavía debe dar el diezmo de una pensión fija. Un nuevo creyente escuchó a un predicador de televisión prometer que una ofrenda grande desatará un milagro financiero. Las preguntas sobre el dinero tocan la vida diaria, y precisamente por eso Jesús habló tanto del dinero. Lo que la Escritura dice sobre el diezmo es más liberador y, a la vez, más desafiante de lo que muchos esperan.",
      },
      {
        type: "h2",
        text: "La pregunta sobre el diezmo en palabras sencillas",
      },
      {
        type: "p",
        text: "Diezmo significa literalmente «la décima parte». Los cristianos quieren saber si Dios exige hoy a los creyentes dar el 10 por ciento de sus ingresos a la iglesia y, si no, qué tipo de ofrenda pide. En el fondo hay una pregunta más profunda: ¿cómo es la generosidad fiel y alegre de alguien salvado por gracia?",
      },
      {
        type: "h2",
        text: "El diezmo en el Antiguo Testamento",
      },
      {
        type: "p",
        text: "El primer diezmo de la Escritura aparece antes de la ley. Después de una batalla, Abram se encontró con Melquisedec, rey y sacerdote, que bendijo al Dios Altísimo, «y dióle Abram los diezmos de todo» (Génesis 14:20). Más tarde, la ley de Moisés estableció diezmos de las cosechas y del ganado: «Indispensablemente diezmarás todo el producto de tu simiente, que rindiere el campo cada un año» (Deuteronomio 14:22). Estos diezmos sostenían a los levitas, que no tenían herencia de tierra, financiaban las fiestas de adoración y proveían para el extranjero, el huérfano y la viuda.",
      },
      {
        type: "p",
        text: "En tiempos de Malaquías, Israel había descuidado estas ofrendas. Dios los confrontó: «¿Robará el hombre a Dios? Pues vosotros me habéis robado. Y dijisteis: ¿En qué te hemos robado? Los diezmos y las primicias» (Malaquías 3:8). Luego los invitó: «Traed todos los diezmos al alfolí, y haya alimento en mi casa» (Malaquías 3:10). El alfolí era un depósito literal en el templo que alimentaba a los sacerdotes y a los necesitados. El llamado era a una fidelidad al pacto que sostuviera la adoración y el cuidado de los vulnerables.",
      },
      {
        type: "h2",
        text: "Jesús y el diezmo",
      },
      {
        type: "p",
        text: "Jesús mencionó el diezmo al reprender a líderes religiosos que medían pequeñas porciones de hierbas del huerto, pero ignoraban lo más importante: «diezmáis la menta y el eneldo y el comino, y dejasteis lo que es lo más grave de la ley, es a saber, el juicio y la misericordia y la fe: esto era menester hacer, y no dejar lo otro» (Mateo 23:23; compara Lucas 11:42). Afirmó que su diezmo era apropiado bajo la ley en la que vivían, pero insistió en que los porcentajes cuidadosos significan poco sin un corazón de justicia y amor.",
      },
      {
        type: "h2",
        text: "La generosidad en el Nuevo Testamento: 2 Corintios 8–9",
      },
      {
        type: "p",
        text: "El pasaje más extenso del Nuevo Testamento sobre las ofrendas nunca menciona la décima parte. Pablo describe a las iglesias de Macedonia, que eran pobres y perseguidas, y sin embargo «la abundancia de su gozo y su profunda pobreza abundaron en riquezas de su bondad» (2 Corintios 8:2). Dieron más allá de sus posibilidades porque «a sí mismos se dieron primeramente al Señor» (2 Corintios 8:5). Pablo arraiga toda ofrenda cristiana en el evangelio: «por amor de vosotros se hizo pobre, siendo rico; para que vosotros con su pobreza fueseis enriquecidos» (2 Corintios 8:9).",
      },
      {
        type: "p",
        text: "En el capítulo siguiente expone principios: «El que siembra escasamente, también segará escasamente; y el que siembra en bendiciones, en bendiciones también segará. Cada uno dé como propuso en su corazón: no con tristeza, ó por necesidad; porque Dios ama el dador alegre» (2 Corintios 9:6–7). En otro lugar pide a los corintios que aparten dinero «cada primer día de la semana», según lo que cada uno «por la bondad de Dios pudiere» (1 Corintios 16:2). La ofrenda es regular, planificada, proporcional, voluntaria y alegre. Lee todo el argumento en [2 Corintios 9](/biblia/2-corintios/9).",
      },
      {
        type: "h2",
        text: "¿Se aplica hoy el 10 %?",
      },
      {
        type: "p",
        text: "Los protestantes fieles sostienen varias posturas, y todas toman en serio la Escritura.",
      },
      {
        type: "ul",
        items: [
          "El diezmo como norma vigente: como Abraham diezmó antes de la ley y Jesús habló con aprobación del diezmo, algunas iglesias enseñan la décima parte como la base normal para todo creyente.",
          "El diezmo como guía sabia: muchos pastores enseñan que el Nuevo Testamento no manda un porcentaje específico, pero que la décima parte sigue siendo una referencia útil que la mayoría de los cristianos con ingresos estables pueden alcanzar y superar.",
          "Ofrendar por gracia sin una cifra fija: otros enfatizan que los diezmos mosaicos se cumplieron en Cristo y que los creyentes deben dar con generosidad, sacrificio y proporción según los guíe el Espíritu, lo cual puede estar muy por encima del diez por ciento o, en temporadas de verdadera dificultad, por debajo.",
        ],
      },
      {
        type: "p",
        text: "Lo que une a estas posturas importa más que lo que las separa. Todas dicen que los cristianos deben dar con regularidad, sostener a su iglesia local y a sus ministros (1 Corintios 9:14), cuidar de los pobres y administrar el dinero con las manos abiertas. Ninguna de ellas promueve la tacañería.",
      },
      {
        type: "h2",
        text: "Una advertencia contra el evangelio de la prosperidad",
      },
      {
        type: "p",
        text: "Algunos predicadores enseñan que ofrendar es una semilla que garantiza una cosecha financiera, y a menudo instan a los oyentes a enviar dinero a sus propios ministerios para recibir sanidad o riqueza. Esto distorsiona la Escritura. La imagen de la siembra en 2 Corintios 9 promete que Dios dará lo necesario para que abundemos «para toda buena obra» (2 Corintios 9:8), no lujos. Pablo advierte que «los que quieren enriquecerse, caen en tentación y lazo», y que «el amor del dinero es la raíz de todos los males» (1 Timoteo 6:9–10). Dar para recibir no es generosidad; es una inversión disfrazada de lenguaje religioso. Ten cuidado con cualquier maestro cuyo mensaje gire en torno a tu cuenta bancaria y a su propia recaudación de fondos.",
      },
      {
        type: "h2",
        text: "Lo que la Biblia no dice sobre el diezmo",
      },
      {
        type: "ul",
        items: [
          "No dice que Dios te ame más si das más, ni menos si tu ofrenda es pequeña.",
          "No dice que la generosidad gane la salvación; damos porque ya hemos recibido gracia.",
          "No dice que ofrendar deba dejar a tu familia sin comida o sin pagar el alquiler; la Escritura también nos llama a proveer para los nuestros (1 Timoteo 5:8).",
          "No dice que una iglesia pueda manipular, avergonzar o presionar a las personas para que den.",
        ],
      },
      {
        type: "h2",
        text: "Cómo poner en práctica la generosidad",
      },
      {
        type: "ul",
        items: [
          "Decide tu ofrenda al comienzo de cada mes, en lugar de dar lo que sobre.",
          "Empieza con un porcentaje que puedas sostener y auméntalo a medida que Dios provea.",
          "Da primero a tu iglesia local y luego busca obras de evangelización y misericordia que puedas apoyar.",
          "Recuerda que Jesús dijo: «Más bienaventurada cosa es dar que recibir» (Hechos 20:35).",
          "Si el dinero escasea, ora específicamente por ello; nuestra [oración por las finanzas](/oraciones/oracion-por-las-finanzas) te ofrece palabras para comenzar.",
        ],
      },
      {
        type: "h2",
        text: "Una oración por un corazón generoso",
      },
      {
        type: "p",
        text: "Padre, todo lo que tengo viene de Ti. Gracias por Jesús, que se hizo pobre para que yo fuera rico en gracia. Líbrame del miedo y del amor al dinero. Enséñame a dar con regularidad, alegría y sabiduría, para sostener a Tu iglesia y cuidar de las personas necesitadas. Provee para mi hogar, y que mi generosidad refleje la Tuya hacia mí. En el nombre de Jesús, amén.",
      },
    ],
  },
];
