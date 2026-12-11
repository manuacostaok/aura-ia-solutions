"use client";

import { useEffect, useRef, useState } from "react";
import { getWhatsAppUrl, INSTAGRAM_URL } from "@/data/site-config";
import { ArrowRightIcon, InstagramIcon, WhatsAppIcon } from "./Icons";
import { LogoLockup, LogoMark, Wordmark } from "./Logo";

const LINKS = [
  { href: "#desarrollos", label: "Trabajos" },
  { href: "#servicios", label: "Tipos de web" },
  { href: "#proceso", label: "Cómo trabajamos" },
  { href: "#productos", label: "Más servicios" },
  { href: "#precios", label: "Precios" },
];

/**
 * Barra que se encoge al bajar: aparece completa al salir de la presentación y se vuelve una
 * píldora sólida al seguir bajando. En pantallas chicas los links van en un menú a pantalla completa.
 */
export default function Nav() {
  const [shown, setShown] = useState(false);
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const intro = document.getElementById("top");
    if (!intro) return;

    // La presentación puede medir varias pantallas (la escena 3D), así que se mide por scroll y no por visibilidad.
    const onScroll = () => {
      setShown(window.scrollY > window.innerHeight * 0.6);
      setCompact(window.scrollY > intro.offsetHeight + 280);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (open) {
      document.documentElement.style.overflow = "hidden";
      const focusTimer = setTimeout(() => closeButton.current?.focus(), 80);
      const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      wasOpen.current = true;
      return () => {
        clearTimeout(focusTimer);
        document.documentElement.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    }
    if (wasOpen.current) menuButton.current?.focus();
  }, [open]);

  const iconButton =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-line text-aqua hover:border-aqua";

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-[transform,visibility] duration-300 ${
          shown ? "visible translate-y-0" : "invisible -translate-y-full"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 border-b-[1.5px] border-line bg-night transition-opacity duration-300 ${
            compact ? "opacity-0" : "opacity-100"
          }`}
        />
        <nav
          aria-label="Principal"
          className={`pointer-events-auto relative mx-auto flex h-16 items-center justify-between gap-3 transition-all duration-300 ${
            compact
              ? "mt-3 max-w-[58rem] rounded-full border-[1.5px] border-line bg-surface px-3 sm:px-5"
              : "mt-0 max-w-6xl px-6 sm:px-10"
          }`}
        >
          <a href="#top" className="flex min-h-11 items-center" aria-label="Aura Soft Solutions - Inicio">
            <LogoLockup progress />
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="flex min-h-11 items-center text-sm text-dim hover:text-snow">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a href={getWhatsAppUrl()} aria-label="Hablar por WhatsApp" className={`${iconButton} sm:hidden`}>
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href="#presupuesto" className="btn btn-primary btn-flat !hidden !min-h-11 !px-5 !text-sm sm:!inline-flex">
              Pedir presupuesto
            </a>
            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              aria-label="Abrir menú"
              onClick={() => setOpen(true)}
              className={`${iconButton} lg:hidden`}
            >
              <span aria-hidden="true" className="flex flex-col gap-[5px]">
                <span className="block h-[1.5px] w-5 bg-current" />
                <span className="block h-[1.5px] w-5 bg-current" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] flex flex-col bg-aqua text-ink transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
          open ? "visible" : "invisible"
        }`}
        style={{
          clipPath: open
            ? "circle(150% at calc(100% - 2.5rem) 2.5rem)"
            : "circle(0 at calc(100% - 2.5rem) 2.5rem)",
          paddingTop: "env(safe-area-inset-top, 0px)",
        }}
      >
        <div className="shell flex h-16 w-full items-center justify-between">
          <span role="img" aria-label="Aura Soft Solutions" className="flex items-center gap-3.5">
            <LogoMark className="h-9 w-9" />
            <Wordmark className="h-[19px] w-auto" />
          </span>
          <button
            ref={closeButton}
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setOpen(false)}
            className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-ink"
          >
            <span aria-hidden="true" className="relative block h-5 w-5">
              <span className="absolute left-0 top-1/2 h-[1.5px] w-5 -translate-y-1/2 rotate-45 bg-ink" />
              <span className="absolute left-0 top-1/2 h-[1.5px] w-5 -translate-y-1/2 -rotate-45 bg-ink" />
            </span>
          </button>
        </div>

        <div className="shell flex flex-1 flex-col justify-between pb-10 pt-6">
          <ul className="space-y-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center font-display text-[2.4rem] font-bold leading-none tracking-[-0.03em]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="space-y-3">
            <a
              href="#presupuesto"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[0.9375rem] font-semibold text-snow"
            >
              Pedir presupuesto
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <div className="flex gap-3">
              <a
                href={getWhatsAppUrl()}
                className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border-[1.5px] border-ink text-sm font-semibold"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp
              </a>
              {INSTAGRAM_URL && (
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border-[1.5px] border-ink text-sm font-semibold"
                >
                  <InstagramIcon className="h-5 w-5" />
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
