import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

/** Static cards so the homepage does not download the full article corpus. */
const featured = [
  {
    slug: "66-libros-de-la-biblia",
    pillar: "Santa Biblia",
    title: "Los 66 libros de la Biblia: el canon protestante explicado",
    description:
      "Por qué los protestantes confiesan 66 libros inspirados, cómo se relacionan el Antiguo y el Nuevo Testamento, y un mapa de lectura práctico.",
    to: "/biblia/66-libros-de-la-biblia/",
  },
  {
    slug: "padre-nuestro-significado",
    pillar: "Oraciones",
    title: "El Padre Nuestro: significado frase por frase",
    description:
      "La oración modelo de Jesús en Mateo 6: adoración, sumisión, el pan de cada día, perdón y victoria sobre el mal.",
    to: "/oraciones/padre-nuestro-significado/",
  },
  {
    slug: "que-es-el-protestantismo",
    pillar: "Protestantismo",
    title: "¿Qué es el protestantismo? Creencias e historia",
    description:
      "La Reforma, las creencias centrales y en qué se distingue la enseñanza protestante sobre la autoridad y la salvación.",
    to: "/protestantismo/que-es-el-protestantismo/",
  },
  {
    slug: "plan-de-lectura-biblica-en-un-ano",
    pillar: "Devocionales",
    title: "Plan de lectura bíblica en un año (protestante)",
    description:
      "Un plan equilibrado de 365 días por el Antiguo y el Nuevo Testamento, con Salmos y Proverbios cada semana.",
    to: "/devocionales/plan-de-lectura-biblica-en-un-ano/",
  },
  {
    slug: "estudio-del-evangelio-de-juan",
    pillar: "Estudio bíblico",
    title: "Guía de estudio del Evangelio de Juan",
    description:
      "Temas clave, bosquejo y preguntas de diálogo sobre Juan, útil para grupos pequeños y nuevos creyentes.",
    to: "/estudio-biblico/estudio-del-evangelio-de-juan/",
  },
  {
    slug: "fe-y-salud-mental",
    pillar: "Vida cristiana",
    title: "Fe y salud mental: un equilibrio bíblico",
    description:
      "Esperanza ante la ansiedad o la depresión: el Espíritu, la comunidad, la oración y la ayuda profesional sin vergüenza.",
    to: "/vida-cristiana/fe-y-salud-mental/",
  },
];

export function BlogPreviewSection() {
  return (
    <section className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-4 py-1.5 text-sm text-primary">
            <BookOpen className="h-4 w-4" />
            Guías populares
          </div>
          <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
            Enseñanza protestante que la gente busca
          </h2>
          <p className="mt-3 text-text-muted">
            Los temas más buscados: panorama de la Biblia, oración, la fe de la Reforma y el
            discipulado diario.
          </p>
        </div>

        <div className="mb-10 text-center">
          <Link
            to="/blog/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-primary hover:border-primary"
          >
            Ver todas las guías en el blog
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((post) => (
            <article
              key={post.slug}
              className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div className="flex h-28 items-center justify-center border-b border-border bg-primary/5">
                <BookOpen className="h-9 w-9 text-primary" strokeWidth={1.5} />
              </div>
              <div className="p-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent">
                  {post.pillar}
                </p>
                <h3 className="font-display text-xl font-semibold leading-snug text-primary">
                  <Link to={post.to} className="hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-text-muted">
                  {post.description}
                </p>
                <Link
                  to={post.to}
                  className="mt-4 inline-flex text-sm font-semibold text-accent hover:underline"
                >
                  Leer artículo →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
