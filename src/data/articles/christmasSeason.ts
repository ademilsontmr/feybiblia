import type { ProtestantArticle } from "../articleTypes";

/**
 * Seasonal cluster: Christmas verses, Advent 2026 reading plan, and the 2027 Bible reading plan.
 * Advent 2026 begins Sunday, November 29; Christmas Day 2026 is a Friday; January 1, 2027 is a Friday.
 * Scripture quotations: Reina-Valera 1909 (public domain).
 */

const WEB_SOURCE = {
  label: "Reina-Valera 1909 (dominio público) — eBible.org",
  url: "https://ebible.org/find/details.php?id=spaRV1909",
};

export const christmasSeasonArticles: ProtestantArticle[] = [
  {
    pillar: "biblia",
    slug: "versiculos-biblicos-de-navidad",
    title: "Versículos bíblicos de Navidad: la historia del nacimiento de Jesús",
    description:
      "Los mejores versículos bíblicos de Navidad —Isaías 9:6, Miqueas 5:2, Lucas 2, Mateo 1— citados de la Reina-Valera 1909, con explicaciones breves para tarjetas, devocionales familiares y la adoración.",
    keywords:
      "versículos de navidad, versículos bíblicos sobre el nacimiento de jesús, textos bíblicos de navidad, citas bíblicas para tarjetas de navidad, versículos del nacimiento de cristo",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nueva guía de temporada sobre las profecías y los relatos de los Evangelios acerca del nacimiento de Cristo.",
    readMinutes: 9,
    faq: [
      {
        q: "¿Cuál es el versículo bíblico principal de la Navidad?",
        a: "Lucas 2:10–11 es el más leído: «No temáis; porque he aquí os doy nuevas de gran gozo, que será para todo el pueblo: que os ha nacido hoy, en la ciudad de David, un Salvador, que es CRISTO el Señor». Isaías 9:6 y Juan 3:16 también son muy populares.",
      },
      {
        q: "¿Dónde está la historia de Navidad en la Biblia?",
        a: "El nacimiento de Jesús se narra en Mateo 1:18–2:12 y en Lucas 1:26–2:20. Juan 1:1–14 explica su significado: el Verbo eterno fue hecho carne.",
      },
      {
        q: "¿Qué versículos del Antiguo Testamento anuncian el nacimiento de Jesús?",
        a: "Entre las profecías clave están Isaías 7:14 (la virgen concebirá), Isaías 9:6 (un niño nos es nacido, hijo nos es dado) y Miqueas 5:2 (un gobernante que saldrá de Belén). Mateo cita directamente Isaías 7:14 y Miqueas 5:2.",
      },
      {
        q: "¿Qué versículo corto de Navidad es bueno para una tarjeta?",
        a: "Algunas opciones populares son Lucas 2:14 («Gloria en las alturas a Dios, y en la tierra paz, buena voluntad para con los hombres»), Mateo 1:23 («Con nosotros Dios») y 2 Corintios 9:15 («Gracias a Dios por su don inefable»).",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Baptist Press — Los versículos bíblicos más populares en Navidad (datos de YouVersion)",
        url: "https://www.baptistpress.com/resource-library/bptoolbox/most-popular-bible-verses-during-christmas/",
      },
      {
        label: "Bible Gateway — Lucas 2",
        url: "https://www.biblegateway.com/passage/?search=Lucas+2&version=RVA",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Cada diciembre aumentan la lectura de la Biblia y las búsquedas bíblicas, porque muchas personas buscan las palabras que están detrás de los villancicos, las tarjetas y los cultos a la luz de las velas. Los datos navideños de YouVersion muestran que los mismos pasajes de Lucas y Mateo vuelven al primer lugar año tras año. Esta guía reúne los versículos bíblicos de Navidad más queridos, citados de la Reina-Valera 1909, de dominio público, y los ordena según se desarrolla la historia: desde las promesas antiguas, pasando por el anuncio del ángel y el pesebre, hasta el significado de todo. Úsalos en devocionales familiares, diapositivas de la iglesia, publicaciones en redes o dentro de una tarjeta.",
      },
      {
        type: "h2",
        text: "Promesas antes del pesebre",
      },
      {
        type: "p",
        text: "La Navidad no comienza en Belén. Comienza en Génesis 3:15, cuando Dios prometió que la simiente de la mujer heriría la cabeza de la serpiente, y recorre a los profetas durante siglos. Los primeros cristianos entendieron el nacimiento de Jesús como el cumplimiento de estas promesas específicas.",
      },
      {
        type: "ul",
        items: [
          "Isaías 9:6 — «Porque un niño nos es nacido, hijo nos es dado; y el principado sobre su hombro: y llamaráse su nombre Admirable, Consejero, Dios fuerte, Padre eterno, Príncipe de paz».",
          "Isaías 9:2 — «El pueblo que andaba en tinieblas vio gran luz: los que moraban en tierra de sombra de muerte, luz resplandeció sobre ellos».",
          "Isaías 7:14 — «Por tanto el mismo Señor os dará señal: He aquí que la virgen concebirá, y parirá hijo, y llamará su nombre Emmanuel».",
          "Miqueas 5:2 — «Mas tú, Beth-lehem Ephrata, pequeña para ser en los millares de Judá, de ti me saldrá el que será Señor en Israel; y sus salidas son desde el principio, desde los días del siglo».",
          "Isaías 60:1 — «Levántate, resplandece; que ha venido tu lumbre, y la gloria de Jehová ha nacido sobre ti».",
        ],
      },
      {
        type: "h3",
        text: "Isaías 9:6: cuatro nombres para un solo niño",
      },
      {
        type: "p",
        text: "Isaías pronunció estas palabras unos 700 años antes de Jesús, cuando Asiria aplastaba a las tribus del norte de Israel. En medio de esa oscuridad prometió un niño con cuatro nombres. Admirable Consejero: un rey cuya sabiduría nunca falla. Dios fuerte: un título que Isaías usa para Dios mismo en 10:21. Padre eterno: un gobernante que cuida de su pueblo para siempre. Príncipe de paz: alguien que pone fin a la guerra y trae shalom. Ningún rey común podría llevar esos nombres. Los cristianos los ven cumplidos en Jesús, plenamente humano y plenamente divino. Händel puso música a este versículo en El Mesías, y sigue siendo una de las frases más citadas de la temporada.",
      },
      {
        type: "h2",
        text: "Los anuncios",
      },
      {
        type: "ul",
        items: [
          "Lucas 1:30–31 — «María, no temas, porque has hallado gracia cerca de Dios. Y he aquí, concebirás en tu seno, y parirás un hijo, y llamarás su nombre JESUS».",
          "Lucas 1:32–33 — «Este será grande, y será llamado Hijo del Altísimo... y de su reino no habrá fin».",
          "Mateo 1:21 — «Y parirá un hijo, y llamarás su nombre JESUS, porque él salvará a su pueblo de sus pecados».",
          "Mateo 1:23 — «He aquí la virgen concebirá y parirá un hijo, y llamarás su nombre Emmanuel, que declarado, es: Con nosotros Dios».",
          "Lucas 1:46–47 — María dijo: «Engrandece mi alma al Señor; y mi espíritu se alegró en Dios mi Salvador».",
        ],
      },
      {
        type: "p",
        text: "El nombre Jesús es la forma griega de Josué, que significa «Jehová salva». El ángel le dice a José exactamente lo que eso significa: él salvará a su pueblo de sus pecados. La Navidad no trata primero de un bebé tierno, sino de un rescatador. El cántico de María en Lucas 1:46–55, llamado el Magníficat, celebra a un Dios que exalta a los humildes y colma de bienes a los hambrientos.",
      },
      {
        type: "h2",
        text: "La noche en Belén",
      },
      {
        type: "ul",
        items: [
          "Lucas 2:7 — «Y parió a su hijo primogénito, y le envolvió en pañales, y acostóle en un pesebre, porque no había lugar para ellos en el mesón».",
          "Lucas 2:10–11 — «No temáis; porque he aquí os doy nuevas de gran gozo, que será para todo el pueblo: que os ha nacido hoy, en la ciudad de David, un Salvador, que es CRISTO el Señor».",
          "Lucas 2:12 — «Y esto os será por señal: hallaréis al niño envuelto en pañales, echado en un pesebre».",
          "Lucas 2:14 — «Gloria en las alturas a Dios, y en la tierra paz, buena voluntad para con los hombres».",
          "Lucas 2:19 — «Mas María guardaba todas estas cosas, confiriéndolas en su corazón».",
        ],
      },
      {
        type: "h3",
        text: "Lucas 2:10–11: buenas nuevas para los pastores",
      },
      {
        type: "p",
        text: "Los primeros en escuchar el anuncio fueron unos pastores que trabajaban en el turno de noche, personas de baja condición social cuyo testimonio ni siquiera se aceptaba en algunos tribunales. El ángel les da tres títulos de un solo aliento: Salvador, Cristo (el Mesías prometido) y Señor (el nombre usado para Dios en el Antiguo Testamento griego). La señal que lo confirma todo es extrañamente humilde: un recién nacido acostado en un pesebre, el comedero de los animales. El Rey de gloria llegó de una manera a la que cualquiera, rico o pobre, podía acercarse.",
      },
      {
        type: "h2",
        text: "Los magos",
      },
      {
        type: "p",
        text: "Mateo 2 cuenta de unos magos del oriente que siguieron una estrella hasta Jerusalén y luego hasta Belén. «Y vista la estrella, se regocijaron con muy grande gozo. Y entrando en la casa, vieron al niño con su madre María, y postrándose, le adoraron» (Mateo 2:10–11). Sus regalos de oro, incienso y mirra a menudo se han interpretado como señales del reinado de Jesús, de su divinidad y de su muerte venidera. Su visita, que se recuerda en la Epifanía el 6 de enero —el Día de Reyes en muchos países hispanos—, muestra que el niño nacido en Israel vino también para las naciones.",
      },
      {
        type: "h2",
        text: "Lo que significa la Navidad",
      },
      {
        type: "ul",
        items: [
          "Juan 1:14 — «Y aquel Verbo fue hecho carne, y habitó entre nosotros (y vimos su gloria, gloria como del unigénito del Padre), lleno de gracia y de verdad».",
          "Gálatas 4:4–5 — «Mas venido el cumplimiento del tiempo, Dios envió su Hijo, hecho de mujer, hecho súbdito a la ley, para que redimiese a los que estaban debajo de la ley, a fin de que recibiésemos la adopción de hijos».",
          "1 Timoteo 1:15 — «Cristo Jesús vino al mundo para salvar a los pecadores, de los cuales yo soy el primero».",
          "Tito 2:11 — «Porque la gracia de Dios que trae salvación a todos los hombres, se manifestó».",
          "2 Corintios 9:15 — «Gracias a Dios por su don inefable».",
        ],
      },
      {
        type: "p",
        text: "Estos versículos explican por qué importa el nacimiento. El Hijo eterno de Dios tomó verdadera carne humana —una doctrina llamada la encarnación— para vivir la vida que nosotros no logramos vivir y morir la muerte que merecíamos. El pesebre apunta a la cruz, y la cruz a la tumba vacía. Por eso Juan 3:16, el versículo más buscado del mundo, también es un versículo de Navidad: «de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito».",
      },
      {
        type: "h2",
        text: "Versículos cortos de Navidad para tarjetas y publicaciones",
      },
      {
        type: "ul",
        items: [
          "«Con nosotros Dios». — Mateo 1:23",
          "«Gloria en las alturas a Dios, y en la tierra paz, buena voluntad para con los hombres». — Lucas 2:14",
          "«Gracias a Dios por su don inefable». — 2 Corintios 9:15",
          "«Aquél era la luz verdadera, que alumbra a todo hombre que viene a este mundo». — Juan 1:9",
          "«Porque un niño nos es nacido, hijo nos es dado». — Isaías 9:6",
          "«Se regocijaron con muy grande gozo». — Mateo 2:10",
        ],
      },
      {
        type: "p",
        text: "Como estas citas provienen de la Reina-Valera 1909, que es de dominio público, puedes imprimirlas y compartirlas libremente. Para tener un ritmo diario hasta el 25 de diciembre, sigue nuestro plan de lectura bíblica de Adviento y lee los capítulos completos de [Lucas 2](/biblia/lucas/2) y [Mateo 1](/biblia/mateo/1) en el lector de la Santa Biblia.",
      },
      {
        type: "h2",
        text: "Una oración de Navidad",
      },
      {
        type: "p",
        text: "Padre, gracias por cumplir tus promesas y enviar a tu Hijo, nacido en Belén. Señor Jesús, Emmanuel, te acercaste para salvarnos de nuestros pecados. Espíritu Santo, llena nuestros hogares del gozo que anunciaron los ángeles y de la paz que solo Cristo da. Que, como los pastores, nos apresuremos a adorarle, y que, como María, guardemos estas cosas en nuestro corazón. Amén.",
      },
    ],
  },
  {
    pillar: "devocionales",
    slug: "plan-de-lectura-de-adviento",
    title: "Plan de lectura bíblica de Adviento 2026: lecturas diarias",
    description:
      "Un plan gratuito de lectura bíblica para el Adviento 2026: Escritura diaria del 29 de noviembre al día de Navidad, con temas semanales de esperanza, paz, gozo y amor para familias.",
    keywords:
      "plan de lectura de adviento, lecturas de adviento 2026, devocional de adviento, lecturas bíblicas para adviento, adviento en familia lecturas diarias",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nuevo plan con fechas para el Adviento 2026, del 29 de noviembre al 25 de diciembre.",
    readMinutes: 9,
    faq: [
      {
        q: "¿Cuándo empieza el Adviento en 2026?",
        a: "El Adviento 2026 comienza el domingo 29 de noviembre, el cuarto domingo antes de Navidad. El día de Navidad cae el viernes 25 de diciembre, así que este año la temporada de Adviento dura 26 días más la Navidad.",
      },
      {
        q: "¿Cuáles son los cuatro temas del Adviento?",
        a: "Muchas iglesias protestantes usan esperanza, paz, gozo y amor para los cuatro domingos, a menudo encendiendo una vela cada semana. Algunas tradiciones los ordenan de otra manera o usan nombres como profecía, Belén, pastores y ángeles.",
      },
      {
        q: "¿Los protestantes celebran el Adviento?",
        a: "Sí. Luteranos, anglicanos, metodistas, presbiterianos y muchas iglesias bautistas y no denominacionales observan el Adviento como una temporada de preparación para la Navidad, aunque la Escritura no lo ordena.",
      },
      {
        q: "¿Cuánto tiempo toma cada lectura de Adviento?",
        a: "La mayoría de las lecturas de este plan toman entre cinco y diez minutos, lo bastante breves para leerlas en voz alta con los niños en la cena o antes de dormir.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Encyclopaedia Britannica — Adviento",
        url: "https://www.britannica.com/topic/Advent",
      },
      {
        label: "Leccionario Común Revisado — Biblioteca de la Facultad de Teología de Vanderbilt",
        url: "https://lectionary.library.vanderbilt.edu/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "La palabra Adviento viene del latín adventus, que significa «venida» o «llegada». Durante siglos, los cristianos han apartado las cuatro semanas anteriores a la Navidad para recordar cómo el pueblo de Dios esperó al Mesías y para preparar su corazón para su regreso. En 2026, el Adviento comienza el domingo 29 de noviembre, y la Navidad cae en viernes. Este plan de lectura gratuito te da un pasaje breve para cada día desde el 29 de noviembre hasta el día de Navidad, organizado bajo los cuatro temas que usan muchas iglesias protestantes: esperanza, paz, gozo y amor. Cada lectura toma entre cinco y diez minutos.",
      },
      {
        type: "h2",
        text: "Cómo usar este plan",
      },
      {
        type: "p",
        text: "Lee el pasaje, hazte una o dos preguntas y ora brevemente. Si tienes hijos, lee en voz alta durante la cena y deja que cada uno comparta una palabra o una imagen del texto. Si usas una corona de Adviento, enciende la vela de la semana antes de leer. No pasa nada si te saltas un día; simplemente retoma con la fecha de hoy en lugar de intentar ponerte al día. La meta no es una racha perfecta, sino un corazón preparado para celebrar a Cristo.",
      },
      {
        type: "ul",
        items: [
          "¿Qué muestra este pasaje acerca de las promesas de Dios?",
          "¿Qué revela acerca del Rey que viene?",
          "¿Cómo debo esperar el regreso de Cristo esta semana?",
        ],
      },
      {
        type: "h2",
        text: "Semana 1: Esperanza (29 de noviembre – 5 de diciembre)",
      },
      {
        type: "p",
        text: "La primera semana mira hacia las promesas más antiguas de un Salvador. En la Escritura, la esperanza no es un simple deseo; es la confianza en lo que Dios ha dicho que hará.",
      },
      {
        type: "ul",
        items: [
          "Dom. 29 de nov. — Génesis 3:8–15: la primera promesa de que la simiente de la mujer herirá a la serpiente.",
          "Lun. 30 de nov. — Génesis 12:1–3: por medio de la familia de Abraham serán benditas todas las naciones.",
          "Mar. 1 de dic. — Isaías 9:1–7: una gran luz y un niño llamado Príncipe de paz.",
          "Mié. 2 de dic. — Isaías 11:1–10: una vara del tronco de Isaí y un reino de justicia.",
          "Jue. 3 de dic. — Jeremías 33:14–16: un Renuevo de justicia para David.",
          "Vie. 4 de dic. — Miqueas 5:2–5: un gobernante que sale de la pequeña Belén.",
          "Sáb. 5 de dic. — Romanos 15:4–13: el Dios de esperanza nos llena de gozo y paz.",
        ],
      },
      {
        type: "h2",
        text: "Semana 2: Paz (6 – 12 de diciembre)",
      },
      {
        type: "p",
        text: "La segunda semana se dirige a los mensajeros que prepararon el camino. La paz de Dios comienza con consuelo para quienes han estado lejos de él.",
      },
      {
        type: "ul",
        items: [
          "Dom. 6 de dic. — Isaías 40:1–11: «Consolaos, consolaos, pueblo mío», y una voz en el desierto.",
          "Lun. 7 de dic. — Malaquías 3:1–4: el mensajero que preparará el camino del Señor.",
          "Mar. 8 de dic. — Lucas 1:5–25: la promesa del ángel a Zacarías y Elisabet.",
          "Mié. 9 de dic. — Lucas 1:57–80: el nacimiento de Juan el Bautista y el cántico de salvación de Zacarías.",
          "Jue. 10 de dic. — Marcos 1:1–8: Juan prepara el camino en el desierto.",
          "Vie. 11 de dic. — Juan 1:1–14: el Verbo que estaba con Dios fue hecho carne.",
          "Sáb. 12 de dic. — Filipenses 4:4–7: la paz de Dios que guarda nuestros corazones.",
        ],
      },
      {
        type: "h2",
        text: "Semana 3: Gozo (13 – 19 de diciembre)",
      },
      {
        type: "p",
        text: "La tercera semana, a veces marcada con una vela rosada, celebra el gozo de la salvación que se acerca, especialmente a través de la fe de María y José.",
      },
      {
        type: "ul",
        items: [
          "Dom. 13 de dic. — Isaías 35: el desierto florece y los redimidos vuelven cantando.",
          "Lun. 14 de dic. — Sofonías 3:14–20: el Señor se goza sobre su pueblo con cánticos.",
          "Mar. 15 de dic. — Lucas 1:26–38: el anuncio de Gabriel a María.",
          "Mié. 16 de dic. — Lucas 1:39–56: María visita a Elisabet y canta el Magníficat.",
          "Jue. 17 de dic. — Mateo 1:18–25: el sueño de José y el nombre Emmanuel.",
          "Vie. 18 de dic. — Salmo 98: cantad un cántico nuevo, porque el Señor ha hecho maravillas.",
          "Sáb. 19 de dic. — Isaías 61:1–3: buenas nuevas para los abatidos y los quebrantados de corazón.",
        ],
      },
      {
        type: "h2",
        text: "Semana 4: Amor (20 – 24 de diciembre)",
      },
      {
        type: "p",
        text: "Los últimos días antes de Navidad se enfocan en el amor que movió a Dios a enviar a su Hijo y en la humildad del Hijo que vino.",
      },
      {
        type: "ul",
        items: [
          "Dom. 20 de dic. — 1 Juan 4:7–16: Dios mostró su amor enviando a su Hijo unigénito.",
          "Lun. 21 de dic. — Gálatas 4:4–7: en el cumplimiento del tiempo, Dios envió a su Hijo para que fuéramos adoptados.",
          "Mar. 22 de dic. — Filipenses 2:5–11: Cristo se anonadó a sí mismo y tomó forma de siervo.",
          "Mié. 23 de dic. — Tito 2:11–14: la gracia de Dios se ha manifestado, trayendo salvación.",
          "Jue. 24 de dic. (Nochebuena) — Isaías 52:7–10: cuán hermosos son los pies del que trae alegres nuevas.",
        ],
      },
      {
        type: "h2",
        text: "Día de Navidad: viernes 25 de diciembre",
      },
      {
        type: "p",
        text: "Lee Lucas 2:1–20 en voz alta con tu familia o tu iglesia: el viaje a Belén, el nacimiento en un pesebre, el cántico de los ángeles y la adoración de los pastores. Si tienes tiempo, añade Juan 3:16–17. Para más pasajes que compartir hoy, consulta nuestra guía de versículos bíblicos de Navidad. Luego, el 6 de enero, lee Mateo 2:1–12 para recordar a los magos en la Epifanía.",
      },
      {
        type: "h2",
        text: "El Adviento también habla de la segunda venida",
      },
      {
        type: "p",
        text: "El Adviento mira en dos direcciones. Recuerda la primera venida de Jesús en humildad y espera con anhelo su segunda venida en gloria. La última oración de la Biblia es una oración de Adviento: «Amén, sea así. Ven, Señor Jesús» (Apocalipsis 22:20). Mientras lees, deja que la espera de Israel te enseñe a esperar bien el día en que Cristo hará nuevas todas las cosas. Esa esperanza cambia la manera en que vivimos diciembre: menos prisa, más adoración y generosidad hacia quienes atraviesan dificultades en esta temporada.",
      },
      {
        type: "h2",
        text: "Después de Navidad: sigue leyendo",
      },
      {
        type: "p",
        text: "Muchas personas descubren que un mes de lecturas diarias de Adviento forma un hábito que quieren conservar. Cuando llegue enero, continúa con nuestro plan de lectura bíblica 2027, que te lleva por toda la Biblia en un año, o con la guía del hábito del versículo diario si prefieres algo más breve.",
      },
    ],
  },
  {
    pillar: "devocionales",
    slug: "plan-de-lectura-biblica-2027",
    title: "Plan de lectura bíblica 2027: calendario mes a mes",
    description:
      "Un plan gratuito de lectura bíblica para 2027: lee toda la Biblia del 1 de enero al 31 de diciembre con un calendario sencillo, mes a mes, de lecturas del Antiguo y del Nuevo Testamento.",
    keywords:
      "plan de lectura bíblica 2027, calendario de lectura de la biblia 2027, leer la biblia en 2027, plan mensual de lectura bíblica, toda la biblia en un año 2027",
    published: "2026-11-24",
    updated: "2026-11-24",
    updateNote: "Nuevo calendario 2027 con porciones mensuales equilibradas del Antiguo y del Nuevo Testamento.",
    readMinutes: 8,
    faq: [
      {
        q: "¿Cuántos capítulos al día debo leer para terminar la Biblia en 2027?",
        a: "La Biblia protestante tiene 1.189 capítulos. Leer unos tres capítulos y cuarto al día, aproximadamente dos y medio del Antiguo Testamento y uno del Nuevo Testamento, te permite terminarla el 31 de diciembre de 2027.",
      },
      {
        q: "¿Cuándo debo empezar el plan de lectura bíblica 2027?",
        a: "El 1 de enero de 2027, que cae en viernes, es el inicio natural. Si empiezas más tarde, comienza con las lecturas del mes actual y añade algunos capítulos extra los fines de semana, o simplemente termina a principios de 2028.",
      },
      {
        q: "¿Es un plan cronológico o canónico?",
        a: "Es canónico: sigue el orden de los libros en una Biblia protestante, con una sección del Antiguo Testamento y otra del Nuevo Testamento que se leen en paralelo.",
      },
      {
        q: "¿Qué hago si me atraso?",
        a: "Salta a la fecha de hoy en lugar de intentar ponerte al día con todo de una vez. Las lecturas pendientes se pueden recuperar después, o el plan puede extenderse a un segundo año. La constancia importa más que la velocidad.",
      },
    ],
    sources: [
      WEB_SOURCE,
      {
        label: "Logos — Planes gratuitos de lectura bíblica",
        url: "https://www.logos.com/grow/68-free-bible-reading-plans/",
      },
      {
        label: "Center for Bible Engagement — Investigación sobre la lectura bíblica y el crecimiento espiritual",
        url: "https://www.centerforbibleengagement.org/",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "Cada diciembre aumentan las búsquedas de un plan de lectura bíblica para el año nuevo, porque muchas personas deciden que este será el año en que por fin leerán toda la Biblia. Este plan gratuito para 2027 está diseñado para que esa meta sea realista. Divide los 1.189 capítulos de la Biblia protestante en doce porciones mensuales de extensión casi idéntica, con dos secciones que se leen en paralelo: una por el Antiguo Testamento y otra por el Nuevo. El 1 de enero de 2027 cae en viernes, así que puedes empezar el año con un primer fin de semana corto y luego acomodarte al ritmo.",
      },
      {
        type: "h2",
        text: "Cómo funciona el plan 2027",
      },
      {
        type: "ul",
        items: [
          "Sección del Antiguo Testamento: unos 77 capítulos al mes, es decir, dos o tres capítulos al día.",
          "Sección del Nuevo Testamento: unos 22 capítulos al mes, más o menos un capítulo casi todos los días.",
          "Total: alrededor de tres capítulos y cuarto al día, unos 15 a 20 minutos para la mayoría de los lectores.",
          "Orden: canónico, siguiendo el índice de tu Biblia, para que siempre sepas qué sigue.",
          "Flexibilidad: cada mes es independiente, así que una mala semana nunca arruina el año.",
        ],
      },
      {
        type: "h2",
        text: "Calendario mes a mes",
      },
      {
        type: "p",
        text: "Cada línea muestra primero la porción del Antiguo Testamento y luego la del Nuevo Testamento. Divide cada porción entre los días del mes, o lee un poco más los fines de semana si entre semana estás muy ocupado.",
      },
      {
        type: "ul",
        items: [
          "Enero — Génesis 1 a Éxodo 27 · Mateo 1–22",
          "Febrero — Éxodo 28 a Deuteronomio 2 · Mateo 23 a Marcos 15",
          "Marzo — Deuteronomio 3 a Jueces 21 · Marcos 16 a Lucas 21",
          "Abril — Rut 1 a 1 Reyes 19 · Lucas 22 a Juan 19",
          "Mayo — 1 Reyes 20 a 2 Crónicas 20 · Juan 20 a Hechos 19",
          "Junio — 2 Crónicas 21 a Job 29 · Hechos 20 a Romanos 13",
          "Julio — Job 30 a Salmo 64 · Romanos 14 a 2 Corintios 3",
          "Agosto — Salmos 65–141 · 2 Corintios 4 a Efesios 5",
          "Septiembre — Salmo 142 a Isaías 18 · Efesios 6 a 1 Timoteo 5",
          "Octubre — Isaías 19 a Jeremías 29 · 1 Timoteo 6 a Hebreos 13",
          "Noviembre — Jeremías 30 a Daniel 2 · Santiago 1 a Judas",
          "Diciembre — Daniel 3 a Malaquías 4 · Apocalipsis 1–22",
        ],
      },
      {
        type: "h2",
        text: "Lo que leerás en cada temporada",
      },
      {
        type: "p",
        text: "Los primeros meses te llevan por los comienzos: la creación, los patriarcas, el Éxodo y la ley, junto con los relatos de Mateo y Marcos sobre Jesús. Después vienen la historia de Israel en la tierra y los Evangelios de Lucas y Juan, con la Pascua de Resurrección el 28 de marzo de 2027, cerca de tu lectura de los últimos capítulos de Marcos y del comienzo del relato de la pasión en Lucas. A mitad de año avanzas por el final de los reyes, Job y los Salmos, mientras la sección del Nuevo Testamento sigue los viajes misioneros de Pablo y su carta a los Romanos. Los meses siguientes traen a los grandes profetas Isaías y Jeremías y las cartas más breves, y diciembre cierra el año con Daniel, los profetas menores y Apocalipsis, terminando con la promesa de una nueva creación justo cuando comienza la temporada navideña.",
      },
      {
        type: "h2",
        text: "Consejos para terminar el año",
      },
      {
        type: "ul",
        items: [
          "Elige un momento y un lugar fijos, como antes del desayuno o durante el almuerzo.",
          "En los días ocupados, lee primero el capítulo del Nuevo Testamento para nunca perder el hilo de la historia de Jesús.",
          "Lleva un diario de una línea: una cosa que aprendiste de Dios cada día.",
          "Busca un compañero de lectura o un grupo pequeño y repórtate una vez por semana.",
          "Cuando llegues a libros difíciles como Levítico o Crónicas, lee primero una introducción y busca cómo apuntan a Cristo.",
          "Marca cada mes terminado en un calendario y celebra las pequeñas metas.",
        ],
      },
      {
        type: "h2",
        text: "Prepárate en diciembre",
      },
      {
        type: "p",
        text: "El mejor momento para prepararte para un año de lectura es el mes anterior a comenzar. Elige la Biblia que usarás, ya sea una copia impresa que puedas marcar o el lector gratuito en línea. Decide dónde llevarás el registro de tu avance, como una lista de papel pegada dentro de tu Biblia o una nota en tu celular. Cuéntale tu meta a un amigo o familiar y pídele que te pregunte cómo vas en febrero, el mes en que muchos lectores se estancan en las leyes de Levítico. Si estás siguiendo nuestro plan de Adviento, el hábito que formes en diciembre te llevará directamente al 1 de enero.",
      },
      {
        type: "h2",
        text: "Otras maneras de leer en 2027",
      },
      {
        type: "p",
        text: "Un plan de toda la Biblia no es la única opción fiel. Si tres capítulos al día son demasiado por ahora, prueba primero nuestro devocional de 90 días por el Nuevo Testamento, o lee un capítulo al día de los Evangelios y los Salmos. Para una explicación más profunda de los distintos enfoques, incluidos los planes cronológicos y temáticos, consulta la guía del plan de lectura bíblica en un año. Cada capítulo de este calendario enlaza al lector gratuito de la Santa Biblia, así que puedes empezar a leer [Génesis 1](/biblia/genesis/1) ahora mismo.",
      },
      {
        type: "h2",
        text: "Una oración para un año en la Palabra de Dios",
      },
      {
        type: "p",
        text: "Señor, al comenzar un nuevo año, dame hambre de tu Palabra. «Abre mis ojos, y miraré las maravillas de tu ley». Cuando esté cansado o distraído, ayúdame a seguir adelante, y cuando me atrase, recuérdame que tus misericordias «nuevas son cada mañana». Que este año de lectura me acerque más a Jesús y cambie la manera en que te amo a ti y a los demás. Amén.",
      },
    ],
  },
];
