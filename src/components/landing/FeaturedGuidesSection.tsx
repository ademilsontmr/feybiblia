import { Link } from "react-router-dom";
import { BookOpen, Church, Scroll, Sparkles } from "lucide-react";

const guides = [
  {
    title: "Los 66 libros de la Biblia",
    description: "Panorama del canon protestante: Antiguo y Nuevo Testamento con una ruta de lectura.",
    to: "/biblia/66-libros-de-la-biblia/",
    icon: BookOpen,
  },
  {
    title: "Las Cinco Solas",
    description: "Las verdades centrales de la Reforma que todo protestante debería conocer.",
    to: "/protestantismo/las-cinco-solas/",
    icon: Church,
  },
  {
    title: "Estudio del Evangelio de Juan",
    description: "Bosquejo, temas y preguntas para grupos sobre uno de los libros bíblicos más buscados.",
    to: "/estudio-biblico/estudio-del-evangelio-de-juan/",
    icon: Scroll,
  },
];

export function FeaturedGuidesSection() {
  return (
    <section className="border-y border-border/60 bg-surface px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Recursos protestantes gratuitos
          </p>
          <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
            Guías para lo que buscas en la Biblia
          </h2>
          <p className="mt-4 text-text-muted leading-relaxed">
            Empieza por la{" "}
            <Link to="/biblia/" className="font-medium text-primary underline-offset-2 hover:underline">
              sección de la Santa Biblia
            </Link>{" "}
            o explora{" "}
            <Link to="/estudio-biblico/" className="font-medium text-primary underline-offset-2 hover:underline">
              estudio bíblico
            </Link>{" "}
            para recibir ayuda libro por libro.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {guides.map((guide) => (
            <article
              key={guide.title}
              className="rounded-2xl border border-border bg-background p-6 shadow-sm transition hover:shadow-soft"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <guide.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary">{guide.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{guide.description}</p>
              <Link
                to={guide.to}
                className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline"
              >
                Leer guía →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm text-text-muted">
            <Sparkles className="h-4 w-4 text-gold" />
            Agregamos nuevas guías en español con regularidad
          </div>
        </div>
      </div>
    </section>
  );
}
