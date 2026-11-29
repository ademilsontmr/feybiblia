import { Link } from "react-router-dom";
import { Church, Layers, Sparkles, Users } from "lucide-react";
import {
  PROTESTANT_DENOMINATION_FAMILIES,
  PROTESTANT_DENOMINATIONS_BLACK,
  PROTESTANT_DENOMINATIONS_HISTORICAL,
  PROTESTANT_DENOMINATIONS_INDEPENDENT,
  PROTESTANT_DENOMINATIONS_MOVEMENTS,
  PROTESTANT_HUB_SOURCES,
  denominationFamilyArticlePath,
  type DenominationFamilyLink,
} from "@/lib/protestantDenominationsNav";

function FamilyGrid({
  title,
  subtitle,
  icon: Icon,
  families,
  sectionNumber,
}: {
  title: string;
  subtitle: string;
  icon: typeof Layers;
  families: DenominationFamilyLink[];
  sectionNumber: string;
}) {
  const headingId = `hub-${sectionNumber.replace(/\./g, "-")}`;
  return (
    <section className="mb-12" aria-labelledby={headingId}>
      <div className="mb-5 flex items-start gap-3">
        <Icon className="mt-1 h-7 w-7 shrink-0 text-primary" aria-hidden />
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Sección {sectionNumber}</p>
          <h2 id={headingId} className="font-display text-2xl font-bold text-text">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">{subtitle}</p>
        </div>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {families.map((family) => {
          const globalIndex =
            PROTESTANT_DENOMINATION_FAMILIES.findIndex((f) => f.slug === family.slug) + 1;
          return (
            <li key={family.slug}>
              <Link
                to={denominationFamilyArticlePath(family.slug)}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 shadow-soft transition hover:border-accent/50 hover:shadow-md"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                  Guía {String(globalIndex).padStart(2, "0")} · {family.shortLabel}
                </span>
                <h3 className="font-display mt-2 text-lg font-semibold text-primary group-hover:underline">
                  {family.label}
                </h3>
                {family.note && (
                  <p className="mt-1 text-xs font-medium text-primary/80">{family.note}</p>
                )}
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{family.description}</p>
                <p className="mt-3 text-xs text-text-muted">
                  <span className="font-medium text-text">Ejemplos: </span>
                  {family.examples}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Rich hub grid on principales-denominaciones-protestantes. */
export function ProtestantDenominationsHub() {
  return (
    <nav
      className="not-prose my-10 rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-surface to-accent/5 p-6 md:p-8"
      aria-label="Guías de las familias denominacionales protestantes"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">Centro de denominaciones</p>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-muted">
        Diecinueve guías completas organizadas según la clasificación de Pew Research para Estados Unidos: familias históricas (incluido el pietismo),
        movimientos de renovación, la tradición protestante históricamente afroamericana e iglesias independientes. Las páginas son entradas editoriales,
        no compartimentos estancos: los presbiterianos son primos de los reformados y los carismáticos pueden congregarse en parroquias luteranas.
      </p>

      <FamilyGrid
        sectionNumber="I"
        title="Familias protestantes históricas"
        subtitle="Trece familias de la época de la Reforma y posteriores, con confesiones, liturgias y formas de gobierno duraderas (incluidas las raíces pietistas del evangelicalismo)."
        icon={Layers}
        families={PROTESTANT_DENOMINATIONS_HISTORICAL}
      />

      <FamilyGrid
        sectionNumber="II"
        title="Movimientos de renovación y avivamiento"
        subtitle="El pentecostalismo (familia y movimiento), la santidad histórica, la renovación carismática transdenominacional y las redes neopentecostales contemporáneas."
        icon={Sparkles}
        families={PROTESTANT_DENOMINATIONS_MOVEMENTS}
      />

      <FamilyGrid
        sectionNumber="III"
        title="Tradición protestante históricamente afroamericana (Estados Unidos)"
        subtitle="Una corriente transversal en la vida estadounidense: herencia metodista, bautista y pentecostal en las iglesias afroamericanas. No es una sola denominación."
        icon={Users}
        families={PROTESTANT_DENOMINATIONS_BLACK}
      />

      <FamilyGrid
        sectionNumber="IV"
        title="Iglesias independientes y no denominacionales"
        subtitle="Iglesias bíblicas, Hermanos de Plymouth y congregaciones que rechazan las etiquetas denominacionales históricas sin dejar de ser protestantes en su doctrina."
        icon={Church}
        families={PROTESTANT_DENOMINATIONS_INDEPENDENT}
      />

      <aside className="mt-8 rounded-xl border border-border bg-surface/80 p-5 text-sm text-text-muted">
        <p className="font-semibold text-text">Fuentes de la clasificación</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {PROTESTANT_HUB_SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </nav>
  );
}

export { protestantDenominationsHubItemListJsonLd } from "@/lib/denominationsHubJsonLd";
