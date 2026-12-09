"use client";

import { useEffect, useState } from "react";
import { getWhatsAppUrl } from "@/data/site-config";
import { WhatsAppIcon } from "./Icons";

/**
 * Aparece al salir de la presentación y se aparta donde ya hay un contacto propio
 * (el formulario de presupuesto y el footer), para no tapar campos ni botones.
 */
export default function WhatsAppFloatingButton() {
  const [pastIntro, setPastIntro] = useState(false);
  const [covering, setCovering] = useState(false);

  useEffect(() => {
    const intro = document.getElementById("top");
    const form = document.getElementById("presupuesto");
    const footer = document.querySelector("footer");
    const observers: IntersectionObserver[] = [];

    if (intro) {
      const observer = new IntersectionObserver(([entry]) => setPastIntro(!entry.isIntersecting), {
        rootMargin: "-10% 0px 0px 0px",
      });
      observer.observe(intro);
      observers.push(observer);
    }

    const overlaps = new Set<Element>();
    const watch = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) overlaps.add(entry.target);
        else overlaps.delete(entry.target);
      }
      setCovering(overlaps.size > 0);
    });
    [form, footer].forEach((element) => element && watch.observe(element));
    observers.push(watch);

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const visible = pastIntro && !covering;

  return (
    <a
      href={getWhatsAppUrl()}
      aria-label="Escribinos por WhatsApp"
      className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-ink bg-aqua text-ink shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-[transform,opacity,visibility] duration-300 sm:bottom-7 sm:right-7 ${
        visible ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
