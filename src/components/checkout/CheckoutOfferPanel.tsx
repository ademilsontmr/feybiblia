import { CheckCircle2, Shield, Sparkles } from "lucide-react";
import { STRIPE_FAITH_QUIZ } from "@/lib/stripeConfig";

const INCLUDED = [
  "Desglose completo de tu puntuación en los 6 pilares de la fe",
  "Fortalezas personales y oportunidades de crecimiento, con amabilidad",
  "Próximos pasos basados en la Escritura, adaptados a tus respuestas",
  "Guía en PDF descargable + plan de hábitos espirituales de 7 días",
  "Acceso de por vida en este dispositivo: vuelve cuando quieras",
] as const;

interface CheckoutOfferPanelProps {
  normalizedScore?: number;
}

export function CheckoutOfferPanel({ normalizedScore }: CheckoutOfferPanelProps) {
  return (
    <div className="space-y-6 md:sticky md:top-8">
      <div className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 text-sm font-medium text-primary">
        <Sparkles className="h-4 w-4 text-accent" />
        Completaste las 30 preguntas
      </div>

      <div>
        <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">
          Tu perfil de fe protestante personalizado te espera
        </h2>
        <p className="text-text-muted text-lg leading-relaxed mt-3">
          Ya hiciste lo más difícil: reflexionar con sinceridad sobre la Escritura, la oración, la iglesia y el testimonio. Un
          paso seguro desbloquea el panorama completo de lo que Dios te invita a vivir ahora.
        </p>
      </div>

      {typeof normalizedScore === "number" && (
        <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-surface to-secondary/40 p-6 shadow-soft">
          <p className="text-sm font-medium text-text-muted">Puntuación preliminar de tu caminar de fe</p>
          <p className="font-display text-4xl font-bold text-primary mt-1">{normalizedScore}</p>
          <p className="text-sm text-text-muted mt-1">de 100 — el análisis completo por categoría está bloqueado abajo</p>
          <div
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background/95 to-transparent backdrop-blur-[2px] flex items-end justify-center pb-2"
            aria-hidden
          >
            <span className="text-xs font-semibold text-primary">Desbloquea para ver tu perfil de fe</span>
          </div>
        </div>
      )}

      <ul className="space-y-3">
        {INCLUDED.map((item) => (
          <li key={item} className="flex gap-3 text-sm md:text-base text-text">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-accent mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="rounded-2xl border border-border/60 bg-surface p-5 shadow-soft">
        <p className="text-sm text-text-muted line-through">Evaluaciones ministeriales similares: desde US$49</p>
        <p className="font-display text-2xl text-primary mt-1">
          Hoy: <span className="text-accent">US${STRIPE_FAITH_QUIZ.amountUsd.toFixed(2).replace(".", ",")}</span>
          <span className="text-base font-normal text-text-muted"> · pago único</span>
        </p>
        <p className="text-sm text-text-muted mt-2">Menos que dos cafés, invertidos en tu caminar con Cristo.</p>
      </div>

      <blockquote className="rounded-xl border-l-4 border-accent bg-background/80 px-4 py-3 text-sm text-text italic">
        “Ver mis pilares así de claros me ayudó a comprometerme por fin con la lectura diaria de la Escritura. Valió cada centavo.”
        <footer className="mt-2 not-italic text-text-muted text-xs">— Raquel M., líder de grupo pequeño</footer>
      </blockquote>

      <div className="flex flex-wrap gap-4 text-xs text-text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Shield className="h-4 w-4 text-primary" />
          Stripe · cifrado de 256 bits
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          Acceso inmediato después del pago
        </span>
      </div>
    </div>
  );
}
