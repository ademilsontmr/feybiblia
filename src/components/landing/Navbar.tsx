import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BLOG_NAV_LINK, DAILY_VERSE_NAV_LINK, DONATE_NAV_LINK, MAIN_NAV_LINKS, QUIZ_CTA } from "@/lib/siteNav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Saltar al contenido
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 xl:gap-6">
        <div className="shrink-0">
          <BrandLogo />
        </div>

        <nav aria-label="Principal" className="hidden min-w-0 flex-1 justify-center xl:flex">
          <ul className="flex items-center gap-0.5 text-sm font-medium">
            {MAIN_NAV_LINKS.map((item) => {
              const active = pathname === item.to || pathname.startsWith(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    title={item.label}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block whitespace-nowrap rounded-md px-2.5 py-2 transition-colors hover:bg-primary/5 hover:text-primary",
                      active ? "text-primary" : "text-foreground/80"
                    )}
                  >
                    {item.shortLabel}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                to={DAILY_VERSE_NAV_LINK.to}
                aria-current={pathname.startsWith(DAILY_VERSE_NAV_LINK.to) ? "page" : undefined}
                className={cn(
                  "block whitespace-nowrap rounded-md px-2.5 py-2 transition-colors hover:bg-primary/5 hover:text-primary",
                  pathname.startsWith(DAILY_VERSE_NAV_LINK.to) ? "text-primary" : "text-foreground/80"
                )}
              >
                {DAILY_VERSE_NAV_LINK.label}
              </Link>
            </li>
            <li>
              <Link
                to={BLOG_NAV_LINK.to}
                className={cn(
                  "block whitespace-nowrap rounded-md px-2.5 py-2 transition-colors hover:bg-primary/5 hover:text-primary",
                  pathname.startsWith(BLOG_NAV_LINK.to) ? "text-primary" : "text-foreground/80"
                )}
              >
                {BLOG_NAV_LINK.label}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
          <Link
            to={DONATE_NAV_LINK.to}
            className="inline-flex items-center whitespace-nowrap rounded-full border border-primary/30 px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground sm:px-4 sm:text-sm"
          >
            {DONATE_NAV_LINK.label}
          </Link>
          <Link
            to={QUIZ_CTA.to}
            state={QUIZ_CTA.startFresh ? { startFresh: true } : undefined}
            className="inline-flex items-center whitespace-nowrap rounded-full bg-gradient-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground shadow-sm transition hover:opacity-90 sm:px-4 sm:text-sm"
          >
            <span className="sm:hidden">Test</span>
            <span className="hidden sm:inline">{QUIZ_CTA.label}</span>
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border text-foreground transition hover:bg-primary/5 xl:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Menú móvil"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border xl:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-sm font-medium">
            {MAIN_NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="block py-2.5 text-center text-foreground/80 transition-colors hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to={BLOG_NAV_LINK.to}
                className="block py-2.5 text-center text-foreground/80 transition-colors hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                {BLOG_NAV_LINK.label}
              </Link>
            </li>
            <li>
              <Link
                to={DAILY_VERSE_NAV_LINK.to}
                className="block py-2.5 text-center text-foreground/80 transition-colors hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                {DAILY_VERSE_NAV_LINK.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
