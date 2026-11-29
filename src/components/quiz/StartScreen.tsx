import { Button } from "@/components/ui/button";
import { BookOpen, Heart, Sparkles } from "lucide-react";

interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="max-w-2xl mx-auto text-center px-4 py-8">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 mb-6">
        <BookOpen className="w-8 h-8 text-accent" />
      </div>

      <h1 className="font-display text-3xl md:text-4xl font-bold text-text mb-4">
        ¿Cómo va tu{" "}
        <span className="text-gradient-accent">caminar de fe protestante</span>?
      </h1>

      <p className="text-lg text-text-muted mb-10 leading-relaxed">
        Descubre en qué punto estás en la Escritura, la oración y el discipulado con esta evaluación sincera
        y basada en la Biblia.
      </p>

      <h2 className="text-left text-sm font-semibold uppercase tracking-wide text-text-muted mb-4">
        Lo que descubrirás
      </h2>

      <div className="grid gap-4 text-left mb-10">
        <div className="flex gap-4 p-4 rounded-xl bg-surface border border-border/50">
          <Heart className="w-6 h-6 text-accent shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-text">Panorama de tu fe</h3>
            <p className="text-sm text-text-muted">
              Mira cómo te relacionas hoy con la Escritura, la oración y la comunidad de la iglesia.
            </p>
          </div>
        </div>
        <div className="flex gap-4 p-4 rounded-xl bg-surface border border-border/50">
          <Sparkles className="w-6 h-6 text-accent shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-text">Nivel de crecimiento</h3>
            <p className="text-sm text-text-muted">Descubre en qué etapa de tu camino espiritual te encuentras.</p>
          </div>
        </div>
        <div className="flex gap-4 p-4 rounded-xl bg-surface border border-border/50">
          <BookOpen className="w-6 h-6 text-accent shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-text">Próximos pasos</h3>
            <p className="text-sm text-text-muted">Recibe orientación práctica para crecer en una vida centrada en Cristo.</p>
          </div>
        </div>
      </div>

      <Button onClick={onStart} size="lg" className="w-full sm:w-auto px-10 py-6 text-base font-semibold">
        Comenzar el test
      </Button>

      <p className="text-xs text-text-muted mt-6">Tus respuestas se quedan en este dispositivo y nunca se venden.</p>
    </div>
  );
}
