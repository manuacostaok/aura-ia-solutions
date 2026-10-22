import Link from "next/link";
import { getWhatsAppUrl } from "@/data/site-config";
import { WhatsAppIcon } from "./Icons";

export default function Nav() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background via-background/75 to-transparent"
      />
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="#top"
          className="brand-aura text-sm font-bold tracking-[0.2em] text-foreground"
          aria-label="Aura Soft Solutions - Inicio"
        >
          AURA
        </Link>

        <div className="hidden items-center gap-8 rounded-full border border-border bg-background-elevated/60 px-6 py-2.5 backdrop-blur-md sm:flex">
          <a href="#proceso" className="text-sm text-muted transition-colors hover:text-foreground">
            Cómo trabajamos
          </a>
          <a href="#servicios" className="text-sm text-muted transition-colors hover:text-foreground">
            Tipos de web
          </a>
          <a href="#desarrollos" className="text-sm text-muted transition-colors hover:text-foreground">
            Trabajos
          </a>
          <a href="#productos" className="text-sm text-muted transition-colors hover:text-foreground">
            Más servicios
          </a>
        </div>

        <a
          href={whatsappUrl}
          aria-label="Hablar por WhatsApp"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background-elevated/60 text-foreground backdrop-blur-md transition-colors hover:border-violet/60 sm:hidden"
        >
          <WhatsAppIcon className="h-[18px] w-[18px]" />
        </a>

        <a
          href="#presupuesto"
          className="hidden items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-[1.03] sm:flex"
        >
          Pedir presupuesto
        </a>
      </nav>
    </header>
  );
}
