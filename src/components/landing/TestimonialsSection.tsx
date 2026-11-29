import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Raquel M.",
    location: "Texas, EE. UU.",
    text: "Por fin un sitio que explica la Biblia protestante sin libros añadidos: claro y fácil de encontrar.",
  },
  {
    name: "David G.",
    location: "Guadalajara, México",
    text: "La explicación del Padre Nuestro ayudó mucho a nuestro grupo pequeño. Ideal para los que recién llegan.",
  },
  {
    name: "Emilia S.",
    location: "Bogotá, Colombia",
    text: "Los devocionales diarios son lo bastante breves para el desayuno y siguen llenos de Escritura.",
  },
  {
    name: "Santiago T.",
    location: "Lima, Perú",
    text: "La página de las Cinco Solas respondió lo que buscaba en Google después de visitar una iglesia reformada.",
  },
  {
    name: "Mónica A.",
    location: "Florida, EE. UU.",
    text: "La guía de estudio de Juan me ahorró horas preparando los bosquejos para el grupo de jóvenes.",
  },
  {
    name: "Andrés L.",
    location: "Santiago, Chile",
    text: "La sección de vida cristiana sobre la ansiedad se sintió honesta: fe y vida real juntas.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-primary px-4 py-16 text-button-text md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Lectores</p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Lo que dicen nuestros visitantes
          </h2>
          <p className="mt-3 text-button-text/75">
            Creyentes evangélicos de habla hispana que usan Fe y Biblia para estudiar la Biblia y crecer cada día.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="rounded-2xl border border-button-text/15 bg-button-text/5 p-6"
            >
              <Quote className="mb-3 h-6 w-6 text-gold" />
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-button-text/90">{item.text}</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-button-text">
                {item.name}
                <span className="mt-0.5 block text-xs font-normal text-button-text/60">
                  {item.location}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
