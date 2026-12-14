import { useEffect, useState } from "react";
import { Check, Link2, Mail } from "lucide-react";
import { absoluteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

type ShareProps = {
  /** Site path of the page being shared, e.g. "/biblia/juan/3". */
  path: string;
  /** Short text sent with the link: an article title or a quoted verse. */
  text: string;
  /** Email subject. Defaults to `text`. */
  subject?: string;
  /** Accessible name for the button group. */
  label?: string;
};

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.41 9.41 0 0 1 2.77 6.7c0 5.22-4.25 9.47-9.47 9.47zm8.06-17.53A11.32 11.32 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2.01.52 3.97 1.52 5.69L.55 23.6l6.04-1.58a11.36 11.36 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z" />
  </svg>
);

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M11.94 0C5.35 0 0 5.35 0 11.94s5.35 11.94 11.94 11.94 11.94-5.35 11.94-11.94S18.53 0 11.94 0zm5.54 8.12-1.82 8.6c-.14.61-.5.76-1.01.47l-2.79-2.06-1.35 1.3c-.15.15-.27.27-.56.27l.2-2.83 5.16-4.66c.22-.2-.05-.31-.35-.11L8.6 13.12l-2.75-.86c-.6-.19-.61-.6.13-.89l10.73-4.14c.5-.18.93.12.77.89z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
  </svg>
);

function shareLinks({ path, text, subject }: ShareProps) {
  const url = absoluteUrl(path);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);
  return [
    { name: "WhatsApp", label: "Compartir en WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, Icon: WhatsAppIcon },
    { name: "Telegram", label: "Compartir en Telegram", href: `https://t.me/share/url?url=${u}&text=${t}`, Icon: TelegramIcon },
    { name: "Facebook", label: "Compartir en Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: FacebookIcon },
    { name: "X", label: "Compartir en X", href: `https://x.com/intent/post?url=${u}&text=${t}`, Icon: XIcon },
    {
      name: "Email",
      label: "Compartir por correo",
      href: `mailto:?subject=${encodeURIComponent(subject ?? text)}&body=${t}%0A%0A${u}`,
      Icon: () => <Mail className="h-4 w-4" aria-hidden="true" />,
    },
  ];
}

const baseBtn =
  "inline-flex items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";
const subtleBtn = "h-8 w-8 text-text-muted hover:bg-primary/10 hover:text-primary";
const panelBtn = "h-10 w-10 border border-border bg-background text-text-muted hover:border-primary hover:text-primary";

function CopyLinkButton({ path, className }: { path: string; className: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    const url = absoluteUrl(path);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      return;
    } catch {
      /* Clipboard API blocked (permissions, embedded frame): fall back below. */
    }
    const field = document.createElement("textarea");
    field.value = url;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    if (ok) setCopied(true);
  };

  const label = copied ? "Enlace copiado" : "Copiar enlace";
  return (
    <button type="button" onClick={copy} aria-label={label} title={label} className={cn(baseBtn, className)}>
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Enlace copiado" : ""}
      </span>
    </button>
  );
}

function ShareRow({ variant, className, ...props }: ShareProps & { variant: "subtle" | "panel"; className?: string }) {
  const btn = variant === "subtle" ? subtleBtn : panelBtn;
  return (
    <div
      role="group"
      aria-label={props.label ?? "Compartir"}
      className={cn("flex items-center", variant === "subtle" ? "gap-1" : "justify-center gap-3", className)}
    >
      {shareLinks(props).map(({ name, label, href, Icon }) => (
        <a
          key={name}
          href={href}
          target={name === "Email" ? undefined : "_blank"}
          rel="noopener noreferrer nofollow"
          aria-label={label}
          title={label}
          className={cn(baseBtn, btn)}
        >
          <Icon />
        </a>
      ))}
      <CopyLinkButton path={props.path} className={btn} />
    </div>
  );
}

/** Compact row of subtle icons: article header, under a verse card. */
export function ShareButtons({ className, ...props }: ShareProps & { className?: string }) {
  return <ShareRow variant="subtle" className={className} {...props} />;
}

/** Closing card that invites the reader to share. */
export function SharePanel({ heading, ...props }: ShareProps & { heading: string }) {
  return (
    <aside aria-label={props.label ?? "Compartir"} className="mt-12 rounded-2xl border border-border bg-surface p-6 text-center">
      <p className="mb-4 font-display text-xl font-bold text-text">{heading}</p>
      <ShareRow variant="panel" {...props} label="Opciones para compartir" />
    </aside>
  );
}
