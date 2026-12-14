import { BookOpen, Heart, Scroll, Search, Sparkles, Users } from "lucide-react";

const benefits = [
  {
    icon: BookOpen,
    title: "La Santa Biblia primero",
    description:
      "Cada pilar remite al canon protestante de 66 libros y a una lectura centrada en Cristo.",
  },
  {
    icon: Search,
    title: "Estructura clara y fácil de encontrar",
    description:
      "Direcciones, títulos y descripciones claros, pensados para cómo la gente busca en Google y Bing.",
  },
  {
    icon: Scroll,
    title: "Estudio bíblico a fondo",
    description: "Guías por libro, doctrinas y estudios temáticos sin el marco sacramental católico.",
  },
  {
    icon: Heart,
    title: "Oración y devocionales",
    description: "Hábitos diarios y oraciones basadas en la Escritura para la vida real, no solo tradición repetida.",
  },
  {
    icon: Users,
    title: "Claridad protestante",
    description: "Historia de la Reforma, denominaciones y creencias explicadas en un español sencillo.",
  },
  {
    icon: Sparkles,
    title: "Fe para la vida diaria",
    description: "Matrimonio, crianza, trabajo y salud mental a la luz de la enseñanza bíblica.",
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
            ¿Por qué Fe y Biblia?
          </h2>
          <p className="mt-4 text-text-muted">
            Un sitio protestante en español, organizado para descubrir, crecer como discípulo y encontrar respuestas con facilidad.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article
                key={benefit.title}
                className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-primary">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
