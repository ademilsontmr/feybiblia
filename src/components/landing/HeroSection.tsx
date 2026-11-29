import { Link } from "react-router-dom";
import { BookOpen, ChevronRight, Cross } from "lucide-react";
import { SITE_ROUTES } from "@/lib/siteNav";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-14 md:pb-24 md:pt-20">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-text-muted shadow-sm">
          <BookOpen className="h-4 w-4 text-primary" />
          Recursos bíblicos protestantes en español
        </div>

        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-soft md:h-[4.5rem] md:w-[4.5rem]">
            <Cross className="h-8 w-8 text-gold" strokeWidth={2.5} />
          </div>
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold shadow-soft md:h-[4.5rem] md:w-[4.5rem]">
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
        </div>

        <h1 className="font-display text-4xl font-bold leading-tight text-primary md:text-5xl lg:text-[3.25rem]">
          Conoce la Biblia. Ora con confianza. Vive la fe protestante.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-muted md:text-lg">
          Fe y Biblia se apoya en seis pilares —Santa Biblia, oraciones, devocionales, estudio bíblico,
          protestantismo y vida cristiana— para que crezcas en la Escritura con guías claras y fáciles
          de encontrar.
        </p>

        <div className="mt-9 flex flex-col items-center gap-4">
          <Link
            to={SITE_ROUTES.bible}
            className="inline-flex h-12 min-w-[16rem] items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-button-text shadow-soft transition hover:bg-button-hover"
          >
            Explora la Santa Biblia
            <ChevronRight className="h-5 w-5" />
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-primary">
            <Link to={SITE_ROUTES.dailyVerse} className="hover:underline">
              Versículo del día
            </Link>
            <Link to="/estudio-biblico/que-es-sola-scriptura/" className="hover:underline">
              ¿Qué es Sola Scriptura?
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
