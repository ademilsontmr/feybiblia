import { Link, useLocation } from "react-router-dom";
import { Heart } from "lucide-react";
import { SITE_ROUTES } from "@/lib/siteNav";

/** Shown above the site footer on every page except the donate page itself. */
export function DonateCta() {
  const { pathname } = useLocation();
  if (pathname === SITE_ROUTES.donate) return null;

  return (
    <section className="border-t border-border bg-surface px-4 py-14 md:py-16" aria-labelledby="donate-cta-heading">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-gold">
          <Heart className="h-7 w-7 fill-gold" aria-hidden />
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Mantén la Escritura gratuita</p>
        <h2 id="donate-cta-heading" className="font-display mt-3 text-3xl font-bold text-primary md:text-4xl">
          Ayuda a que alguien más abra la Biblia mañana
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-text-muted leading-relaxed">
          Fe y Biblia sigue siendo gratuito gracias a las ofrendas de sus lectores. Tu donativo mantiene
          en línea guías bíblicas, oraciones y el versículo del día para la próxima persona que los necesite.
        </p>
        <Link
          to={SITE_ROUTES.donate}
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-soft transition hover:bg-button-hover"
        >
          <Heart className="h-4 w-4" aria-hidden />
          Donar a Fe y Biblia
        </Link>
      </div>
    </section>
  );
}
