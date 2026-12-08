"use client";

import { useEffect, useState } from "react";
import { getWhatsAppUrl } from "@/data/site-config";
import { WhatsAppIcon } from "./Icons";
import { LogoLockup } from "./Logo";

const LINKS = [
  { href: "#proceso", label: "Cómo trabajamos" },
  { href: "#servicios", label: "Tipos de web" },
  { href: "#desarrollos", label: "Trabajos" },
  { href: "#productos", label: "Más servicios" },
];

/** La barra queda fuera de la presentación y aparece al bajar. */
export default function Nav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const intro = document.getElementById("top");
    if (!intro) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio < 0.35), {
      threshold: [0, 0.35, 0.6],
    });
    observer.observe(intro);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b-[1.5px] border-line bg-night transition-[transform,visibility] duration-300 ${
        visible ? "visible translate-y-0" : "invisible -translate-y-full"
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex min-h-11 items-center" aria-label="Aura Soft Solutions - Inicio">
          <LogoLockup />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="flex min-h-11 items-center text-sm text-dim hover:text-snow">
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={getWhatsAppUrl()}
          aria-label="Hablar por WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-line text-aqua sm:hidden"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </a>
        <a href="#presupuesto" className="btn btn-primary !hidden !min-h-11 !px-5 !text-sm sm:!inline-flex">
          Pedir presupuesto
        </a>
      </nav>
    </header>
  );
}
