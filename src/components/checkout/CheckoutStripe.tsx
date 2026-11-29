import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CreditCard, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { STRIPE_FAITH_QUIZ, STRIPE_POST_PAYMENT_PATH } from "@/lib/stripeConfig";
import { absoluteUrl } from "@/lib/site";
import { readQuizSession } from "@/lib/quizStorage";
import { CheckoutOfferPanel } from "@/components/checkout/CheckoutOfferPanel";

export interface CheckoutStripeProps {
  customerData: {
    name: string;
    email: string;
    phone: string;
  };
  normalizedScore?: number;
}

export function CheckoutStripe({ customerData, normalizedScore }: CheckoutStripeProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startCheckout = async () => {
    setLoading(true);
    setError(null);
    try {
      const quizSessionId = readQuizSession()?.id;
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: customerData.email,
          name: customerData.name,
          quizSessionId,
          productId: STRIPE_FAITH_QUIZ.productId,
          priceId: STRIPE_FAITH_QUIZ.priceId,
        }),
      });
      const raw = await res.text();
      let data: { url?: string; error?: string } = {};
      try {
        data = raw ? (JSON.parse(raw) as { url?: string; error?: string }) : {};
      } catch {
        throw new Error(`No se pudo completar el pago (${res.status}).`);
      }
      if (!res.ok || !data.url) {
        throw new Error(data.error || "No se pudo abrir el pago de Stripe.");
      }
      window.location.href = data.url;
    } catch (e) {
      console.error(e);
      // Browser network errors ("Failed to fetch", "Load failed") are English: show Spanish copy instead.
      const raw = e instanceof Error ? e.message : "";
      const msg =
        raw && !/fetch|network|load failed/i.test(raw)
          ? raw
          : "No se pudo completar el pago. Revisa tu conexión e inténtalo de nuevo.";
      setError(msg);
      toast.error(msg);
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = window.setTimeout(() => {
      startCheckout();
    }, 800);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  const firstName = customerData.name.split(/\s+/)[0] || "amigo";

  return (
    <div className="w-full max-w-5xl mx-auto px-4 animate-slide-up">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
        <CheckoutOfferPanel normalizedScore={normalizedScore} />

        <div className="bg-surface rounded-2xl shadow-soft p-6 md:p-8 border border-border/50 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-primary mb-4">
            <CreditCard className="w-8 h-8 text-button-text" />
          </div>
          <h2 className="font-display text-2xl text-primary mb-2">
            Ya casi, {firstName}
          </h2>
          <p className="text-text-muted text-sm mb-6 leading-relaxed">
            Estás a un pago seguro con Stripe de tu perfil de fe protestante completo, tu guía en PDF y tu
            plan de crecimiento de 7 días.
          </p>

          <div className="bg-gradient-accent text-accent-foreground rounded-xl p-5 mb-6">
            <span className="text-sm font-medium opacity-90">Pago único · sin suscripción</span>
            <p className="text-4xl font-bold mt-1">US${STRIPE_FAITH_QUIZ.amountUsd.toFixed(2).replace(".", ",")}</p>
          </div>

          {loading && (
            <div className="py-4">
              <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-3" />
              <p className="text-text-muted font-medium">Abriendo el pago seguro…</p>
              <p className="text-xs text-text-muted mt-2">Si no se abre nada, usa el botón de abajo.</p>
            </div>
          )}

          {!loading && (
            <Button
              onClick={startCheckout}
              className="w-full h-12 bg-gradient-accent text-accent-foreground font-semibold shadow-glow"
            >
              Continuar a Stripe
            </Button>
          )}

          {error && (
            <div className="mt-4 space-y-3">
              <p className="text-error text-sm">{error}</p>
              <Button onClick={startCheckout} variant="outline" className="w-full">
                Intentar de nuevo
              </Button>
            </div>
          )}

          <p className="mt-6 text-xs text-text-muted leading-relaxed">
            Después del pago deberías volver a Fe y Biblia automáticamente. Si Stripe solo muestra una página
            de agradecimiento, abre{" "}
            <a
              href={absoluteUrl(STRIPE_POST_PAYMENT_PATH)}
              className="text-primary underline underline-offset-2 font-medium"
            >
              la página para desbloquear tus resultados
            </a>{" "}
            en este mismo navegador (no borres los datos del sitio).
          </p>

          <p className="mt-4 inline-flex items-center justify-center gap-2 text-xs text-text-muted">
            <ShieldCheck className="h-4 w-4" />
            {STRIPE_FAITH_QUIZ.name}
          </p>
        </div>
      </div>
    </div>
  );
}
