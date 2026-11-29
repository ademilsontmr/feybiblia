import { Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO } from "@/components/seo/PageSEO";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { EDITORIAL_TEAM_NAME } from "@/lib/articleEeat";
import { SITE_EMAIL, linkTo } from "@/lib/site";
import { breadcrumbJsonLd, editorialTeamJsonLd } from "@/lib/structuredData";

const EDITORIAL_PAGE_PATH = "/equipo-editorial";

const TITLE = "Equipo editorial de Fe y Biblia: cómo escribimos y revisamos";
const DESCRIPTION =
  "Quiénes escriben en Fe y Biblia, qué creemos, cómo revisamos cada guía con la Escritura, qué fuentes usamos y cómo corregimos errores.";

const PROCESS = [
  {
    title: "Investigación",
    text: "Cada guía parte de una pregunta real de nuestros lectores. Leemos los pasajes bíblicos implicados en su contexto y consultamos confesiones de fe, comentarios clásicos y, cuando hay datos, fuentes estadísticas o académicas reconocidas.",
  },
  {
    title: "Redacción",
    text: "Escribimos en un español claro, pensado para lectores de Latinoamérica, Estados Unidos y España. Citamos la Escritura en la Reina-Valera 1909 y enlazamos los pasajes para que puedas leerlos completos.",
  },
  {
    title: "Revisión bíblica y doctrinal",
    text: "Antes de publicar comprobamos cada cita y referencia bíblica, y revisamos que la enseñanza sea fiel a la doctrina protestante histórica. Cuando las tradiciones protestantes difieren, lo explicamos con respeto en lugar de presentar una sola postura como la única.",
  },
  {
    title: "Actualización",
    text: "Las guías se revisan periódicamente. Cuando cambiamos algo importante, lo indicamos con la fecha de actualización y una nota al comienzo del artículo.",
  },
];

const PRINCIPLES = [
  "La Biblia es nuestra autoridad final (Sola Scriptura). Los 66 libros del canon protestante son la regla de fe y conducta.",
  "Confesamos la salvación solo por gracia, solo por medio de la fe, solo en Cristo, para la gloria de Dios.",
  "Afirmamos los credos ecuménicos (Apostólico y Niceno) y la fe trinitaria que comparten las iglesias protestantes.",
  "No pertenecemos a ninguna denominación: servimos a bautistas, pentecostales, presbiterianos, metodistas, luteranos, anglicanos e iglesias independientes.",
  "Nuestros contenidos no sustituyen el cuidado pastoral, el consejo médico, psicológico o legal, ni la vida en una iglesia local.",
];

export default function EditorialTeamPage() {
  const crumbs = [
    { name: "Inicio", path: "/" },
    { name: "Acerca de", path: "/acerca-de" },
    { name: "Equipo editorial", path: EDITORIAL_PAGE_PATH },
  ];
  return (
    <>
      <PageSEO
        title={TITLE}
        description={DESCRIPTION}
        path={EDITORIAL_PAGE_PATH}
        keywords={getStaticPageKeywords(EDITORIAL_PAGE_PATH)}
        jsonLd={[editorialTeamJsonLd({ title: TITLE, description: DESCRIPTION, path: EDITORIAL_PAGE_PATH }), breadcrumbJsonLd(crumbs)]}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="contenido" className="mx-auto max-w-3xl px-4 py-12 md:py-16">
          <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="hover:text-primary">Inicio</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link to={linkTo("/acerca-de")} className="hover:text-primary">Acerca de</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-text">Equipo editorial</li>
            </ol>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Quiénes escriben</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text md:text-4xl">{EDITORIAL_TEAM_NAME}</h1>
          <p className="mt-6 text-lg leading-relaxed text-text-muted">
            Las guías, oraciones, devocionales y estudios de Fe y Biblia los firma el equipo editorial del sitio. Somos
            un equipo de creyentes protestantes dedicado a explicar la Biblia y la fe cristiana en español, con fidelidad
            a las Escrituras y pensando en el lector común: el que acaba de abrir la Biblia, el que dirige un grupo de
            estudio o la familia que busca orar unida.
          </p>
          <p className="mt-4 leading-relaxed text-text-muted">
            Firmamos como equipo porque cada contenido pasa por varias manos antes de publicarse. Esta página explica qué
            creemos, cómo trabajamos y qué puedes esperar de nosotros.
          </p>

          <h2 className="font-display mt-10 text-2xl font-bold text-primary">Lo que creemos</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-text-muted">
            {PRINCIPLES.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="mt-4 leading-relaxed text-text-muted">
            Si quieres conocer estas convicciones con más detalle, lee{" "}
            <Link to={linkTo("/protestantismo/las-cinco-solas")} className="text-accent hover:underline">
              las cinco solas
            </Link>{" "}
            y{" "}
            <Link to={linkTo("/protestantismo/doctrinas-protestantes-fundamentales")} className="text-accent hover:underline">
              las doctrinas protestantes fundamentales
            </Link>
            .
          </p>

          <h2 className="font-display mt-10 text-2xl font-bold text-primary">Cómo trabajamos</h2>
          <ol className="mt-4 space-y-4">
            {PROCESS.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-border/70 bg-surface/80 p-5">
                <h3 className="font-display text-lg font-semibold text-text">
                  <span className="mr-2 text-accent">{i + 1}.</span>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.text}</p>
              </li>
            ))}
          </ol>

          <h2 className="font-display mt-10 text-2xl font-bold text-primary">Fuentes que usamos</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-text-muted">
            <li>
              La{" "}
              <Link to={linkTo("/biblia")} className="text-accent hover:underline">
                Santa Biblia Reina-Valera 1909
              </Link>
              , traducción protestante clásica de dominio público.
            </li>
            <li>Confesiones y catecismos históricos de la Reforma y escritos de los reformadores.</li>
            <li>Comentarios bíblicos y obras de teología e historia de la iglesia de reconocido prestigio.</li>
            <li>
              Para datos sobre religión y sociedad, centros de investigación como Pew Research Center y fuentes oficiales
              de cada país.
            </li>
          </ul>
          <p className="mt-4 leading-relaxed text-text-muted">
            Al final de cada artículo encontrarás las fuentes principales que consultamos.
          </p>

          <h2 className="font-display mt-10 text-2xl font-bold text-primary">Independencia</h2>
          <p className="mt-4 leading-relaxed text-text-muted">
            Fe y Biblia se sostiene con{" "}
            <Link to={linkTo("/donar")} className="text-accent hover:underline">
              donaciones
            </Link>{" "}
            de los lectores y con la guía personalizada del{" "}
            <Link to={linkTo("/test")} className="text-accent hover:underline">
              test de fe
            </Link>
            . No publicamos contenido patrocinado ni aceptamos pagos para recomendar iglesias, ministerios o productos.
          </p>

          <h2 className="font-display mt-10 text-2xl font-bold text-primary">Correcciones</h2>
          <p className="mt-4 leading-relaxed text-text-muted">
            Si encuentras un error en una cita bíblica, un dato o una explicación, escríbenos a{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="text-accent hover:underline">
              {SITE_EMAIL}
            </a>{" "}
            o usa la{" "}
            <Link to={linkTo("/contacto")} className="text-accent hover:underline">
              página de contacto
            </Link>
            . Revisamos cada aviso y, cuando corregimos algo relevante, actualizamos la fecha y la nota del artículo.
          </p>

          <p className="mt-10 text-sm text-text-muted">
            Conoce más sobre el proyecto en{" "}
            <Link to={linkTo("/acerca-de")} className="text-accent hover:underline">
              Acerca de Fe y Biblia
            </Link>{" "}
            o explora el{" "}
            <Link to={linkTo("/blog")} className="text-accent hover:underline">
              blog
            </Link>
            .
          </p>
        </main>
        <Footer />
      </div>
    </>
  );
}
