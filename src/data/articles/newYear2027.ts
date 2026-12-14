import type { ProtestantArticle } from "../articleTypes";

/**
 * Seasonal cluster for the turn of the year 2026–2027: the Daniel fast (searches peak in the first
 * week of January), New Year verses and prayers (peak Dec 31–Jan 2) and a first-week devotional.
 * January 1, 2027 is a Friday; many churches start a 21-day Daniel fast on Monday, January 4.
 * Scripture quotations: Reina-Valera 1909 (public domain).
 */

const WEB_SOURCE = {
  label: "Reina-Valera 1909 (dominio público) — eBible.org",
  url: "https://ebible.org/find/details.php?id=spaRV1909",
};

export const newYear2027Articles: ProtestantArticle[] = [
  {
    pillar: "vida-cristiana",
    slug: "ayuno-de-daniel",
    title: "Ayuno de Daniel: qué es, cómo hacerlo y qué se puede comer",
    description:
      "Guía bíblica del ayuno de Daniel: qué enseñan Daniel 1 y 10, qué se come y qué se evita, ideas de comidas, plan de lectura de 21 días y una oración.",
    keywords:
      "ayuno de Daniel, qué se puede comer en el ayuno de Daniel, cómo hacer el ayuno de Daniel, ayuno de Daniel 21 días, versículos del ayuno de Daniel",
    published: "2026-12-14",
    updated: "2026-12-14",
    updateNote: "Nueva guía del ayuno de Daniel con lista de alimentos, ideas de comidas y plan de lectura de 21 días para enero de 2027.",
    readMinutes: 10,
    faq: [
      {
        q: "¿Cuántos días dura el ayuno de Daniel?",
        a: "La Biblia describe dos periodos: diez días de legumbres y agua (Daniel 1:12) y tres semanas sin pan delicado, carne ni vino (Daniel 10:2–3). Por eso muchas iglesias lo practican durante 21 días al empezar el año, aunque otras lo hacen durante 10 días. La duración es una decisión de fe, no un mandamiento.",
      },
      {
        q: "¿Se puede tomar café en el ayuno de Daniel?",
        a: "La Biblia no menciona el café. Muchas personas lo dejan porque el ayuno de Daniel suele limitarse a agua y alimentos sencillos, pero no es una regla bíblica. Decide con la conciencia tranquila y sin juzgar a quien decida distinto (Romanos 14:17).",
      },
      {
        q: "¿Es obligatorio el ayuno de Daniel para los cristianos?",
        a: "No. El Nuevo Testamento da por supuesto que los creyentes ayunan («cuando ayunáis», Mateo 6:16), pero no impone una dieta ni un calendario. El ayuno de Daniel es una práctica voluntaria para buscar a Dios con más atención; no gana su favor ni añade nada a la obra de Cristo.",
      },
      {
        q: "¿Puede hacer el ayuno de Daniel una persona con diabetes o en tratamiento?",
        a: "Consulta primero a tu médico. Las personas con diabetes, embarazadas, en lactancia, con trastornos alimentarios o que toman medicación pueden adaptar el ayuno o elegir otra forma de abstinencia, como apagar las redes sociales o la televisión, sin dejar de buscar a Dios.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Daniel 1 y 10 en la Reina-Valera Antigua (1909)",
        url: "https://www.biblegateway.com/passage/?search=Daniel+1%2CDaniel+10&version=RVA",
      },
      { label: "Wikipedia — Daniel Fast", url: "https://en.wikipedia.org/wiki/Daniel_Fast" },
    ],
    blocks: [
      {
        type: "p",
        text: "Cada mes de enero, miles de iglesias evangélicas de habla hispana empiezan el año con el ayuno de Daniel: tres semanas de comida sencilla, sin carne, sin dulces y sin vino, acompañadas de más tiempo de oración y lectura de la Escritura. Es una de las prácticas más buscadas al cambiar de año, y también una de las que más dudas genera: qué se puede comer, cuántos días dura y, sobre todo, para qué sirve. Esta guía responde con la Biblia abierta y desde la fe protestante.",
      },
      { type: "h2", text: "Qué es el ayuno de Daniel según la Biblia" },
      {
        type: "p",
        text: "El nombre viene de dos momentos de la vida del profeta. El primero ocurre en su juventud, en la corte de Babilonia: «Daniel propuso en su corazón de no contaminarse en la ración de la comida del rey, ni en el vino de su beber» (Daniel 1:8). Pidió una prueba: «Prueba, te ruego, tus siervos diez días, y dennos legumbres a comer, y agua a beber» (Daniel 1:12). Al final, Dios les dio «conocimiento é inteligencia» (Daniel 1:17). Su motivo no era la salud, sino la fidelidad a Dios en una tierra extraña.",
      },
      {
        type: "p",
        text: "El segundo ocurre décadas después. Daniel, ya anciano, se humilla delante de Dios por su pueblo: «No comí pan delicado, ni entró carne ni vino en mi boca, ni me unté con ungüento, hasta que se cumplieron tres semanas de días» (Daniel 10:3). Al final de ese tiempo, el mensajero de Dios le dice: «desde el primer día que diste tu corazón a entender, y a afligirte en la presencia de tu Dios, fueron oídas tus palabras» (Daniel 10:12). La práctica moderna de 21 días une ambos pasajes: comida vegetal y agua, durante tres semanas, con el corazón puesto en Dios.",
      },
      { type: "h2", text: "Qué enseña la Escritura sobre el ayuno" },
      {
        type: "p",
        text: "Jesús no preguntó si sus discípulos ayunarían, sino cómo lo harían: «Y cuando ayunáis, no seáis como los hipócritas, austeros» (Mateo 6:16). Pidió discreción: «unge tu cabeza y lava tu rostro; para no parecer a los hombres que ayunas, sino a tu Padre que está en secreto» (Mateo 6:17–18). En la Biblia, el pueblo de Dios ayuna para volverse a él con todo el corazón (Joel 2:12), para pedir dirección antes de un viaje (Esdras 8:21) y antes de enviar misioneros (Hechos 13:2).",
      },
      {
        type: "p",
        text: "Isaías añade una advertencia que sigue vigente: el ayuno que agrada a Dios no se mide solo por el plato vacío, sino por un corazón que se vuelve justo y misericordioso: «¿No es antes el ayuno que yo escogí, desatar las ligaduras de impiedad, deshacer los haces de opresión?» (Isaías 58:6). Un ayuno que deja intacto el orgullo, la dureza con la familia o la injusticia en el trabajo no ha entendido su propósito.",
      },
      { type: "h2", text: "El ayuno de Daniel desde la fe protestante" },
      {
        type: "p",
        text: "La Reforma recuperó una verdad que protege el ayuno de convertirse en una transacción: somos aceptados por Dios solo por gracia, mediante la fe en Cristo. Ayunar no compra respuestas, no paga pecados y no obliga a Dios a actuar. Pablo advierte que las reglas sobre comida tienen «cierta reputación de sabiduría» pero no vencen por sí mismas la carne (Colosenses 2:23), y recuerda que «el reino de Dios no es comida ni bebida, sino justicia y paz y gozo por el Espíritu Santo» (Romanos 14:17).",
      },
      {
        type: "p",
        text: "Por eso el ayuno protestante es un medio, no un mérito. Quitamos algo que nos gusta para tener más hambre de Dios y recordar las palabras de Jesús: «No con solo el pan vivirá el hombre, mas con toda palabra que sale de la boca de Dios» (Mateo 4:4). Juan Wesley dedicó uno de sus sermones sobre el Sermón del Monte al ayuno y animaba a los metodistas a practicarlo con regularidad, siempre unido a la oración y a las obras de misericordia. Ese equilibrio sigue siendo el mejor punto de partida.",
      },
      { type: "h2", text: "Qué se puede comer en el ayuno de Daniel" },
      {
        type: "p",
        text: "La Biblia no da un menú detallado, así que las listas que circulan son aplicaciones de Daniel 1 y 10, no mandamientos. La pauta más común es sencilla: alimentos de origen vegetal, preparados de forma sencilla, y agua como bebida principal.",
      },
      { type: "h3", text: "Alimentos que se suelen comer" },
      {
        type: "ul",
        items: [
          "Frutas frescas, congeladas o secas sin azúcar añadido.",
          "Verduras y hortalizas de todo tipo, crudas, cocidas o al horno.",
          "Legumbres: frijoles, lentejas, garbanzos, habas y arvejas.",
          "Cereales integrales: arroz integral, avena, maíz, quinoa y tortillas sencillas de maíz.",
          "Frutos secos y semillas naturales: almendras, nueces, maní, chía y linaza.",
          "Aceite de oliva o vegetal en poca cantidad, hierbas y especias.",
          "Agua como bebida principal; algunas personas añaden infusiones sin azúcar.",
        ],
      },
      { type: "h3", text: "Alimentos que se suelen evitar" },
      {
        type: "ul",
        items: [
          "Carne, pollo, pescado y embutidos («ni entró carne», Daniel 10:3).",
          "Vino, cerveza y toda bebida alcohólica.",
          "El «pan delicado»: pan blanco, pasteles, galletas, dulces y postres.",
          "Azúcar, miel y refrescos o jugos endulzados.",
          "Comida frita, rápida o muy procesada.",
          "En muchas iglesias, también lácteos, huevos y café.",
        ],
      },
      { type: "h2", text: "Ideas de comidas para un día de ayuno" },
      {
        type: "ul",
        items: [
          "Desayuno: avena cocida con agua, plátano y canela, o fruta picada con nueces.",
          "Media mañana: un puñado de almendras o una manzana.",
          "Almuerzo: frijoles o lentejas guisadas con verduras, arroz integral y ensalada con limón.",
          "Merienda: zanahoria y pepino con guacamole sencillo.",
          "Cena: sopa de verduras con garbanzos, o tortillas de maíz con calabacita, frijoles y salsa casera.",
        ],
      },
      {
        type: "p",
        text: "Cocinar en cantidad el domingo ayuda mucho: una olla de frijoles, otra de arroz integral y verduras ya cortadas evitan que el hambre de entre semana termine en comida rápida. Si cocinas para toda la familia, no hace falta imponer el ayuno a los niños; basta con ofrecer platos sencillos y explicarles por qué lo haces.",
      },
      { type: "h2", text: "Cómo hacer el ayuno de Daniel paso a paso" },
      {
        type: "ul",
        items: [
          "Define el propósito: escribe en una frase qué quieres buscar de Dios (dirección, arrepentimiento, una persona, tu iglesia).",
          "Elige la duración: 21 días, como Daniel 10, o 10 días, como Daniel 1. Si es tu primera vez, empezar con diez es sabio.",
          "Consulta a tu médico si tienes alguna condición de salud o tomas medicación.",
          "Prepara la despensa y un plan de comidas para la primera semana.",
          "Reserva cada día un tiempo fijo para leer la Biblia y orar; el tiempo que antes ocupaban las comidas largas es un buen momento.",
          "Ayuna con discreción (Mateo 6:17–18) y con alegría, sin juzgar a quien no ayuna.",
          "Al terminar, da gracias, escribe lo que Dios te enseñó y vuelve a comer poco a poco.",
        ],
      },
      { type: "h2", text: "Plan de lectura bíblica para los 21 días" },
      {
        type: "ul",
        items: [
          "Día 1: Daniel 1 — fidelidad en tierra extraña.",
          "Día 2: Daniel 2 — Dios revela lo profundo.",
          "Día 3: Daniel 3 — el horno de fuego.",
          "Día 4: Daniel 4 — el orgullo humillado.",
          "Día 5: Daniel 5 — la escritura en la pared.",
          "Día 6: Daniel 6 — la oración en el foso de los leones.",
          "Día 7: Daniel 7 — el Hijo del hombre recibe el reino.",
          "Día 8: Daniel 8 — Dios gobierna la historia.",
          "Día 9: Daniel 9 — la oración de confesión de Daniel.",
          "Día 10: Daniel 10 — tres semanas de ayuno.",
          "Día 11: Daniel 11 — reyes que pasan.",
          "Día 12: Daniel 12 — la esperanza de la resurrección.",
          "Día 13: Mateo 5 — las bienaventuranzas.",
          "Día 14: Mateo 6 — la oración, el ayuno y el tesoro.",
          "Día 15: Mateo 7 — edificar sobre la roca.",
          "Día 16: Isaías 58 — el ayuno que Dios escogió.",
          "Día 17: Salmo 51 — un corazón limpio.",
          "Día 18: Salmo 63 — mi alma tiene sed de ti.",
          "Día 19: Joel 2 — convertíos con todo el corazón.",
          "Día 20: Nehemías 1 — ayuno y oración por el pueblo.",
          "Día 21: Hechos 13 — una iglesia que ayuna y envía.",
        ],
      },
      {
        type: "p",
        text: "Si prefieres un plan para todo el año, el [plan de lectura bíblica 2027](/devocionales/plan-de-lectura-biblica-2027) empieza el 1 de enero y puedes combinarlo con este. Para el día 17 te servirá nuestra guía del [Salmo 51](/biblia/salmo-51-significado), la gran oración de arrepentimiento.",
      },
      { type: "h2", text: "Una oración para empezar el ayuno de Daniel" },
      {
        type: "p",
        text: "Padre, al empezar este ayuno no vengo a ganar tu favor, porque ya me lo diste en Cristo. Vengo porque tengo hambre de ti. Que cada comida sencilla me recuerde que no solo de pan vive el hombre, sino de toda palabra que sale de tu boca. Dame un corazón como el de Daniel, firme en medio de la presión y humilde delante de ti. Guárdame del orgullo y de la queja, enséñame por tu Palabra y muéstrame tu camino para este año. Que este tiempo me haga más compasivo con los demás y más dependiente de tu gracia. En el nombre de Jesús, amén.",
      },
    ],
  },
  {
    pillar: "biblia",
    slug: "versiculos-de-ano-nuevo",
    title: "Versículos de año nuevo: promesas bíblicas para empezar 2027",
    description:
      "Versículos de año nuevo para despedir el año con gratitud y empezar 2027 con fe: Isaías 43:19, Lamentaciones 3:22–23, Filipenses 3:13–14 y más.",
    keywords:
      "versículos de año nuevo, versículos bíblicos para año nuevo 2027, Isaías 43:19 he aquí yo hago cosa nueva, Lamentaciones 3:22-23 nuevas son cada mañana, Filipenses 3:13-14 olvidando lo que queda atrás",
    published: "2026-12-14",
    updated: "2026-12-14",
    updateNote: "Nueva selección de versículos para despedir 2026 y recibir 2027, con explicación de los textos más buscados.",
    readMinutes: 8,
    faq: [
      {
        q: "¿Cuál es el versículo más usado para el año nuevo?",
        a: "Isaías 43:19 es uno de los más compartidos: «He aquí que yo hago cosa nueva: presto saldrá a luz». También se usan mucho Lamentaciones 3:22–23, Filipenses 3:13–14, el Salmo 90:12 y Jeremías 29:11.",
      },
      {
        q: "¿Qué significa «nuevas son cada mañana»?",
        a: "Es Lamentaciones 3:23. Jeremías escribe entre las ruinas de Jerusalén y aun así confiesa que la misericordia de Dios se renueva cada día. No promete que todo saldrá bien, sino que Dios sigue siendo fiel en medio de la pérdida.",
      },
      {
        q: "¿Qué versículo puedo enviar como bendición de año nuevo?",
        a: "La bendición sacerdotal de Números 6:24–26 es ideal: «Jehová te bendiga, y te guarde: haga resplandecer Jehová su rostro sobre ti, y haya de ti misericordia: Jehová alce a ti su rostro, y ponga en ti paz».",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Bible Gateway — Isaías 43 en la Reina-Valera Antigua (1909)",
        url: "https://www.biblegateway.com/passage/?search=Isa%C3%ADas+43&version=RVA",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "El cambio de año invita a mirar atrás y a mirar adelante. Muchos buscan frases de motivación; el creyente tiene algo más firme: las promesas de un Dios que no cambia. Estos versículos de la Reina-Valera 1909 están ordenados para acompañarte en tres momentos: dar gracias por el año que termina, recibir lo nuevo que Dios hace y planear el año con humildad. Puedes leerlos en la vigilia del 31 de diciembre, en la mesa familiar o enviarlos como bendición.",
      },
      { type: "h2", text: "Versículos para despedir el año con gratitud" },
      {
        type: "ul",
        items: [
          "«Bendice, alma mía a Jehová, y no olvides ninguno de sus beneficios». — Salmo 103:2",
          "«Hasta aquí nos ayudó Jehová». — 1 Samuel 7:12",
          "«Tú coronas el año de tus bienes; y tus nubes destilan grosura». — Salmo 65:11",
          "«Siempre están sobre ella los ojos de Jehová tu Dios, desde el principio del año hasta el fin de él». — Deuteronomio 11:12",
        ],
      },
      {
        type: "p",
        text: "Samuel levantó una piedra y la llamó Eben-ezer, «piedra de ayuda», para que Israel no olvidara lo que Dios había hecho. Antes de pensar en las metas de 2027, vale la pena hacer lo mismo: escribir en familia tres cosas concretas por las que dar gracias, incluso en un año difícil.",
      },
      { type: "h2", text: "Isaías 43:18–19: «He aquí que yo hago cosa nueva»" },
      {
        type: "p",
        text: "«No os acordéis de las cosas pasadas, ni traigáis a memoria las cosas antiguas. He aquí que yo hago cosa nueva: presto saldrá a luz: ¿no la sabréis? Otra vez pondré camino en el desierto, y ríos en la soledad». Isaías habla a un pueblo exiliado en Babilonia que solo recordaba glorias pasadas. Dios promete un nuevo éxodo, más grande que el de Egipto: un camino de regreso a través del desierto.",
      },
      {
        type: "p",
        text: "Leído a la luz del Nuevo Testamento, ese «cosa nueva» alcanza su plenitud en Cristo: «si alguno está en Cristo, nueva criatura es: las cosas viejas pasaron; he aquí todas son hechas nuevas» (2 Corintios 5:17). Por eso el versículo no es una promesa de que el año traerá éxito, sino de que Dios sigue obrando su salvación. La novedad la hace él, no nuestra fuerza de voluntad.",
      },
      { type: "h2", text: "Lamentaciones 3:22–23: misericordias nuevas cada mañana" },
      {
        type: "p",
        text: "«Es por la misericordia de Jehová que no somos consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad». Estas palabras nacen en el peor momento de la historia de Judá, con Jerusalén destruida. Por eso consuelan tanto a quien termina el año con pérdidas: la fidelidad de Dios no depende de que el año haya sido bueno. Cada amanecer de 2027 será una nueva oportunidad de recibir su gracia.",
      },
      { type: "h2", text: "Filipenses 3:13–14: olvidando lo que queda atrás" },
      {
        type: "p",
        text: "«Una cosa hago: olvidando ciertamente lo que queda atrás, y extendiéndome a lo que está delante, prosigo al blanco, al premio de la soberana vocación de Dios en Cristo Jesús». Lo que Pablo deja atrás no son solo sus fracasos, sino también sus méritos religiosos, que unos versículos antes llama pérdida para ganar a Cristo y ser hallado en él con la justicia que viene por la fe (Filipenses 3:7–9). Empezar el año así es soltar la culpa y también el orgullo, y correr con la mirada puesta en Jesús.",
      },
      { type: "h2", text: "Versículos para planear el año con sabiduría" },
      {
        type: "ul",
        items: [
          "«Enséñanos de tal modo a contar nuestros días, que traigamos al corazón sabiduría». — Salmo 90:12",
          "«Encomienda a Jehová tus obras, y tus pensamientos serán afirmados». — Proverbios 16:3",
          "«Encomienda a Jehová tu camino, y espera en él; y él hará». — Salmo 37:5",
          "«Si el Señor quisiere, y si viviéremos, haremos esto ó aquello». — Santiago 4:15",
          "«Fíate de Jehová de todo tu corazón, y no estribes en tu prudencia». — Proverbios 3:5",
        ],
      },
      {
        type: "p",
        text: "Hacer planes no es falta de fe; hacerlos sin Dios, sí. Santiago no prohíbe las metas, sino la arrogancia de dar por seguro el mañana. Una buena práctica es escribir los propósitos de 2027 en oración, empezando cada uno con «si el Señor quiere». Para profundizar en la promesa de un futuro con esperanza, lee nuestra guía de [Jeremías 29:11](/biblia/jeremias-29-11-significado) y la de [Proverbios 3:5–6](/biblia/proverbios-3-5-6-significado).",
      },
      { type: "h2", text: "Bendiciones bíblicas para enviar el 1 de enero" },
      {
        type: "ul",
        items: [
          "«Jehová te bendiga, y te guarde: haga resplandecer Jehová su rostro sobre ti, y haya de ti misericordia: Jehová alce a ti su rostro, y ponga en ti paz». — Números 6:24–26",
          "«Jesucristo es el mismo ayer, y hoy, y por los siglos». — Hebreos 13:8",
          "«He aquí, yo hago nuevas todas las cosas». — Apocalipsis 21:5",
          "«Lámpara es a mis pies tu palabra, y lumbrera a mi camino». — Salmo 119:105",
        ],
      },
      {
        type: "p",
        text: "Si vas a dirigir la vigilia del 31 de diciembre, nuestra guía del [culto de fin de año](/devocionales/culto-de-fin-de-ano-y-vigilia) propone un orden de culto, y la [oración de año nuevo](/oraciones/oracion-de-ano-nuevo) te ayudará a poner en palabras la gratitud y la consagración de este momento.",
      },
    ],
  },
  {
    pillar: "oraciones",
    slug: "oracion-de-ano-nuevo",
    title: "Oración de año nuevo y de fin de año: gratitud y consagración",
    description:
      "Oraciones evangélicas para despedir el año y recibir 2027: gratitud por el año que termina, perdón, consagración del año nuevo y una oración en familia.",
    keywords:
      "oración de año nuevo, oración de fin de año, oración de agradecimiento por el año que termina, oración para recibir el año nuevo en familia, oración de consagración para el nuevo año",
    published: "2026-12-14",
    updated: "2026-12-14",
    updateNote: "Nuevas oraciones para el 31 de diciembre y el 1 de enero de 2027, basadas en la Escritura.",
    readMinutes: 7,
    faq: [
      {
        q: "¿Qué se ora en la noche de fin de año?",
        a: "Una buena oración de fin de año tiene tres partes: gratitud por lo que Dios hizo, confesión de lo que hicimos mal y consagración del año que empieza. Así lo practican muchas iglesias evangélicas en la vigilia del 31 de diciembre.",
      },
      {
        q: "¿Hay una oración especial para el 1 de enero en la Biblia?",
        a: "La Biblia no fija una oración para el año nuevo, pero ofrece palabras que encajan muy bien, como el Salmo 90, el Salmo 103 y la bendición de Números 6:24–26. Orar con esos textos es una forma segura de empezar el año.",
      },
      {
        q: "¿Es correcto pedir prosperidad para el nuevo año?",
        a: "Es bueno presentar a Dios nuestras necesidades, también las económicas. Pero la oración cristiana pide primero que se haga su voluntad y busca su reino antes que las cosas (Mateo 6:33). Dios no promete un año sin dificultades, sino su presencia en todas ellas.",
      },
    ],
    sources: [WEB_SOURCE],
    blocks: [
      {
        type: "p",
        text: "La medianoche del 31 de diciembre es un momento natural para orar. Algunas familias lo hacen en el culto de vigilia; otras, alrededor de la mesa antes de los abrazos. No hace falta encontrar palabras especiales: la Biblia ya nos enseña a dar gracias, a confesar y a encomendar el camino a Dios. Estas oraciones siguen ese orden y puedes usarlas tal como están o como guía para orar con tus propias palabras.",
      },
      { type: "h2", text: "Oración de agradecimiento por el año que termina" },
      {
        type: "p",
        text: "Señor, al terminar este año quiero bendecirte y no olvidar ninguno de tus beneficios. Gracias por la vida, por el pan de cada día, por la familia y los amigos que pusiste a mi lado. Gracias por las oraciones que respondiste y también por las que respondiste de otra manera. Gracias por sostenerme en los días difíciles, por las lágrimas que consolaste y por las veces que me levantaste. Hasta aquí me ayudaste, Señor, y eso basta para confiar en ti mañana. Recibe mi gratitud por medio de Jesucristo, amén.",
      },
      { type: "h2", text: "Oración de perdón para cerrar el año" },
      {
        type: "p",
        text: "Padre santo, no quiero entrar al nuevo año cargando lo que tú ya ofreciste quitar. Te confieso mis pecados de este año: las palabras duras, la indiferencia, el orgullo, lo que hice y lo que dejé de hacer. Gracias porque si confieso mis pecados, tú eres fiel y justo para perdonarme y limpiarme por la sangre de Cristo. Ayúdame también a perdonar a quienes me hirieron, como tú me perdonaste. Que ninguna amargura cruce conmigo la medianoche. En el nombre de Jesús, amén.",
      },
      { type: "h2", text: "Oración de consagración para el año nuevo" },
      {
        type: "p",
        text: "Dios eterno, pongo en tus manos este año que empieza. No sé lo que traerá, pero sé que tú ya estás allí. Enséñame a contar mis días para traer al corazón sabiduría. Encomiendo a ti mis obras, mis planes, mi trabajo y mis estudios; si tú quieres, viviremos y haremos esto o aquello. Dame hambre de tu Palabra cada mañana y un corazón dispuesto a obedecer. Guarda mi hogar y mi iglesia, y úsame para llevar el evangelio a quienes me rodean. Que en este año Cristo crezca y yo mengüe. Amén.",
      },
      { type: "h2", text: "Oración breve en familia a la medianoche" },
      {
        type: "p",
        text: "Gracias, Señor, por este año que nos diste juntos. Perdónanos por las veces que no nos amamos bien. Bendice cada día del año nuevo: cuida a papá y a mamá, a los hijos y a los abuelos, y a quienes hoy están lejos. Que en esta casa sirvamos a Jehová. Amén.",
      },
      {
        type: "p",
        text: "Para que los niños participen, pide a cada uno que diga una cosa por la que da gracias antes de la oración. Luego pueden leer juntos Josué 24:15 o la bendición de Números 6:24–26 y terminar con un abrazo.",
      },
      { type: "h2", text: "Una oración corta para enviar el 1 de enero" },
      {
        type: "p",
        text: "Que el Señor te bendiga y te guarde en este nuevo año; que haga resplandecer su rostro sobre ti y te dé su paz. Que sus misericordias, nuevas cada mañana, te acompañen todos los días de 2027. Amén.",
      },
      { type: "h2", text: "Cómo orar al cambiar de año" },
      {
        type: "ul",
        items: [
          "Empieza con gratitud concreta: nombra hechos, no generalidades.",
          "Confiesa con sinceridad y recibe el perdón como un regalo, no como un premio.",
          "Presenta tus planes con humildad, diciendo «si el Señor quiere» (Santiago 4:15).",
          "Ora por otros: tu iglesia, tu país, los que sufren y los que no conocen a Cristo.",
          "Termina con una promesa bíblica leída en voz alta, como Lamentaciones 3:22–23.",
        ],
      },
      {
        type: "p",
        text: "Si tu iglesia celebra vigilia, la guía del [culto de fin de año](/devocionales/culto-de-fin-de-ano-y-vigilia) explica su historia y su orden. Para acompañar estas oraciones con la Escritura, consulta los [versículos de año nuevo](/biblia/versiculos-de-ano-nuevo) y la [oración de gratitud y acción de gracias](/oraciones/oracion-de-gratitud-y-accion-de-gracias).",
      },
    ],
  },
  {
    pillar: "devocionales",
    slug: "devocional-diario-2027",
    title: "Devocional diario 2027: 7 días para empezar el año con Dios",
    description:
      "Devocional evangélico para la primera semana de 2027: un versículo de la Reina-Valera 1909, una reflexión breve y una oración para cada día del 1 al 7 de enero.",
    keywords:
      "devocional diario 2027, devocional cristiano para año nuevo, devocional de enero 2027, devocional evangélico corto, devocional para la primera semana del año",
    published: "2026-12-14",
    updated: "2026-12-14",
    updateNote: "Nuevo devocional para los primeros siete días de enero de 2027.",
    readMinutes: 9,
    faq: [
      {
        q: "¿Qué es un devocional diario?",
        a: "Es un tiempo breve y diario para leer la Biblia, reflexionar en lo leído y orar. En la tradición evangélica se llama también «tiempo a solas con Dios». Lo importante no es la duración, sino la constancia y que la Escritura ocupe el centro.",
      },
      {
        q: "¿Cuánto tiempo debe durar un devocional?",
        a: "Entre diez y veinte minutos es suficiente para empezar: leer con calma, pensar en una idea y orar. Con el tiempo, muchos creyentes lo amplían con un plan de lectura de toda la Biblia.",
      },
      {
        q: "¿Qué hago después de la primera semana?",
        a: "Continúa con un plan más largo. El plan de lectura bíblica 2027 recorre toda la Biblia día a día, y el plan devocional del Nuevo Testamento en 90 días es una buena opción si prefieres un ritmo más corto.",
      },
    ],
    sources: [WEB_SOURCE],
    blocks: [
      {
        type: "p",
        text: "Los primeros días de enero son el mejor momento para crear un hábito: la rutina todavía no se ha llenado y el deseo de empezar bien está fresco. Este devocional te acompaña del viernes 1 al jueves 7 de enero de 2027 con un versículo, una reflexión corta y una oración para cada día. El objetivo no es leer mucho, sino empezar a encontrarte con Dios en su Palabra cada mañana y seguir haciéndolo el resto del año.",
      },
      { type: "h2", text: "Cómo usar este devocional" },
      {
        type: "ul",
        items: [
          "Elige un momento fijo, de preferencia antes de mirar el teléfono.",
          "Lee el versículo del día dos veces, la segunda en voz alta.",
          "Lee la reflexión y subraya una frase que quieras recordar.",
          "Ora con la oración propuesta y añade tus propias peticiones.",
          "Escribe en una línea qué vas a hacer hoy con lo que leíste.",
        ],
      },
      { type: "h2", text: "Día 1, viernes 1 de enero: misericordias nuevas" },
      {
        type: "p",
        text: "«Nuevas son cada mañana; grande es tu fidelidad» (Lamentaciones 3:23). El año no empieza con tu fuerza de voluntad, sino con la fidelidad de Dios. Antes de hacer listas de metas, recibe esto: Dios no se cansó de ti en 2026 y no se cansará en 2027. Su misericordia se renueva cada amanecer, también en las mañanas en que fallarás. Oración: Señor, gracias porque empiezo este año sostenido por tu fidelidad y no por mis promesas. Amén.",
      },
      { type: "h2", text: "Día 2, sábado 2 de enero: una lámpara para el camino" },
      {
        type: "p",
        text: "«Lámpara es a mis pies tu palabra, y lumbrera a mi camino» (Salmo 119:105). Una lámpara no ilumina todo el año de golpe; ilumina el siguiente paso. Así guía Dios por medio de su Palabra: rara vez muestra el mapa completo, pero nunca deja a oscuras a quien la lee. Por eso la lectura diaria importa tanto. Oración: Padre, dame hambre de tu Palabra y luz para el paso de hoy. Amén.",
      },
      { type: "h2", text: "Día 3, domingo 3 de enero: el árbol junto al agua" },
      {
        type: "p",
        text: "«Antes en la ley de Jehová está su delicia, y en su ley medita de día y de noche. Y será como el árbol plantado junto a arroyos de aguas» (Salmo 1:2–3). El primer domingo del año es buen día para pensar en las raíces. El árbol da fruto porque está plantado junto al agua, no porque se esfuerce más. Congregarte hoy con tu iglesia y meditar en la Escritura es plantarte junto al agua. Oración: Señor, planta mi vida junto a tu Palabra y a tu pueblo. Amén.",
      },
      { type: "h2", text: "Día 4, lunes 4 de enero: permanecer en la vid" },
      {
        type: "p",
        text: "«Yo soy la vid, vosotros los pámpanos: el que está en mí, y yo en él, éste lleva mucho fruto; porque sin mí nada podéis hacer» (Juan 15:5). Hoy vuelve la rutina de trabajo y estudio, y con ella la tentación de vivir el año en piloto automático. Jesús no pide que produzcas fruto a fuerza de puños, sino que permanezcas en él. El fruto es la consecuencia. Oración: Jesús, que hoy en el trabajo y en casa yo permanezca en ti. Amén.",
      },
      { type: "h2", text: "Día 5, martes 5 de enero: la ansiedad en oración" },
      {
        type: "p",
        text: "«Por nada estéis afanosos; sino sean notorias vuestras peticiones delante de Dios en toda oración y ruego, con hacimiento de gracias» (Filipenses 4:6). Enero trae cuentas, decisiones y preocupaciones. Pablo no dice que no haya motivos de inquietud, sino que cada uno se convierta en oración. Haz hoy una lista de lo que te preocupa y preséntala a Dios punto por punto. Oración: Padre, te entrego estas cargas y recibo tu paz que sobrepasa todo entendimiento. Amén.",
      },
      { type: "h2", text: "Día 6, miércoles 6 de enero: un sacrificio vivo" },
      {
        type: "p",
        text: "«Os ruego por las misericordias de Dios, que presentéis vuestros cuerpos en sacrificio vivo, santo, agradable a Dios» (Romanos 12:1). Pablo pide entrega, pero empieza por la misericordia: nos consagramos porque ya fuimos amados, no para conseguir amor. Consagrar el año es ofrecer a Dios el cuerpo, el tiempo, la agenda y los hábitos concretos. Oración: Señor, por tu misericordia te ofrezco este día y este año entero. Amén.",
      },
      { type: "h2", text: "Día 7, jueves 7 de enero: amparo y fortaleza" },
      {
        type: "p",
        text: "«Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones» (Salmo 46:1). Al cerrar la primera semana, recuerda que el año traerá también días difíciles. El salmista no niega las tribulaciones; afirma que Dios está presente en ellas y que su ayuda llega a tiempo. Termina la semana escribiendo una promesa bíblica para llevar contigo. Oración: Dios fuerte, sé mi refugio en cada día de este año. Amén.",
      },
      { type: "h2", text: "Después de la primera semana" },
      {
        type: "p",
        text: "Si estos siete días te ayudaron, no los dejes ahí. El [plan de lectura bíblica 2027](/devocionales/plan-de-lectura-biblica-2027) te lleva por toda la Biblia día a día, el [plan devocional del Nuevo Testamento en 90 días](/devocionales/devocional-nuevo-testamento-90-dias) es más breve, y la [guía del versículo diario](/devocionales/guia-del-versiculo-diario) te ayuda a meditar en un solo texto cuando el tiempo es poco. También puedes recibir cada mañana el [versículo bíblico del día](/versiculo-biblico-del-dia).",
      },
    ],
  },
];
