import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, BookOpen, CreditCard, Heart, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/layout/SiteShell";
import { SITE_ROUTES, QUIZ_CTA } from "@/lib/siteNav";
import { PageSEO } from "@/components/seo/PageSEO";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { DONATE_PAYPAL_URL, DONATE_STRIPE_SESSION_ENDPOINT, DONATE_STRIPE_URL } from "@/lib/donateConfig";

const FAQ = [
  {
    q: "¿Fe y Biblia es gratuito?",
    a: "Sí. Las guías bíblicas, oraciones, devocionales, artículos de estudio y nuestro test de fe están disponibles sin costo. Las donaciones nos ayudan a mantener el sitio y el contenido abiertos para todos.",
  },
  {
    q: "¿Puedo donar con Stripe o PayPal?",
    a: "Sí. Elige cualquiera de los botones seguros de abajo. Tú decides el monto (en USD) en la página de pago. La transacción la procesa únicamente el proveedor que elijas.",
  },
] as const;

export default function DonatePage() {
  const [searchParams] = useSearchParams();
  const thanked = searchParams.get("gracias") === "1";
  const [stripeLoading, setStripeLoading] = useState(false);
  const [stripeError, setStripeError] = useState<string | null>(null);

  async function donateWithStripe() {
    setStripeError(null);
    setStripeLoading(true);
    // Open the tab synchronously inside the click so Safari/Chrome popup blockers allow it,
    // then point it at the Checkout URL once the session is created.
    const tab = window.open("", "_blank");
    const openCheckout = (url: string) => {
      if (tab && !tab.closed) {
        tab.location.href = url;
        setStripeLoading(false);
      } else {
        window.location.assign(url);
      }
    };
    try {
      const res = await fetch(DONATE_STRIPE_SESSION_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (res.ok && data.url) {
        openCheckout(data.url);
        return;
      }
      throw new Error(data.error || "No se pudo abrir el pago de Stripe.");
    } catch (error) {
      if (DONATE_STRIPE_URL) {
        openCheckout(DONATE_STRIPE_URL);
        return;
      }
      tab?.close();
      setStripeError(
        error instanceof Error && error.message && !/fetch|network|load failed/i.test(error.message)
          ? `${error.message} Inténtalo de nuevo o dona con PayPal.`
          : "No se pudo abrir el pago de Stripe. Inténtalo de nuevo o dona con PayPal."
      );
      setStripeLoading(false);
    }
  }

  return (
    <>
      <PageSEO
        title="Apoya a Fe y Biblia | Donar"
        description="Ayuda a mantener gratuitos los recursos bíblicos protestantes, devocionales y guías de estudio. Dona de forma segura con Stripe o PayPal."
        path="/donar"
        keywords={getStaticPageKeywords("/donar")}
      />

      <SiteShell mainClassName="mx-auto w-full max-w-4xl flex-1 px-4 py-0">
        <div className="border-b border-border/60 bg-background-muted/40 py-3 -mx-4 px-4 mb-0">
          <div className="mx-auto max-w-4xl">
            <nav className="flex items-center gap-2 text-sm text-text-muted" aria-label="Ruta de navegación">
              <Link to={SITE_ROUTES.home} className="hover:text-primary">
                Inicio
              </Link>
              <span>/</span>
              <span className="text-text">Donar</span>
            </nav>
          </div>
        </div>

        <div className="py-12 md:py-16">
            <Link
            to={SITE_ROUTES.home}
            className="mb-8 inline-flex items-center gap-2 text-sm text-text-muted hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>

          <p className="text-center text-xs font-semibold uppercase tracking-widest text-primary">
            Ayuda a mantener gratuitos los recursos protestantes
          </p>
          <h1 className="font-display mt-3 text-center text-3xl font-bold text-primary md:text-4xl lg:text-5xl">
            Apoya a Fe y Biblia
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-text-muted">
            Tu generosidad nos ayuda a ofrecer gratuitamente guías bíblicas, oraciones, devocionales y contenido
            de estudio a lectores de todo el mundo hispanohablante.
          </p>

          {thanked && (
            <div
              role="status"
              className="mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-left text-emerald-900"
            >
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden />
              <div>
                <p className="font-semibold">¡Gracias por tu donación!</p>
                <p className="mt-1 text-sm leading-relaxed">
                  Tu ofrenda ayuda a mantener gratuitos los recursos de Fe y Biblia. Recibirás el recibo de Stripe
                  en tu correo.
                </p>
              </div>
            </div>
          )}

          <section className="mt-14 text-center" aria-labelledby="donate-methods-heading">
            <h2 id="donate-methods-heading" className="font-display text-2xl font-bold text-primary md:text-3xl">
              Elige un método de donación seguro
            </h2>
            <p className="mt-2 text-text-muted">Gracias por apoyar este recurso cristiano gratuito.</p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-border/60 bg-surface p-8 shadow-soft text-left">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 md:mx-0">
                  <CreditCard className="h-7 w-7 text-violet-700" aria-hidden />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary">Dona con Stripe</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  Haz una donación mediante el pago seguro de Stripe. Las tarjetas y otros métodos disponibles
                  dependen de tu región.
                </p>
                <button
                  type="button"
                  onClick={donateWithStripe}
                  disabled={stripeLoading}
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-base font-semibold text-white transition hover:bg-violet-700 disabled:cursor-wait disabled:opacity-80"
                >
                  {stripeLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Abriendo Stripe…
                    </>
                  ) : (
                    <>
                      Dona con Stripe
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
                {stripeError && (
                  <p role="alert" className="mt-3 text-sm text-red-700">
                    {stripeError}
                  </p>
                )}
              </article>

              <article className="rounded-2xl border border-border/60 bg-surface p-8 shadow-soft text-left">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 md:mx-0">
                  <Heart className="h-7 w-7 text-sky-600" aria-hidden />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary">Dona con PayPal</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  Ofrenda a través de la página de donación segura de PayPal con tu saldo de PayPal o tu tarjeta vinculada.
                </p>
                <a
                  href={DONATE_PAYPAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0070ba] text-base font-semibold text-white transition hover:bg-[#005ea6]"
                >
                  Dona con PayPal
                  <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            </div>

            <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-text-muted">
              Tú eliges el monto. Agradecemos cada ofrenda, y compartir este sitio también es una forma valiosa de
              ayudar.
            </p>
            <p className="mt-2 text-xs text-text-muted">
              Las donaciones son procesadas de forma segura por SmartX Digital para apoyar el proyecto Fe y Biblia.
            </p>
          </section>

          <section
            className="mt-16 rounded-2xl border border-border/50 bg-surface p-8 shadow-soft md:p-10"
            aria-labelledby="why-donate-heading"
          >
            <h2 id="why-donate-heading" className="font-display text-2xl font-bold text-primary">
              Por qué importan las donaciones
            </h2>
            <p className="mt-4 leading-relaxed text-text-muted">
              Creemos que el acceso a la Biblia y a la sana enseñanza protestante no debería estar detrás de un
              muro de pago. El alojamiento, el correo, el diseño y la redacción tienen un costo real; tu apoyo
              mantiene en línea los artículos, devocionales, guías de oración y centros de estudio para quien los necesite.
            </p>
            <p className="mt-4 leading-relaxed text-text-muted">
              Ya sea que ofrendes una vez o cuando puedas, ayudas a que otro lector abra las Escrituras hoy.
              Gracias por considerar en oración hacer una ofrenda.
            </p>
          </section>

          <section className="mt-10 space-y-4" aria-labelledby="donate-faq-heading">
            <h2 id="donate-faq-heading" className="sr-only">
              Preguntas frecuentes sobre donaciones
            </h2>
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-border/50 bg-surface px-6 py-4 shadow-sm"
              >
                <summary className="cursor-pointer list-none font-display text-lg font-semibold text-primary [&::-webkit-details-marker]:hidden">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{item.a}</p>
              </details>
            ))}
          </section>

          <section className="mt-14 text-center">
            <p className="text-text-muted">
              ¿Prefieres leer las Escrituras o hacer el test de fe hoy? Esos recursos siguen siendo gratuitos para todos.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild className="h-12 rounded-full px-8">
                <Link to={SITE_ROUTES.bible}>
                  <BookOpen className="mr-2 h-4 w-4" />
                  Explorar la Santa Biblia
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-full px-8">
                <Link to={QUIZ_CTA.to} state={{ startFresh: true }}>
                  Hacer el test de fe
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </SiteShell>
    </>
  );
}
