import { jsPDF } from "jspdf";
import { SITE_URL } from "../lib/site";

export interface GuideAreaScores {
  worship: number;
  prayer: number;
  doctrine: number;
  habits: number;
  witness: number;
}

type AreaKey = keyof GuideAreaScores;

interface GuideDay {
  dia: string;
  acao: string;
  tempo: string;
}

interface GuideData {
  userName: string;
  score: number;
  levelTitle: string;
  levelDescription: string;
  areaScores: GuideAreaScores;
  diagnoses: Record<AreaKey, string>;
  verse: { texto: string; referencia: string };
  mentor: { nome: string; titulo: string; oracao: string };
  sevenDayPlan: GuideDay[];
  virtues: { nome: string; descricao: string }[];
  recommendations: string[];
  practices: string[];
  quote: { citacao: string; santo: string; reflexao: string };
}

const AREA_LABEL: Record<AreaKey, string> = {
  worship: "Adoración e iglesia",
  prayer: "Vida de oración",
  doctrine: "Doctrina y Biblia",
  habits: "Hábitos cristianos",
  witness: "Testimonio",
};

const AREA_PHRASE: Record<AreaKey, string> = {
  worship: "la adoración y la iglesia",
  prayer: "la oración",
  doctrine: "la doctrina y la Biblia",
  habits: "los hábitos cristianos",
  witness: "el testimonio",
};

const NAVY: [number, number, number] = [12, 75, 148];
const GOLD: [number, number, number] = [168, 124, 24];
const INK: [number, number, number] = [32, 32, 32];
const MUTED: [number, number, number] = [90, 90, 90];

export function buildProtestantGuideDoc(data: GuideData) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  const firstName = data.userName.split(" ")[0] || data.userName;
  const ranked = (Object.keys(AREA_LABEL) as AreaKey[])
    .map((key) => ({ key, score: data.areaScores[key] }))
    .sort((a, b) => b.score - a.score);
  const strongest = ranked[0];
  const weakest = ranked[ranked.length - 1];
  const nextStep: Record<AreaKey, string> = {
    worship:
      "Este mes, haz del día del Señor el ancla de tu semana. Llega a tiempo para estar en silencio antes del primer canto y, antes de irte, pregúntale a una persona cómo puedes orar por ella.",
    prayer:
      "Este mes, protege un pequeño encuentro diario con Dios. Diez minutos fieles harán más que una hora que solo tienes en mente. Ten cinco nombres en una tarjeta donde oras, y ora por ellos antes de orar por ti.",
    doctrine:
      "Este mes, lee con un lápiz en la mano. Por cada capítulo escribe tres líneas: qué dice el texto, qué dice acerca de Cristo y un paso que darás. Las preguntas son bienvenidas. Un montón de opiniones no sustituye al pasaje.",
    habits:
      "Este mes, elige una obediencia secreta: hablar con verdad, una ofrenda discreta o una hora fija en la que se apaga la pantalla. Revísala por la noche con una sola frase de oración. No lleves la cuenta comparándote con otros cristianos.",
    witness:
      "Este mes, ora por tres personas por su nombre y cuéntale a una de ellas, con palabras sencillas, lo que Jesús ha hecho por ti. La invitación a la iglesia puede venir después. El evangelio va primero.",
  };
  const prepared = new Date().toLocaleDateString("es", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  let y = 20;

  const setFill = (rgb: [number, number, number]) => doc.setFillColor(rgb[0], rgb[1], rgb[2]);
  const setDraw = (rgb: [number, number, number]) => doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
  const setInk = (rgb: [number, number, number]) => doc.setTextColor(rgb[0], rgb[1], rgb[2]);

  const ensure = (height: number) => {
    if (y + height <= pageHeight - 20) return;
    doc.addPage();
    y = 20;
  };

  const paragraph = (text: string, size = 11, leading = 5.15) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(size);
    setInk(INK);
    const lines: string[] = doc.splitTextToSize(text, contentWidth);
    for (const line of lines) {
      ensure(leading + 1);
      doc.text(line, margin, y);
      y += leading;
    }
    y += 3.2;
  };

  const bullets = (items: string[]) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    setInk(INK);
    for (const item of items) {
      const lines: string[] = doc.splitTextToSize(item, contentWidth - 8);
      ensure(lines.length * 5.15 + 1.5);
      doc.setFillColor(168, 124, 24);
      doc.circle(margin + 1.4, y - 1.2, 0.8, "F");
      doc.text(lines, margin + 6, y);
      y += lines.length * 5.15 + 1.6;
    }
    y += 2;
  };

  const quoteBox = (text: string, cite: string) => {
    doc.setFont("helvetica", "italic");
    doc.setFontSize(11);
    const lines: string[] = doc.splitTextToSize(text, contentWidth - 12);
    const boxH = 10 + lines.length * 5.1 + 6;
    ensure(boxH + 4);
    setFill([245, 241, 230]);
    doc.roundedRect(margin, y - 4, contentWidth, boxH, 2, 2, "F");
    setDraw(GOLD);
    doc.setLineWidth(1);
    doc.line(margin, y - 4, margin, y - 4 + boxH);
    setInk(NAVY);
    doc.text(lines, margin + 6, y + 2);
    y += lines.length * 5.1 + 3;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    setInk(GOLD);
    doc.text(cite, margin + 6, y);
    // Box bottom sits 9mm below the cite baseline; leave room for the next line's ascenders.
    y += 16;
    setInk(INK);
  };

  const chapter = (kicker: string, title: string) => {
    doc.addPage();
    y = 22;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    setInk(GOLD);
    doc.text(kicker.toUpperCase(), margin, y);
    y += 8;
    doc.setFontSize(18);
    setInk(NAVY);
    const lines: string[] = doc.splitTextToSize(title, contentWidth);
    doc.text(lines, margin, y);
    y += lines.length * 7.4 + 2;
    setDraw(GOLD);
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + 32, y);
    y += 8;
  };

  const subhead = (title: string) => {
    ensure(12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    setInk(NAVY);
    doc.text(title, margin, y);
    y += 7;
  };

  const paintCover = () => {
    setFill(NAVY);
    doc.rect(0, 0, pageWidth, pageHeight, "F");
    setFill(GOLD);
    doc.rect(0, 0, 8, pageHeight, "F");

    setInk([255, 255, 255]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("FE Y BIBLIA", margin + 6, 28);
    doc.setFontSize(13);
    doc.text("GUÍA PERSONAL DE CRECIMIENTO PROTESTANTE", margin + 6, 42);

    doc.setFontSize(28);
    const nameLines: string[] = doc.splitTextToSize(data.userName, contentWidth - 6);
    doc.text(nameLines, margin + 6, 68);
    const nameBottom = 68 + (nameLines.length - 1) * 11;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(prepared, margin + 6, nameBottom + 12);

    setFill([255, 255, 255]);
    doc.roundedRect(margin + 6, 108, contentWidth - 10, 52, 2, 2, "F");
    setInk(NAVY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Tu resultado", margin + 12, 120);
    doc.setFontSize(22);
    doc.text(`${data.score}%`, margin + 12, 134);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(data.levelTitle, margin + 42, 132);
    doc.setFontSize(10);
    setInk(MUTED);
    const desc: string[] = doc.splitTextToSize(data.levelDescription, contentWidth - 28);
    doc.text(desc.slice(0, 3), margin + 12, 144);

    setInk([255, 255, 255]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Escrita a partir de tus cinco pilares de fe", margin + 6, 178);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    let row = 188;
    for (const area of ranked) {
      doc.text(`${AREA_LABEL[area.key]}`, margin + 6, row);
      doc.text(`${area.score}%`, pageWidth - margin - 8, row, { align: "right" });
      row += 8;
    }

    doc.setFontSize(10);
    const focus = `Este mes, presta especial atención a ${AREA_PHRASE[weakest.key]} (${weakest.score}%). Tu mayor fortaleza en este momento es ${AREA_PHRASE[strongest.key]} (${strongest.score}%).`;
    const focusLines: string[] = doc.splitTextToSize(focus, contentWidth - 6);
    doc.text(focusLines, margin + 6, row + 6);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);
    doc.text("Solo la Escritura. Solo la gracia. Solo la fe. Solo Cristo. Solo a Dios la gloria.", margin + 6, pageHeight - 22);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    setInk([255, 255, 255]);
    doc.textWithLink(SITE_URL, margin + 6, pageHeight - 12, { url: SITE_URL });
  };

  const paintLetter = () => {
    chapter("Una carta para ti", `${firstName}, esta guía fue escrita a partir de tus respuestas`);
    const tone =
      data.score >= 75
        ? `Obtuviste ${data.score}% y llegaste al nivel ${data.levelTitle}. Eso es un regalo, no una meta final. La fe madura sigue necesitando los medios ordinarios de gracia: la Palabra predicada, la oración, la Mesa del Señor y hermanos y hermanas que te digan la verdad.`
        : data.score >= 40
          ? `Obtuviste ${data.score}% y llegaste al nivel ${data.levelTitle}. Ya estás en el camino. Esta guía no te avergonzará por lo que falta. Te dará una regla de vida que de verdad puedas cumplir, arraigada en el evangelio y no en la presión religiosa.`
          : `Obtuviste ${data.score}% y llegaste al nivel ${data.levelTitle}. Escucha esto primero: este número no es tu posición delante de Dios. Cristo recibe a los que llegan con las manos vacías. Esta guía es una puerta de regreso a la Escritura, a la oración y a la iglesia, un pequeño paso a la vez.`;

    paragraph(`Hola, ${firstName}:`);
    paragraph(tone);
    paragraph(
      `${data.levelDescription} Tu área más fuerte en este test es ${AREA_PHRASE[strongest.key]}, con ${strongest.score}%. Da gracias a Dios por ello y ponlo al servicio de otros. Tu área más baja es ${AREA_PHRASE[weakest.key]}, con ${weakest.score}%. Ese es el capítulo que conviene releer, y el punto donde comienza el plan de siete días al final de esta guía.`
    );
    paragraph(
      "La fe protestante no es un estado de ánimo ni una tradición familiar. Es confiar en el Dios que habla en la Escritura, que salva a los pecadores por gracia mediante la fe en Jesucristo y que reúne a un pueblo para adorarle. Los reformadores no inventaron una religión nueva. Llamaron a la iglesia a volver al evangelio que había quedado sepultado bajo el mérito humano, el miedo y las reglas añadidas."
    );
    quoteBox(`"${data.quote.citacao}"`, `${data.quote.santo} - ${data.quote.reflexao}`);
    subhead("Cómo usar estas páginas");
    bullets([
      "Lee un capítulo al día, despacio, con la Biblia abierta a tu lado.",
      "Marca una frase que obedecerás antes de que termine el día.",
      "Ora en voz alta las oraciones escritas. No te limites a estar de acuerdo con ellas.",
      "Cuéntale a un cristiano lo que estás practicando esta semana.",
      "Vuelve a la página de tu pilar más débil cuando te sientas estancado.",
    ]);
    paragraph(
      "Nada en esta guía añade algo a la obra consumada de Cristo. Es un mapa para quienes ya le pertenecen o están listos para venir a Él. Si nunca has confiado en Cristo, empieza por el capítulo del evangelio y háblale con sinceridad antes de intentar mejorar tus hábitos."
    );
  };

  const paintProfile = () => {
    chapter("Tu perfil de fe", "Cinco pilares, leídos a la luz del evangelio");
    paragraph(
      `${firstName}, un puntaje puede ayudarte a ver un patrón. No puede medir el amor de Dios ni demostrar que estás justificado. La justificación es el veredicto de Dios, recibido por la fe en Cristo, no una calificación que se gana con asistencia, sentimientos o disciplina. Usa estos números como un diagnóstico de hábitos y anhelos, y luego corre a Cristo en lugar de refugiarte en la superación personal.`
    );

    for (const area of ranked) {
      ensure(18);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      setInk(NAVY);
      doc.text(`${AREA_LABEL[area.key]}  ${area.score}%`, margin, y);
      y += 3.5;
      setFill([230, 226, 216]);
      doc.roundedRect(margin, y, contentWidth, 3, 1, 1, "F");
      setFill(area.score >= 70 ? [46, 125, 80] : area.score >= 40 ? GOLD : NAVY);
      const width = Math.max(3, contentWidth * (area.score / 100));
      doc.roundedRect(margin, y, width, 3, 1, 1, "F");
      y += 8;
      paragraph(data.diagnoses[area.key]);
      paragraph(nextStep[area.key]);
    }

    paragraph(
      `Si recuerdas solo una línea de este perfil, que sea esta: fortalece ${AREA_PHRASE[weakest.key]} sin descuidar ${AREA_PHRASE[strongest.key]}. La gracia no aplana tus dones. Los dirige hacia el amor a Dios y al prójimo.`
    );
  };

  const paintGospel = () => {
    chapter("El evangelio", "Lo que la fe protestante se niega a olvidar");
    paragraph(
      "Antes de los hábitos, hay una noticia. Dios hizo el mundo bueno y creó al hombre y a la mujer a su imagen, para conocerle, gobernar su mundo con sabiduría y caminar con Él sin vergüenza. Nos apartamos de ese llamado. Preferimos nuestra propia sabiduría, nuestra propia gloria y nuestro propio camino. La Escritura llama a esto pecado. No es solo una lista de errores. Es una relación rota con el Dios santo, y nos deja culpables, inquietos e incapaces de repararnos a nosotros mismos."
    );
    paragraph(
      "Dios no abandonó su mundo. Prometió un Redentor y, en el cumplimiento del tiempo, el Hijo eterno tomó nuestra carne. Jesús de Nazaret vivió la vida humana fiel que nosotros no hemos vivido. Enseñó el reino, recibió a los pecadores, obedeció al Padre y fue a la cruz. Allí cargó con el castigo que merecían nuestros pecados. Murió, fue sepultado y al tercer día resucitó corporalmente de entre los muertos. Ascendió y ahora intercede por su pueblo. Vendrá otra vez para juzgar a los vivos y a los muertos y para hacer nuevas todas las cosas."
    );
    paragraph(
      "El llamado del evangelio no es \"esfuérzate más y espera que la balanza se incline\". Es \"arrepiéntete y cree\". Arrepentirse es apartarse del gobierno propio y de la confianza en nuestra propia bondad. Creer es descansar todo el peso de nuestra aceptación ante Dios en Jesucristo: su vida, su muerte, su resurrección. Al que viene a Él, jamás lo echará fuera."
    );
    quoteBox(
      "\"Porque por gracia sois salvos por la fe; y esto no de vosotros, pues es don de Dios: No por obras, para que nadie se gloríe.\"",
      "Efesios 2:8-9 (RV1909)"
    );
    paragraph(
      `${firstName}, si tu puntaje en el test es alto, no te jactes. Si es bajo, no te desesperes. Ambas reacciones olvidan que la salvación es un regalo. La vida cristiana que sigue es obediencia agradecida, no una segunda forma de ganar lo que Cristo ya terminó.`
    );
  };

  const paintJustification = () => {
    chapter("Gracia y fe", "Justificado por Cristo, no por el puntaje");
    paragraph(
      "La justificación es la declaración de Dios, de una vez para siempre, de que un pecador es justo ante sus ojos. La justicia que se nos cuenta no es un resumen de nuestras mejores semanas. Es la justicia de Cristo, imputada, acreditada, a todo el que confía en Él. Roma enseñó, y todavía enseña, que la justificación es un proceso en el que la gracia es infundida y el creyente debe cooperar, de modo que la aceptación final depende de una justicia inherente. Los reformadores respondieron con Pablo: el hombre es justificado por la fe sin las obras de la ley (Romanos 3:28)."
    );
    paragraph(
      "La fe no es una obra que le ofrecemos a Dios. La fe es la mano vacía que recibe a Cristo. Es confianza personal, no un optimismo vago ni un simple acuerdo con un credo. \"Somos salvos solo por la fe, pero la fe que salva nunca está sola.\" La fe verdadera nos une a Cristo, y la persona unida a Cristo comienza a amar, a arrepentirse y a obedecer. Las buenas obras son el fruto de la justificación, nunca la raíz."
    );
    subhead("Unión con Cristo");
    paragraph(
      "La manera favorita de Pablo para describir al cristiano es \"en Cristo\". Morimos con Él y resucitamos con Él (Romanos 6). Su historial cuenta a nuestro favor. Su Espíritu habita en nosotros. Por eso la piedad protestante no es una escalera de méritos. Es una vida vivida dentro de un regalo consumado. Cuando fallas, no vuelves a subir al favor de Dios acumulando penitencias. Confiesas, recuerdas la cruz y sigues adelante como alguien que ya ha sido adoptado."
    );
    paragraph(
      `Tu nivel, ${data.levelTitle}, describe la forma de tus hábitos actuales. No te da un nombre nuevo. Si confías en Cristo, tu nombre delante del Padre es "hijo" o "hija", no "${data.score} por ciento". Deja que ese veredicto te libere para trabajar en ${AREA_PHRASE[weakest.key]} sin temor a que el amor de Dios dependa del próximo test.`
    );
  };

  const paintScripture = () => {
    chapter("Sola Scriptura", "La Biblia basta para gobernar la iglesia");
    paragraph(
      "Sola Scriptura significa que solo la Escritura es la autoridad final para la fe y la vida. No significa que los cristianos lean la Biblia solos, sin iglesia, sin maestros o sin los credos. Significa que ningún papa, concilio, visión o tradición puede atar la conciencia donde la Escritura no lo hace. La iglesia es sierva de la Palabra. Ella reconoce las Escrituras; no crea su autoridad. \"Toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia\" (2 Timoteo 3:16)."
    );
    paragraph(
      "Los protestantes reciben como canon los sesenta y seis libros del Antiguo y del Nuevo Testamento: la Ley, los Profetas y los Escritos, y luego los Evangelios, Hechos, las Epístolas y Apocalipsis. Los leemos como una sola historia centrada en Cristo. El Antiguo Testamento lo promete. Los Evangelios lo presentan. Hechos lo muestra edificando su iglesia. Las cartas despliegan su evangelio. Apocalipsis lo muestra reinando y volviendo."
    );
    subhead("Cómo leer un pasaje");
    bullets([
      "Ora. Pide al Espíritu que inspiró el texto que te dé una mente humilde.",
      "Observa. ¿Qué dice realmente el pasaje? Fíjate en las palabras repetidas y en el hilo del argumento.",
      "Contexto. ¿Quién lo escribió, a quién, y qué viene justo antes y después?",
      "Cristo. ¿Cómo revela este texto a Dios y cómo te lleva al evangelio?",
      "Obedece. Nombra una respuesta concreta antes de cerrar la Biblia.",
    ]);
    const reading =
      data.areaScores.doctrine >= 70
        ? `${firstName}, tu puntaje en doctrina es ${data.areaScores.doctrine}%. Ya conoces el panorama general. Profundiza: lee completa una carta del Nuevo Testamento este mes y luego un profeta. Lleva un cuaderno con tres columnas: qué dice el texto, qué dice acerca de Cristo y qué harás tú.`
        : data.areaScores.doctrine >= 40
          ? `${firstName}, tu puntaje en doctrina es ${data.areaScores.doctrine}%. Construye un fundamento antes de coleccionar opiniones. Lee el Evangelio de Juan este mes, un capítulo al día, y después Romanos 1-8. Escribe el evangelio en cinco oraciones propias y ponlas a prueba con la Escritura.`
          : `${firstName}, tu puntaje en doctrina es ${data.areaScores.doctrine}%. Empieza más pequeño de lo que crees. Lee un salmo por la mañana y Juan 1 esta semana. Pregunta a un creyente maduro a qué estudio bíblico de la iglesia puedes unirte. La fe es por el oír la Palabra (Romanos 10:17), no por angustiarte pensando que aún no sabes lo suficiente.`;
    paragraph(reading);
    paragraph(
      "Una prueba sencilla cuando las voces se contradicen: ¿qué dice el pasaje en su contexto? ¿Qué han escuchado en él las iglesias fieles a lo largo de los siglos? ¿Y la conclusión exalta a Cristo y concuerda con el resto de la Escritura? Las impresiones privadas nunca están por encima de la Palabra escrita."
    );
  };

  const paintSolas = () => {
    chapter("Las Cinco Solas", "Un credo breve que puedes llevar en el bolsillo");
    paragraph(
      "La Reforma puede resumirse en cinco frases. No son cinco reglas adicionales. Son cinco maneras de decir que Dios salva, habla y debe ser glorificado, y que nosotros no compartimos su gloria."
    );
    subhead("Solo la Escritura");
    paragraph(
      "La Biblia, no la tradición humana, es la regla suprema. La tradición puede ser un regalo cuando transmite el evangelio. Se convierte en rival cuando añade requisitos para la salvación o reescribe lo que Dios ha dicho."
    );
    subhead("Solo la gracia");
    paragraph(
      "La gracia es el favor inmerecido de Dios. No la despertamos con nuestra sinceridad. \"Mas Dios encarece su caridad para con nosotros, porque siendo aún pecadores, Cristo murió por nosotros\" (Romanos 5:8). La gracia también es poder: el Espíritu da un corazón nuevo. Pero la gracia que justifica es puro regalo, recibido, no logrado."
    );
    subhead("Solo la fe");
    paragraph(
      "Somos contados como justos por la fe en Cristo, no por la fe más ceremonias, pagos o una reserva de méritos personales. La fe aparta la mirada de sí misma y la pone en su objeto. Una fe débil que se aferra a un Cristo fuerte salva. Una confianza fuerte en nuestra propia devoción no salva."
    );
    subhead("Solo Cristo");
    paragraph(
      "Hay un solo mediador entre Dios y los hombres, Jesucristo hombre (1 Timoteo 2:5). Los santos en la gloria son ejemplos, no escaleras. María es una sierva bienaventurada del Señor, no una corredentora. Los pastores predican a Cristo; no lo reemplazan. Cada oración de esta guía se ofrece en su nombre."
    );
    subhead("Solo a Dios la gloria");
    paragraph(
      `El propósito de la salvación no es nuestra autoestima. Es la alabanza de la gloria de su gracia (Efesios 1:6). Cuando la adoración, el estudio, los hábitos o el testimonio se vuelven una forma de llamar la atención, soli Deo gloria nos hace volver. Tu pilar más fuerte, ${AREA_PHRASE[strongest.key]}, es para la fama de Él, no para la tuya.`
    );
  };

  const paintCreed = () => {
    chapter("El Credo de los Apóstoles", "La fe que la iglesia ha confesado unida");
    paragraph(
      `${firstName}, las Cinco Solas nos dicen cómo se salva un pecador. El Credo de los Apóstoles nos dice quién es el Dios que salva. Los protestantes no desecharon este credo. Tanto Lutero como Calvino lo enseñaron en los hogares. No es Escritura, así que no gobierna la Escritura. Es un resumen fiel que nos impide inventarnos un Cristo a nuestra medida.`
    );
    subhead("Creo en Dios Padre Todopoderoso");
    paragraph(
      `La vida cristiana comienza con un Padre, no con una fuerza lejana. Él es el creador del cielo y de la tierra. Tu semana, tu trabajo, tu cuerpo y tu iglesia están dentro de su cuidado. Todopoderoso no significa que Él sea el autor del mal. Significa que nada en tu pilar más bajo queda fuera de su gobierno. Puedes pedirle ayuda con ${AREA_PHRASE[weakest.key]} porque el mundo en el que intentas obedecerle es suyo.`
    );
    subhead("Y en Jesucristo, su único Hijo, nuestro Señor");
    paragraph(
      "El credo dedica la mayoría de sus palabras a Jesús, y nosotros deberíamos hacer lo mismo. Concebido por obra del Espíritu Santo, nacido de la virgen María: es verdaderamente hombre, y el Hijo es verdaderamente Dios. Padeció bajo Poncio Pilato, fue crucificado, muerto y sepultado. La cruz no es un símbolo de un amor vago. Es una muerte en la historia por los pecadores. Descendió a los muertos, resucitó al tercer día, subió al cielo y está sentado a la diestra del Padre. Vendrá a juzgar a los vivos y a los muertos. El consuelo y la advertencia viven en la misma frase. El Juez es el que fue juzgado en nuestro lugar."
    );
    subhead("Creo en el Espíritu Santo");
    paragraph(
      "El Espíritu es Señor y dador de vida, no un estado de ánimo que fabricamos. Luego el credo habla de la santa iglesia católica y de la comunión de los santos. Católica aquí significa universal: todo creyente, en toda tierra, que pertenece a Cristo. La comunión de los santos significa que no eres un huérfano espiritual. El perdón de los pecados se confiesa junto a la iglesia porque la iglesia es la comunidad que sigue anunciando ese perdón. La resurrección del cuerpo y la vida eterna rechazan toda esperanza que sea solo una mejora de tus hábitos. Dios te resucitará."
    );
    paragraph(
      "Lee el credo en voz alta una vez esta semana. Detente en la línea que sueles pasar de prisa. Si todavía no puedes decir \"creo\", no finjas. Pídele a Dios que te haga claro el evangelio y sigue leyendo el capítulo de esta guía que cuenta la noticia misma."
    );
  };

  const paintAssurance = () => {
    chapter("Seguridad de la salvación", "Cómo sabe un protestante, sin fingir");
    paragraph(
      `${firstName}, un puntaje de ${data.score}% no puede darte seguridad, y un puntaje bajo no puede quitarte la seguridad que Cristo da. Roma les decía a las conciencias angustiadas que miraran su cooperación con la gracia y que nunca estuvieran seguras. Los reformadores abrieron 1 Juan y Romanos y dijeron que Dios quiere que sus hijos sepan que tienen vida eterna (1 Juan 5:13). La seguridad no es arrogancia. Es tomarle la palabra a Dios en su promesa.`
    );
    subhead("Mira en este orden");
    bullets([
      "Mira primero a Cristo. La cruz está consumada. Tu aceptación descansa en Él, no en el fervor de la oración de ayer.",
      "Mira las promesas. \"Al que a mí viene, no le hecho fuera\" (Juan 6:37). La fe responde a esa frase.",
      "Mira el fruto del Espíritu en segundo lugar, nunca en primero. El amor, el arrepentimiento y un hambre creciente por la Palabra son evidencias, no el fundamento.",
      `Mira con sinceridad ${AREA_PHRASE[weakest.key]}. Un punto ciego es un lugar para el arrepentimiento. No es prueba de que nunca fuiste suyo.`,
    ]);
    paragraph(
      "Si no tienes ningún amor por Cristo, no te consueles con un recuerdo de la infancia ni con un test. Ven a Él ahora. Si confías en Él y aun así te sientes inseguro, estás en buena compañía. Lutero llamaba a la seguridad una batalla. Predícate el evangelio a ti mismo cuando tu corazón discuta: Cristo murió por los pecadores, yo soy pecador, por lo tanto esa muerte fue por mí."
    );
    paragraph(
      `Los medios ordinarios de gracia son la manera en que Dios afirma esa confianza: la Palabra leída y predicada, la oración, la Cena del Señor y la iglesia que te dice la verdad. ${data.levelTitle} es una descripción de los hábitos de hoy. Es un mal lugar para que descanse tu alma. Descánsala en el Hijo, y luego deja que estas páginas te ayuden a caminar.`
    );
    quoteBox(
      "\"Con Cristo estoy juntamente crucificado, y vivo, no ya yo, mas vive Cristo en mí: y lo que ahora vivo en la carne, lo vivo en la fe del Hijo de Dios, el cual me amó, y se entregó a sí mismo por mí.\"",
      "Gálatas 2:20 (RV1909)"
    );
  };

  const paintChurch = () => {
    chapter("La iglesia", "Cristo salva a un pueblo, no a una multitud de individuos");
    paragraph(
      `${data.diagnoses.worship} La iglesia no es un club para los que ya son fuertes. Es la familia de Dios, edificada sobre el fundamento de los apóstoles y profetas, siendo Jesucristo mismo la principal piedra del ángulo (Efesios 2:19-20). Los protestantes confiesan una santa iglesia católica: católica en el sentido de universal, no romana. Dondequiera que el evangelio se predica fielmente y las ordenanzas se administran como Cristo mandó, allí está la iglesia.`
    );
    subhead("Qué buscar el domingo");
    bullets([
      "La Biblia se lee en público y se predica como Palabra de Dios, con Cristo en el centro.",
      "La oración se ofrece en el nombre de Jesús, no como una actuación.",
      "El bautismo y la Cena del Señor se practican como Cristo mandó.",
      "Los líderes pueden ser examinados por la Escritura y rinden cuentas; no son intocables.",
      "La congregación canta, ofrenda, confiesa el pecado y se cuida mutuamente.",
    ]);
    paragraph(
      data.areaScores.worship < 60
        ? `${firstName}, un puntaje de adoración de ${data.areaScores.worship}% suele significar que la iglesia reunida se ha ido a los márgenes de tu semana. Elige una congregación y asiste los próximos cuatro días del Señor. Llega antes del primer canto. Quédate el tiempo suficiente para hablar con alguien. La iglesia no es un crédito extra sobre una fe privada.`
        : `${firstName}, un puntaje de adoración de ${data.areaScores.worship}% es una fortaleza. No te conformes con asistir. Pregúntale a tu pastor dónde necesita el cuerpo un siervo, y lleva a alguien que todavía no tenga una iglesia.`
    );
    subhead("El bautismo");
    paragraph(
      "Cristo mandó el bautismo. Es señal y sello de la unión con Él en su muerte y resurrección (Romanos 6; Mateo 28:19). No gana la justificación. Las iglesias protestantes difieren sobre quién debe ser bautizado. Las iglesias luteranas, anglicanas y muchas reformadas bautizan a los hijos de los creyentes y los llaman a la fe personal a medida que crecen. Las iglesias bautistas y muchas iglesias libres bautizan a quienes profesan la fe. Aprende lo que tu iglesia enseña a partir de la Escritura, y no trates a la otra familia de iglesias como enemiga. Si confías en Cristo y nunca has sido bautizado, habla con tu pastor este mes."
    );
    subhead("La Cena del Señor");
    paragraph(
      "En la Mesa recordamos que el cuerpo de Cristo fue dado y su sangre derramada por nosotros (1 Corintios 11). Anunciamos su muerte hasta que Él venga. Los protestantes coinciden en que esta comida no es un nuevo sacrificio por el pecado. Hebreos 10 dice que Cristo se ofreció a sí mismo una vez para siempre. Difieren en cuanto a la manera de su presencia: unos confiesan una presencia espiritual real recibida por la fe, otros confiesan que Él está presente en la acción de la comida, otros destacan el memorial. Ven examinado, ven con hambre y ven a recibir gracia, no a ofrecerle a Dios tu dignidad."
    );
  };

  const paintPrayer = () => {
    chapter("La oración", "Hijos e hijas que hablan con su Padre");
    paragraph(
      `${data.diagnoses.prayer} La oración no es una técnica para mover a un Dios reacio. Es el lenguaje de hijos que ya tienen un Padre, por medio del Hijo, en el Espíritu (Romanos 8:15; Hebreos 4:16). Como Cristo es el único mediador, no necesitas un estado de ánimo especial, un lugar sagrado ni un sacerdote humano para poder pedir ayuda.`
    );
    subhead("El Padre Nuestro, despacio");
    paragraph(
      "Padre nuestro que estás en los cielos. Oras como alguien adoptado, no como un extraño que negocia. Santificado sea tu nombre. La primera petición es que Dios sea honrado. Venga tu reino, hágase tu voluntad. Entregas tu agenda antes de enumerar tus necesidades. El pan nuestro de cada día dánoslo hoy. Reconoces tu dependencia, también en el dinero, el trabajo y la comida. Perdónanos nuestras deudas, como también nosotros perdonamos a nuestros deudores. No puedes aferrarte al evangelio y a un rencor a la vez. No nos metas en tentación, mas líbranos del mal. Confiesas que eres débil y que el mal es real. Porque tuyo es el reino, y el poder, y la gloria. Terminas donde empezaste: con Dios, no contigo."
    );
    subhead("Un patrón que puedes mantener");
    bullets([
      "Adoración: nombra quién es Dios, usando un versículo de tu lectura de hoy.",
      "Confesión: reconoce delante de Él un pecado específico y luego recibe 1 Juan 1:9.",
      "Acción de gracias: enumera tres regalos que no ganaste.",
      "Súplica: ora por tu hogar, tu iglesia y una persona que no conoce a Cristo.",
    ]);
    const prayerPlan =
      data.areaScores.prayer < 50
        ? `${firstName}, no empieces con una hora. Empieza mañana por la mañana con diez minutos: un salmo, el Padre Nuestro dicho despacio y el nombre de una persona. Deja el teléfono en otra habitación. Saltarte un día no es caer de la gracia. Vuelve a la mañana siguiente.`
        : `${firstName}, protege el tiempo devocional que ya tienes. Añade la intercesión. Escribe cinco nombres en una tarjeta y llévala contigo durante treinta días. Enseña el mismo patrón a un creyente más joven.`;
    paragraph(prayerPlan);
    quoteBox(
      "Señor, no vengo porque sea digno. Vengo porque Jesús es digno, y tú me has invitado en su nombre. Enséñame a querer lo que tú quieres, y mantenme cerca de tu Palabra. Amén.",
      `Una oración para ${firstName}`
    );
  };

  const paintHoliness = () => {
    chapter("La santidad", "Ley y evangelio en los días comunes");
    paragraph(
      `${data.diagnoses.habits} La santidad no es un disfraz. Es una vida que va siendo conformada a Cristo. La ley de Dios es santa y buena. Nos muestra su carácter y, como somos pecadores, nos muestra nuestra necesidad. El evangelio no anula la ley como guía para los redimidos. La anula como escalera para alcanzar el favor de Dios. Obedecemos porque somos hijos, no para llegar a serlo.`
    );
    subhead("Los Diez Mandamientos como mapa del amor");
    bullets([
      "No tengas otros dioses. ¿En qué confías cuando Cristo parece tardar?",
      "No te hagas ídolos. ¿Qué cosa creada estás dispuesto a pecar por conservar?",
      "Honra su nombre. ¿Tu manera de hablar muestra que Dios es veraz?",
      "Guarda el día del Señor. El descanso es un acto de fe, no pereza.",
      "Honra a tu padre y a tu madre. La autoridad comienza en casa.",
      "No mates. La ira y el desprecio ya son la semilla (Mateo 5).",
      "No cometas adulterio. La fidelidad incluye los ojos y la imaginación.",
      "No robes. Esto incluye el salario, el tiempo y la verdad en los negocios.",
      "No des falso testimonio. El chisme es una forma de usar a las personas.",
      "No codicies. La gratitud es lo opuesto a la comparación hambrienta.",
    ]);
    paragraph(
      "El arrepentimiento tiene una forma. Nombra el pecado sin excusas. Apártate de él, lo que puede incluir borrar, devolver, pedir perdón o salir de una situación. Recibe el perdón como una promesa, no como un sentimiento. Luego adopta una práctica nueva en el mismo lugar donde vivía la antigua. \"Y vestir el nuevo hombre que es criado conforme a Dios en justicia y en santidad de verdad\" (Efesios 4:24)."
    );
    paragraph(
      data.areaScores.habits < 60
        ? `${firstName}, elige un mandamiento, no diez. Durante los próximos treinta días, que ${AREA_PHRASE.habits} signifiquen una sola obediencia repetida: hablar con verdad, ofrendar antes de sentirte generoso o apagar la pantalla a una hora fija. Cuéntale a un amigo cuál elegiste.`
        : `${firstName}, tus hábitos ya están dando fruto. Cuídalos. Edwards escribía resoluciones breves y las revisaba. Elige una práctica oculta que nadie aplauda y ofrécesela a Dios durante un mes.`
    );
  };

  const paintSpirit = () => {
    chapter("El Espíritu Santo", "Poder para una vida que no puedes producir");
    paragraph(
      "Toda persona que pertenece a Cristo tiene el Espíritu (Romanos 8:9). El Espíritu no es un premio para los avanzados. Convence de pecado, abre la Biblia, nos asegura que somos hijos y hace crecer poco a poco un fruto que no podríamos fingir por mucho tiempo: caridad, gozo, paz, tolerancia, benignidad, bondad, fe, mansedumbre, templanza (Gálatas 5:22-23)."
    );
    paragraph(
      "Los protestantes a veces se han dividido en bandos en este punto. Algunos temen hablar del Espíritu y viven como si la doctrina por sí sola pudiera cambiar un corazón. Otros persiguen experiencias y descuidan la Palabra que el Espíritu inspiró. El camino más seguro es el bíblico. Desea ser lleno del Espíritu (Efesios 5:18), algo que Pablo conecta de inmediato con la Palabra, el canto, la acción de gracias y la sumisión. Examina toda impresión a la luz de la Escritura. El Espíritu no contradice lo que Él mismo escribió."
    );
    subhead("Fruto que pedir, según tus pilares");
    bullets([
      `Adoración (${data.areaScores.worship}%): gozo que canta aun cuando la semana fue pesada.`,
      `Oración (${data.areaScores.prayer}%): fidelidad que vuelve mañana sin dramatismo.`,
      `Doctrina (${data.areaScores.doctrine}%): una mente que ama la verdad más que ganar discusiones.`,
      `Hábitos (${data.areaScores.habits}%): dominio propio en la hora que sueles desperdiciar.`,
      `Testimonio (${data.areaScores.witness}%): mansedumbre y valor en la misma conversación.`,
    ]);
    paragraph(
      "El Espíritu también da dones para edificar la iglesia, no para adornar el ego (1 Corintios 12). Un don que no usarás para servir a otros se está desperdiciando. Pregúntale a tu iglesia dónde te necesitan antes de pedir una tarea más vistosa."
    );
  };

  const paintWitness = () => {
    chapter("El testimonio", "El sacerdocio de todos los creyentes");
    paragraph(
      `${data.diagnoses.witness} El sacerdocio de todos los creyentes significa que todo cristiano tiene acceso a Dios por medio de Cristo y participa en la misión de la iglesia. No significa que no necesitemos pastores. Significa que tu vecino no tiene que esperar a un profesional para que alguien le cuente el evangelio. Pedro dice que somos real sacerdocio para que anunciemos las virtudes de aquel que nos llamó de las tinieblas a su luz admirable (1 Pedro 2:9).`
    );
    subhead("El evangelio en unas pocas frases sinceras");
    bullets([
      "Dios es santo y nos creó para conocerle.",
      "Todos hemos pecado y no podemos reparar la relación.",
      "Jesucristo, plenamente Dios y plenamente hombre, murió por los pecadores y resucitó.",
      "Dios ofrece perdón y vida nueva a todo el que se vuelve a Él y confía en Él.",
      "Puedes hablar con Él hoy. Con gusto abriría la Biblia contigo.",
    ]);
    paragraph(
      data.areaScores.witness < 60
        ? `${firstName}, un puntaje de testimonio de ${data.areaScores.witness}% suele indicar miedo o confusión, no desprecio por los perdidos. Escribe tu historia en cuatro líneas: tu vida antes de Cristo, cómo escuchaste el evangelio, qué creíste y qué es diferente ahora. Practícala una vez en voz alta. Ora por tres personas por su nombre. Invita a una de ellas a comer o a la iglesia antes de que termine este mes.`
        : `${firstName}, ya hablas de Cristo. Asegúrate de que el mensaje siga siendo el mensaje. Las historias sobre la vida de iglesia todavía no son el evangelio. Haz más preguntas de las que respondes, y lleva a las personas a un pasaje, no solo a tu experiencia.`
    );
    paragraph(
      "La misericordia va de la mano con el mensaje. Una fe protestante que sabe explicar la justificación pero no cruza la calle no ha entendido al Salvador. Visita a los enfermos, da en secreto, perdona en público y niégate a tratar a las personas como proyectos. Las buenas obras adornan el evangelio. No lo reemplazan."
    );
  };

  const paintMentor = () => {
    const essays: Record<string, string[]> = {
      "Charles Spurgeon": [
        "Charles Haddon Spurgeon (1834-1892) predicaba a miles en el Tabernáculo Metropolitano de Londres y aun así se consideraba un estudiante de la Biblia. Se convirtió siendo adolescente en una capilla metodista primitiva, cuando un predicador suplente le dijo que mirara a Cristo y viviera. Esa frase nunca abandonó su ministerio. Quería que la gente común escuchara a un Cristo claro desde una Biblia abierta.",
        "Spurgeon se preparaba. Leía, oraba y sufría, incluso largas temporadas de depresión. Fundó orfanatos y un colegio para pastores porque creía que la Palabra debía producir obras de misericordia. También combatió la deriva de su siglo, cuando algunos pastores empezaron a tratar la Escritura como un libro meramente humano. Su advertencia sigue vigente: una iglesia que pierde la confianza en la Biblia pronto no tendrá nada por lo cual valga la pena reunirse.",
        `${firstName}, él es tu mentor porque la adoración y la iglesia reunida son el pilar que debes cuidar. Aprende de su hambre por la Palabra predicada, no del tamaño de su congregación. Llega el domingo esperando que Dios hable. Anima a tu pastor. Si predicas, enseñas o diriges la música, escóndete detrás del texto.`,
      ],
      "Martín Lutero": [
        "Martín Lutero (1483-1546) fue un monje agustino y profesor en Wittenberg que no lograba calmar su conciencia con la confesión, el ayuno ni las peregrinaciones. Al leer Romanos llegó a ver que la justicia de Dios es un regalo dado a la fe, no una norma que debemos alcanzar antes de que Dios nos ame. En 1517 publicó noventa y cinco tesis contra la venta de indulgencias. Quería un debate. Dios lo usó para volver a abrir el evangelio en público.",
        "Lutero tradujo la Biblia a la lengua de su pueblo, escribió catecismos para que los padres enseñaran en la mesa, se casó, cantó y no dejó de señalar a Cristo a las conciencias aterradas. En 1535 escribió Una manera sencilla de orar, donde animaba a los creyentes a usar el Padre Nuestro, el Credo y los Diez Mandamientos como escuela de oración. También fue un pecador de palabras duras y serios puntos ciegos. Imita su apego a la Escritura, no cada arrebato de su carácter.",
        `${firstName}, él es tu mentor porque la oración es el pilar que debes reconstruir. No esperes a sentirte santo. Ora como un mendigo que ha sido invitado. Abre la explicación del Padre Nuestro en el catecismo y detente en una petición cada día.`,
      ],
      "Juan Calvino": [
        "Juan Calvino (1509-1564) fue un erudito francés que deseaba una vida tranquila de estudio y terminó involucrado en la reforma de Ginebra. Su Institución de la religión cristiana, comenzada cuando era joven y revisada hasta su muerte, recorre el Credo de los Apóstoles con mirada de pastor. Enseñó la majestad de Dios, la profundidad del pecado, la suficiencia de la Escritura y el consuelo de la elección: la elección del Padre es motivo de humildad, no de orgullo.",
        "Calvino predicaba con constancia libro por libro de la Biblia. Quería una iglesia ordenada por la Palabra: pastores, ancianos, diáconos, una disciplina que restaura y una adoración en la lengua del pueblo. No era un sistema frío. Su emblema era un corazón ofrecido a Dios, con prontitud y sinceridad. También vivió en un siglo duro de conflictos. Recibe su amor por la Escritura; examina cada aplicación, incluidas las suyas, con esa misma Escritura.",
        `${firstName}, él es tu mentor porque la doctrina es tu área de crecimiento. Al principio, lee algo más breve que la Institución. Lee un Evangelio con un cuaderno. Pregúntale a cada párrafo: ¿qué dice esto acerca de Dios, y qué debo dejar de creer que lo contradice?`,
      ],
      "Jonathan Edwards": [
        "Jonathan Edwards (1703-1758) fue pastor en Northampton, Massachusetts, predicó \"Pecadores en las manos de un Dios airado\" y pasó su vida preguntándose cómo es el cristianismo verdadero cuando las emociones se desbordan. En Los afectos religiosos sostuvo que la gracia verdadera alcanza el corazón, pero que no toda lágrima o emoción es gracia. La prueba es un fruto duradero: humildad, amor a Dios por su propia belleza y obediencia cuando nadie está mirando.",
        "Siendo joven, Edwards escribió setenta resoluciones. No eran una manera de ganarse el cielo. Eran una forma de vigilar un corazón en el que no confiaba. Más tarde sirvió como misionero entre los housatonic y murió tras vacunarse contra la viruela. Su mente era inmensa. Su pregunta era sencilla: ¿este afecto viene del Espíritu o de mí mismo?",
        `${firstName}, él es tu mentor porque los hábitos y la santidad necesitan atención. Haz pocas resoluciones, revísalas y no confundas una agenda religiosa llena con un corazón convertido. Pregúntate qué haces con el tiempo que nadie ve.`,
      ],
      "Billy Graham": [
        "Billy Graham (1918-2018) predicó a más personas que cualquier otro evangelista de su siglo y volvía una y otra vez a una frase sencilla: la Biblia dice. En la década de 1940 resolvió una crisis personal al decidir confiar en la Escritura como Palabra de Dios aun donde todavía tenía preguntas. Las campañas que siguieron siempre procuraron entregar a los nuevos creyentes a una iglesia local, no a una personalidad.",
        "El equipo de Graham redactó una norma pública sobre el dinero, la honestidad y la fidelidad sexual porque había visto caer a otros evangelistas. No fue un hombre sin pecado, y los grandes eventos no son la única manera en que se extiende el evangelio. Pero mostró a una generación que el mensaje puede decirse con claridad: el pecado, la cruz, la resurrección y la invitación a venir.",
        `${firstName}, él es tu mentor porque el testimonio es el pilar que debes practicar. No necesitas un estadio. Necesitas un evangelio claro, una vida limpia y el amor suficiente para preguntarle a una persona si puedes contarle lo que Cristo ha hecho.`,
      ],
    };

    const body = essays[data.mentor.nome] ?? essays["Martín Lutero"];
    chapter("Un reformador para ti", `${data.mentor.nome}, ${data.mentor.titulo}`);
    for (const block of body) paragraph(block);
    subhead("Una oración en esta dirección");
    quoteBox(data.mentor.oracao, `Ora esto esta semana, ${firstName}`);
    paragraph(
      "No le construyas un pequeño santuario a un maestro que ya murió. Da gracias a Dios por él, toma prestado su mejor amor por Cristo y deja sus errores en la tumba. El propósito de toda biografía cristiana es que el Salvador sea más digno de confianza a tus ojos, no que el héroe sea más impresionante."
    );
  };

  const paintScriptureWeek = () => {
    const meditations: Record<AreaKey, string[]> = {
      worship: [
        "Hebreos 10:19-25 fue escrito a creyentes tentados a alejarse de la congregación. El autor no comienza con culpa. Comienza con acceso: tenemos libertad para entrar en el santuario por la sangre de Jesucristo. Congregarse es lo que hacen quienes saben que el velo ha sido rasgado.",
        "Día 1, lee Hebreos 10:19-22 y da gracias a Cristo por el acceso. Día 2, lee el versículo 23 y nombra una promesa de la que dudas. Día 3, lee los versículos 24-25 y envía una frase de ánimo a un creyente. Día 4, llega temprano a la iglesia y ora por la persona que está a tu lado. Día 5, relee el pasaje y escribe qué cambiarás de tu domingo.",
      ],
      prayer: [
        "Mateo 7:7-11 está dentro del Sermón del Monte. Pedir, buscar y llamar no son palabras mágicas. Describen a un hijo persistente con un Padre que da buenas cosas, no una máquina que paga si haces tu parte. La comparación es con padres que saben dar pan y no una piedra.",
        "Día 1, ora Mateo 7:7 con tus propias palabras. Día 2, haz una lista de lo que te da miedo pedir. Día 3, ora por la necesidad de otra persona antes que por la tuya. Día 4, lee los versículos 9-11 y confiesa en qué has sospechado que Dios es cruel. Día 5, cumple una cita de diez minutos que anotes hoy en tu calendario.",
      ],
      doctrine: [
        "2 Timoteo 3:14-17 fue el encargo de Pablo a un pastor joven en una época confusa. Persiste en lo que has aprendido. La Escritura es inspirada por Dios, no simplemente inspiradora. Es útil para enseñar, redargüir, corregir e instruir en justicia. El propósito es una persona preparada para toda buena obra, no alguien que solo colecciona opiniones.",
        "Día 1, lee 2 Timoteo 3:14-17 en voz alta. Día 2, copia el versículo 16 a mano. Día 3, lee el párrafo anterior y observa el contraste con los falsos maestros. Día 4, elige un versículo que vas a obedecer. Día 5, explica este pasaje a otro cristiano en tres oraciones.",
      ],
      habits: [
        "Efesios 4:20-24 les dice a los cristianos que no aprendieron a Cristo para seguir vestidos con la vida antigua. Deja el viejo hombre. Renuévate en el espíritu de tu mente. Vístete del nuevo hombre, creado conforme a Dios. Luego Pablo se vuelve concreto: las palabras, el enojo, el trabajo y la bondad. La santidad es concreta.",
        "Día 1, lee Efesios 4:20-24. Día 2, nombra una práctica del viejo hombre. Día 3, elige la práctica opuesta y ponla en práctica una vez. Día 4, lee los versículos 25-32 y encierra en un círculo el mandato que más te duele. Día 5, cuéntale la práctica a un amigo y pídele que te pregunte por ella la próxima semana.",
      ],
      witness: [
        "Mateo 5:14-16 viene después de las Bienaventuranzas. A los pobres en espíritu, a los misericordiosos y a los perseguidos se les dice que ya son la luz del mundo. Una lámpara no se enciende para esconderla debajo de un almud. Las buenas obras están hechas para ser vistas con un propósito concreto: que otros glorifiquen al Padre, no a la lámpara.",
        "Día 1, lee Mateo 5:14-16. Día 2, pregúntate dónde está tu luz escondida debajo del almud. Día 3, haz un acto de bondad visible sin anunciarlo en redes. Día 4, ora por una persona por su nombre y busca una conversación. Día 5, comparte una frase sobre lo que Cristo ha hecho por ti.",
      ],
    };

    chapter("Escritura para tu pilar más débil", AREA_LABEL[weakest.key]);
    quoteBox(`"${data.verse.texto}"`, data.verse.referencia);
    for (const block of meditations[weakest.key]) paragraph(block);
    paragraph(
      "Quédate en este único pasaje hasta que empiece a confrontar tu semana. Un montón de planes sin leer no te cambiará. Un texto obedecido, sí."
    );
    subhead("Preguntas para hacerte antes de cerrar la Biblia");
    bullets([
      "¿Qué dice este pasaje acerca de Dios Padre, del Hijo o del Espíritu?",
      "¿Dónde deja al descubierto una creencia o un hábito que he estado protegiendo?",
      "¿Qué cambiaría mañana si creyera este versículo en el lugar donde realmente vivo?",
      `¿A quién podría contárselo, para que ${AREA_PHRASE[weakest.key]} no se quede en una intención privada?`,
    ]);
    quoteBox(
      `Padre, abre esta Escritura a ${firstName}. No permitas que la admire y me aleje. Dame arrepentimiento donde me resisto a ti, y valor para obedecer el paso que ya está claro. Por Jesucristo. Amén.`,
      "Una oración antes de estudiar"
    );
  };

  const paintPlan = () => {
    chapter("Tu plan", `Siete días para ${firstName}, y luego treinta`);
    paragraph(
      `Esta semana apunta a ${AREA_PHRASE[weakest.key]}, tu pilar más bajo con ${weakest.score}%. Las acciones son pequeñas a propósito. Un plan que terminas enseña esperanza. Un plan heroico que abandonas enseña vergüenza, y la vergüenza es una mala maestra.`
    );
    data.sevenDayPlan.forEach((day, index) => {
      ensure(16);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      setInk(NAVY);
      doc.text(`Día ${index + 1}  -  ${day.dia}`, margin, y);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      setInk(GOLD);
      doc.text(day.tempo, pageWidth - margin, y, { align: "right" });
      y += 6;
      paragraph(day.acao);
    });

    subhead("Los treinta días siguientes");
    const month: Record<AreaKey, string[]> = {
      worship: [
        "Semana 1: Está presente durante todo el culto. Semana 2: Únete a un grupo pequeño o visita uno. Semana 3: Sirve una vez en una tarea que la iglesia realmente necesite. Semana 4: Invita a una persona a sentarse contigo.",
      ],
      prayer: [
        "Semana 1: Diez minutos cada mañana. Semana 2: Añade una lista escrita de cinco nombres. Semana 3: Ora una vez con otro cristiano. Semana 4: Ayuna una comida y dedica ese tiempo a la oración.",
      ],
      doctrine: [
        "Semana 1: Juan 1-7. Semana 2: Juan 8-14. Semana 3: Juan 15-21. Semana 4: Romanos 1-8, un capítulo al día, y vuelve a escribir tu resumen del evangelio.",
      ],
      habits: [
        "Semana 1: Un mandamiento, revisado cada noche. Semana 2: Una hora fija en la que se apaga la pantalla. Semana 3: Una ofrenda cada semana. Semana 4: Una conversación de confesión con un creyente de confianza.",
      ],
      witness: [
        "Semana 1: Escribe tu testimonio. Semana 2: Ora cada día por tres personas. Semana 3: Comparte un versículo bíblico en una conversación real. Semana 4: Invita a alguien a la iglesia o a leer contigo un Evangelio.",
      ],
    };
    paragraph(month[weakest.key][0]);
    paragraph(
      "Al final del mes, no vuelvas a hacer el test primero. Hazte mejores preguntas. ¿Abrí la Biblia? ¿Oré? ¿Me reuní con la iglesia? ¿Me arrepentí pronto? ¿Hablé de Cristo? Después, si quieres, vuelve a hacer el test y compara el patrón, no tu orgullo."
    );
  };

  const paintClosing = () => {
    chapter("Llévate esto contigo", `Una regla de vida para ${firstName}`);
    subhead("Virtudes que pedir");
    for (const virtue of data.virtues) {
      paragraph(`${virtue.nome}. ${virtue.descricao}`);
    }
    subhead("Prácticas acordes a tu nivel");
    bullets(data.practices);
    subhead("Próximos pasos según tus respuestas");
    bullets(
      data.recommendations.map((item) => item.replace(/:?\s*https?:\/\/\S+/g, " en feybiblia.com."))
    );
    subhead("Un compromiso que puedes firmar");
    paragraph(
      `Yo, ${data.userName}, creo que soy salvo solo por gracia, solo mediante la fe, solo en Cristo, como enseña solo la Escritura, y solo para la gloria de Dios. Este mes abriré la Biblia, oraré, me reuniré con una iglesia, me arrepentiré pronto y daré un paso de testimonio. Cuando falle, correré a Cristo en lugar de refugiarme en excusas o en la desesperación.`
    );
    paragraph("Firmado en la quietud de este día, confiando en que el Espíritu me guardará.");
    quoteBox(
      "\"La gracia del Señor Jesucristo, y el amor de Dios, y la participación del Espíritu Santo sea con vosotros todos. Amén.\"",
      "2 Corintios 13:13 (RV1909)"
    );
    paragraph(
      `${firstName}, guarda esta guía donde oras. Cuando una página se te haga familiar, estarás listo para vivirla, no para coleccionar otra descarga. La iglesia todavía necesita cristianos comunes que conozcan el evangelio, abran la Biblia y amen a personas reales.`
    );
    // Keep the closing paragraph and the site link on the same page (no orphan link page).
    const closing =
      "Continúa en Fe y Biblia. Lee un capítulo de la Escritura, sigue el versículo del día y vuelve a los artículos sobre las solas, la oración y la iglesia.";
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    ensure((doc.splitTextToSize(closing, contentWidth) as string[]).length * 5.15 + 3.2 + 6);
    paragraph(closing);
    ensure(6);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    setInk(NAVY);
    doc.textWithLink(SITE_URL, margin, y, { url: SITE_URL });
    y += 8;
  };

  paintCover();
  paintLetter();
  paintProfile();
  paintGospel();
  paintJustification();
  paintScripture();
  paintSolas();
  paintCreed();
  paintChurch();
  paintPrayer();
  paintHoliness();
  paintSpirit();
  paintWitness();
  paintMentor();
  paintAssurance();
  paintScriptureWeek();
  paintPlan();
  paintClosing();

  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page += 1) {
    doc.setPage(page);
    if (page === 1) continue;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    setInk(MUTED);
    doc.text("Fe y Biblia", margin, pageHeight - 10);
    const brandWidth = doc.getTextWidth("Fe y Biblia");
    doc.setFont("helvetica", "bold");
    setInk(NAVY);
    doc.textWithLink(SITE_URL, margin + brandWidth + 4, pageHeight - 10, { url: SITE_URL });
    doc.setFont("helvetica", "normal");
    setInk(MUTED);
    doc.text(`${page}`, pageWidth - margin, pageHeight - 10, { align: "right" });
    setDraw([220, 214, 200]);
    doc.setLineWidth(0.2);
    doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);
  }

  return doc;
}

export const generateProtestantGuidePDF = (data: GuideData) => {
  const doc = buildProtestantGuideDoc(data);
  const firstName = (data.userName.split(" ")[0] || "Amigo").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w-]+/g, "");
  doc.save(`Guia-Fe-y-Biblia-${firstName}.pdf`);
};

/** @deprecated Use generateProtestantGuidePDF */
export const generateCatholicGuidePDF = generateProtestantGuidePDF;
