import { Link } from "react-router-dom";
import { linkTo } from "@/lib/site";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO } from "@/components/seo/PageSEO";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { PILLARS } from "@/lib/pillars";

export default function AboutPage() {
  return (
    <>
      <PageSEO
        title="Acerca de Fe y Biblia | Recursos bíblicos protestantes"
        description="Fe y Biblia ayuda a los protestantes de habla hispana a leer las Escrituras, orar, estudiar y vivir como discípulos, con guías y herramientas gratuitas."
        path="/acerca-de"
        keywords={getStaticPageKeywords("/acerca-de")}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="contenido" className="mx-auto max-w-3xl px-4 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Quiénes somos</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text md:text-4xl">Acerca de Fe y Biblia</h1>
          <p className="mt-6 text-lg leading-relaxed text-text-muted">
            Fe y Biblia existe para ayudar a los creyentes protestantes a vivir su fe con más profundidad y
            convicción. Publicamos guías centradas en las Escrituras —panoramas de la Biblia, oración, devocionales,
            herramientas de estudio, enseñanza de la Reforma y discipulado diario— en un español claro, para quien
            busca respuestas y para la iglesia.
          </p>
          <p className="mt-4 leading-relaxed text-text-muted">
            Sostenemos la autoridad de los 66 libros del canon protestante, la salvación solo por gracia, solo
            por medio de la fe, solo en Cristo, y la importancia de la comunión en la iglesia local. Nuestros
            editores revisan cada contenido para asegurar su fidelidad bíblica antes de publicarlo. Conoce cómo
            trabajamos en la página del{" "}
            <Link to={linkTo("/equipo-editorial")} className="text-accent hover:underline">
              equipo editorial
            </Link>
            .
          </p>
          <h2 className="font-display mt-10 text-2xl font-bold text-primary">Lo que encontrarás</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-text-muted">
            {PILLARS.map((p) => (
              <li key={p.id}>
                <Link to={linkTo(p.path)} className="text-accent hover:underline">
                  {p.navLabel}
                </Link>
                — {p.intro.slice(0, 120)}…
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-text-muted">
            ¿Tienes preguntas?{" "}
            <Link to="/contacto/" className="text-accent hover:underline">
              Contáctanos
            </Link>
            . ¿Quieres apoyar el sitio?{" "}
            <Link to="/donar/" className="text-accent hover:underline">
              Dona
            </Link>
            .
          </p>
        </main>
        <Footer />
      </div>
    </>
  );
}
