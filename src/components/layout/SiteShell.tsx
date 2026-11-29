import type { ReactNode } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

type SiteShellProps = {
  children: ReactNode;
  /** Main content max width */
  mainClassName?: string;
  hideFooter?: boolean;
};

export function SiteShell({
  children,
  mainClassName = "mx-auto w-full max-w-6xl px-4",
  hideFooter = false,
}: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main id="contenido" className={mainClassName}>{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}
