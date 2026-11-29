import { Link } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { PageSEO } from "@/components/seo/PageSEO";
import { SITE_EMAIL } from "@/lib/site";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";

export default function Contact() {
  return (
    <>
      <PageSEO
        title="Contacto: escríbenos tus preguntas | Fe y Biblia"
        description="Contacta al equipo de Fe y Biblia: preguntas sobre recursos bíblicos protestantes, oraciones, devocionales y guías de estudio."
        keywords={getStaticPageKeywords("/contacto")}
        path="/contacto"
      />

      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="contenido">

        <div className="bg-background-muted/50 py-3">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm text-text-muted">
              <Link to="/" className="hover:text-accent">
                Inicio
              </Link>
              <span>/</span>
              <span className="text-text">Contacto</span>
            </nav>
          </div>
        </div>

        <article className="py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link to="/" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-8">
              <ArrowLeft className="w-4 h-4" />
              Volver al inicio
            </Link>

            <header className="mb-12">
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-6">
                Contáctanos
              </h1>
              <p className="text-xl text-text-muted leading-relaxed">
                ¿Tienes preguntas, sugerencias o comentarios sobre Fe y Biblia? Nos encantaría saber de ti.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="p-6 bg-surface rounded-2xl border border-border/50">
                  <h2 className="font-display text-lg font-bold text-text mb-2">Correo electrónico</h2>
                  <p className="text-text-muted text-sm mb-3">
                    Escríbenos directamente: leemos cada mensaje.
                  </p>
                  <a
                    href={`mailto:${SITE_EMAIL}`}
                    className="text-accent font-medium hover:underline break-all"
                  >
                    {SITE_EMAIL}
                  </a>
                </div>
                <div className="p-6 bg-surface rounded-2xl border border-border/50">
                  <h3 className="font-display text-lg font-bold text-text mb-2">Tiempos de respuesta</h3>
                  <p className="text-text-muted text-sm">
                    Respondemos de lunes a viernes. La mayoría de los mensajes recibe respuesta en un plazo de dos días hábiles.
                  </p>
                </div>
              </div>

              <div className="bg-surface p-8 rounded-2xl border border-border/50 shadow-sm">
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                >
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text mb-1">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text mb-1">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                      placeholder="tu@correo.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-text mb-1">
                      Asunto
                    </label>
                    <select
                      id="subject"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                    >
                      <option value="question">Pregunta</option>
                      <option value="suggestion">Sugerencia</option>
                      <option value="partnership">Alianza</option>
                      <option value="other">Otro</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text mb-1">
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none resize-none"
                      placeholder="¿Cómo podemos ayudarte?"
                    />
                  </div>
                  <p className="text-xs text-text-muted">
                    Este formulario es para tu comodidad. Para una respuesta más rápida, escríbenos a{" "}
                    <a href={`mailto:${SITE_EMAIL}`} className="text-accent hover:underline">
                      {SITE_EMAIL}
                    </a>
                    .
                  </p>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-button-text font-semibold gap-2 py-6">
                    <Send className="w-4 h-4" />
                    Enviar mensaje
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </article>

        </main>

        <Footer />
      </div>
    </>
  );
}
