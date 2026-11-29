import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { BIBLE_VERSES_FEATURED, BIBLE_VERSES_NAV_LABEL, BIBLE_VERSES_NAV_SHORT_LABEL } from "@/lib/bibleVersesNav";

const triggerClass =
  "inline-flex h-auto items-center gap-0.5 whitespace-nowrap rounded-md bg-transparent px-2.5 py-2 text-sm font-medium text-foreground/80 shadow-none hover:bg-primary/5 hover:text-primary focus:bg-primary/5 data-[state=open]:bg-primary/5 data-[state=open]:text-primary";

function MegaMenuLink({
  to,
  label,
  description,
  onNavigate,
}: {
  to: string;
  label: string;
  description?: string;
  onNavigate?: () => void;
}) {
  return (
    <NavigationMenuLink asChild>
      <Link
        to={to}
        onClick={onNavigate}
        className={cn(
          "block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors",
          "hover:bg-accent/10 focus:bg-accent/10"
        )}
      >
        <div className="text-sm font-medium text-foreground">{label}</div>
        {description ? (
          <p className="mt-1 line-clamp-2 text-xs leading-snug text-text-muted">{description}</p>
        ) : null}
      </Link>
    </NavigationMenuLink>
  );
}

/** Desktop mega-menu (lg+). */
export function BibleVersesNavMenuDesktop() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className={triggerClass} aria-label={BIBLE_VERSES_NAV_LABEL}>
            {BIBLE_VERSES_NAV_SHORT_LABEL}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <BibleVersesMegaPanel />
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export function BibleVersesMegaPanel({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="w-[min(100vw-2rem,17rem)] p-3">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">Descubre</h3>
      <ul className="space-y-0.5">
        {BIBLE_VERSES_FEATURED.map((link) => (
          <li key={link.to}>
            <MegaMenuLink {...link} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Mobile accordion: one link per row, same stack as the rest of the drawer. */
export function BibleVersesNavMobile({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <li className="border-t border-border/60">
      <button
        type="button"
        className="flex w-full items-center justify-center gap-1 py-2.5 text-sm font-semibold text-primary"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {BIBLE_VERSES_NAV_LABEL}
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul className="flex flex-col pb-1">
          {BIBLE_VERSES_FEATURED.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={onNavigate}
                className="block py-2.5 text-center text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
