"use client";

import { useEffect, useState } from "react";
import { getWhatsAppUrl } from "@/data/site-config";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloatingButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const intro = document.getElementById("top");
    if (!intro) return;

    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      rootMargin: "-10% 0px 0px 0px",
    });
    observer.observe(intro);

    return () => observer.disconnect();
  }, []);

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
