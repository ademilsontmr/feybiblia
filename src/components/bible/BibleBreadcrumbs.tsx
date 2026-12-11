import { Link } from "react-router-dom";
import { linkTo } from "@/lib/site";

type Crumb = { label: string; to?: string };

export function BibleBreadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Ruta de navegación" className="mb-8 text-center text-sm text-text-muted">
      <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="inline-flex items-center gap-2">
            {i > 0 && <span aria-hidden className="text-border">/</span>}
            {item.to ? (
              <Link to={linkTo(item.to)} className="text-primary hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-text">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
