"use client";

import Image from "next/image";
import { useState } from "react";
import { rubroLabel, rubros, works, type RubroId } from "@/data/projects";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/data/site-config";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";
import RevealOnScroll from "./RevealOnScroll";

type Filter = RubroId | "all";

/** Cuántos trabajos se muestran antes de "ver todos". Los casos reales van primero en los datos. */
const PREVIEW_COUNT = 9;

const hostOf = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const chips = [
  { id: "all" as const, label: "Todos", count: works.length },
  ...rubros
    .map((rubro) => ({ ...rubro, count: works.filter((work) => work.rubro === rubro.id).length }))
    // Un rubro sin trabajos no se ofrece como filtro: llevaría a una grilla vacía.
    .filter((chip) => chip.count > 0),
];

export default function Works() {
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);

  const matching = filter === "all" ? works : works.filter((work) => work.rubro === filter);
  const collapsed = filter === "all" && !showAll;
  const shown = collapsed ? PREVIEW_COUNT : matching.length;

  // La tarjeta de contacto completa la última fila.
  const smSpan = shown % 2 === 0 ? "sm:col-span-2" : "sm:col-span-1";
  const lgSpan = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][shown % 3];

  return (
    <section id="desarrollos" className="section scroll-mt-16 border-t-[1.5px] border-line">
      <div className="shell">
        <RevealOnScroll className="max-w-2xl">
          <p className="label text-dim">Trabajos</p>
          <h2 className="title mt-4">
            Desarrollos <span className="text-aqua">reales</span>.
          </h2>
          <p className="mt-4 text-base text-dim sm:text-lg">
            Sitios y plataformas online, para rubros distintos. Elegí el tuyo y mirá cómo lo resolvimos.
          </p>
        </RevealOnScroll>

        <div role="group" aria-label="Filtrar desarrollos por rubro" className="mt-8 flex flex-wrap gap-2">
          {chips.map((chip) => {
            const isActive = filter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(chip.id)}
                className={`min-h-11 rounded-xl border-[1.5px] px-4 text-sm font-medium ${
                  isActive ? "border-aqua bg-aqua text-ink" : "border-line text-dim hover:border-aqua hover:text-snow"
                }`}
              >
                {chip.label} · {chip.count}
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {matching.map((work, index) => (
            <li key={work.id} className={collapsed && index >= PREVIEW_COUNT ? "hidden" : ""}>
              <a
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${work.name} — ${rubroLabel(work.rubro)} (se abre en una pestaña nueva)`}
                className="group flex h-full flex-col rounded-[22px] border-[1.5px] border-line bg-surface p-3 transition-colors hover:border-aqua"
              >
                <span className="block overflow-hidden rounded-xl border-[1.5px] border-line bg-night">
                  <span aria-hidden="true" className="flex h-6 items-center gap-1.5 border-b-[1.5px] border-line px-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-line" />
                    <span className="h-1.5 w-1.5 rounded-full bg-line" />
                    <span className="h-1.5 w-1.5 rounded-full bg-line" />
                  </span>
                  <span className="relative block aspect-[16/10]">
                    <Image
                      src={work.image}
                      alt={`Captura de pantalla de ${work.name}`}
                      fill
                      sizes="(min-width: 1024px) 330px, (min-width: 640px) 45vw, 90vw"
                      className="object-cover object-top"
                    />
                  </span>
                </span>

                <span className="flex flex-1 flex-col px-2 pb-2 pt-4">
                  <span className="label text-aqua">{rubroLabel(work.rubro)}</span>
                  <span className="mt-2 font-display text-xl font-bold tracking-[-0.02em]">{work.name}</span>
                  <span className="mt-2 text-sm leading-relaxed text-dim">{work.description}</span>
                  <span className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm font-semibold group-hover:text-aqua">
                    <span className="truncate">{hostOf(work.url)}</span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 -rotate-45" />
                  </span>
                </span>
              </a>
            </li>
          ))}

          <li className={`${smSpan} ${lgSpan}`}>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.web)}
              className="flex h-full flex-col items-start justify-between gap-5 rounded-[22px] border-[1.5px] border-dashed border-line p-6 hover:border-aqua"
            >
              <span>
                <span className="block font-display text-xl font-bold">¿Tu rubro no está acá?</span>
                <span className="mt-2 block max-w-sm text-sm leading-relaxed text-dim">
                  Si vendés, mostrás trabajos o atendés clientes, podemos hacer tu web.
                </span>
              </span>
              <span className="btn btn-primary">
                <WhatsAppIcon className="h-4 w-4" />
                Contanos tu proyecto
              </span>
            </a>
          </li>
        </ul>

        {filter === "all" && works.length > PREVIEW_COUNT && (
          <div className="mt-8 flex justify-center">
            <button type="button" aria-expanded={showAll} onClick={() => setShowAll(!showAll)} className="btn btn-secondary">
              {showAll ? "Ver menos" : `Ver los ${works.length} trabajos`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
