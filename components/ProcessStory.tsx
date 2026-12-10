"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import ScrollStory, { type StoryStep } from "./ScrollStory";

function Layer({ on, children }: { on: boolean; children: ReactNode }) {
  return <div className={`absolute inset-0 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}>{children}</div>;
}

const FORMATS = ["Landing o sitio web", "Web con carrito a WhatsApp", "Tienda completa con panel"];
const CONTENT = ["Logo", "Fotos", "Textos"];

/** Una web que se va armando mientras se baja: cada etapa del proceso muestra su estado real. */
function Build({ active }: { active: number }) {
  const online = active === 4;
  // La notebook gira un poco con cada etapa, como si la fueras rodeando.
  const turn = (active - 2) * 7;
  return (
    <div
      className="transition-transform duration-[900ms] ease-out will-change-transform"
      style={{ transform: `perspective(1400px) rotateY(${turn}deg) rotateX(${active === 2 ? 3 : 0}deg)` }}
    >
    <div className="lid-stage">
      <div className="laptop-screen lid">
        <div className="overflow-hidden rounded-t-md bg-night">
          <div className="flex h-8 items-center gap-1.5 border-b-[1.5px] border-line px-3">
            <span className="h-1.5 w-1.5 rounded-full bg-line" />
            <span className="h-1.5 w-1.5 rounded-full bg-line" />
            <span className="h-1.5 w-1.5 rounded-full bg-line" />
            <span className="label ml-3 truncate rounded-md border-[1.5px] border-line px-2 py-0.5 text-[10px] text-dim">
              {online ? "tunegocio.com.ar · online" : "En construcción"}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full text-snow">
            <Layer on={active === 0}>
              <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
                <p className="label text-dim">Tipo de web</p>
                {FORMATS.map((format, index) => (
                  <span
                    key={format}
                    className={`w-full max-w-[16rem] rounded-xl border-[1.5px] px-4 py-2.5 text-center text-sm font-medium ${
                      index === 1 ? "border-aqua bg-aqua text-ink" : "border-line text-dim"
                    }`}
                  >
                    {format}
                  </span>
                ))}
              </div>
            </Layer>

            <Layer on={active === 1}>
              <div className="grid h-full grid-cols-3 content-center gap-3 px-6">
                {CONTENT.map((item) => (
                  <div key={item} className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border-[1.5px] border-dashed border-aqua">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5 text-aqua" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <span className="label text-snow">{item}</span>
                  </div>
                ))}
              </div>
            </Layer>

            <Layer on={active >= 2}>
              <Image
                src="/screenshots/castelar-growshop.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 480px, 90vw"
                className="object-cover object-top"
              />
            </Layer>

            <Layer on={active === 3}>
              <span className="label absolute left-[8%] top-[22%] rounded-full bg-aqua px-3 py-1.5 text-ink">Ronda 1 · foto</span>
              <span className="label absolute bottom-[26%] right-[8%] rounded-full bg-aqua px-3 py-1.5 text-ink">Ronda 2 · botón</span>
            </Layer>

            <Layer on={online}>
              <span className="label absolute bottom-3 right-3 rounded-full bg-aqua px-3 py-1.5 text-ink">Online</span>
            </Layer>
          </div>
        </div>
      </div>
      <div className="laptop-base" />
    </div>
    </div>
  );
}

export default function ProcessStory({ steps }: { steps: StoryStep[] }) {
  return <ScrollStory steps={steps} panel={(active) => <Build active={active} />} />;
}
