"use client";

import Image from "next/image";
import { useState } from "react";
import {
  projects,
  realCaseIds,
  rubroLabel,
  rubros,
  works,
  type RubroId,
} from "@/data/projects";
import {
  DELIVERY_DAYS,
  getWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from "@/data/site-config";
import CountUp from "./CountUp";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";
import RevealOnScroll from "./RevealOnScroll";

type Filter = RubroId | "all";

/** Cuántos trabajos se muestran antes de "ver todos". Los casos reales van primero en los datos. */
const PREVIEW_COUNT = 9;

const hostOf = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const platformCount = projects.filter(
  (project) => project.enabled && project.featured,
).length;

const stats = [
  { value: works.length, label: "Sitios online" },
  { value: realCaseIds.length, label: "Casos reales" },
  { value: platformCount, label: "Plataformas propias" },
  { value: DELIVERY_DAYS, label: "Días de entrega" },
];

const chips = [
  { id: "all" as const, label: "Todos", count: works.length },
  ...rubros
    .map((rubro) => ({
      ...rubro,
      count: works.filter((work) => work.rubro === rubro.id).length,
    }))
    // Un rubro sin trabajos no se ofrece como filtro: llevaría a una grilla vacía.
    .filter((chip) => chip.count > 0),
];

export default function Works() {
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);

  const matching =
    filter === "all" ? works : works.filter((work) => work.rubro === filter);
  const collapsed = filter === "all" && !showAll;
  const shown = collapsed ? PREVIEW_COUNT : matching.length;

  // El primer trabajo ocupa dos columnas; la tarjeta de contacto completa la última fila.
  const slots = shown + 1;
  const smSpan = slots % 2 === 0 ? "sm:col-span-2" : "sm:col-span-1";
  const lgSpan = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][slots % 3];

  return (
    <section
      id="desarrollos"
      className="section scroll-mt-16 border-t-[1.5px] border-line"
    >
      <div className="shell">
        <RevealOnScroll className="max-w-2xl">
          <h2 className="title">Desarrollos reales.</h2>
          <p className="mt-4 text-base text-dim sm:text-lg">
            Sitios y plataformas online, para rubros distintos. Elegí el tuyo y
            mirá cómo lo resolvimos.
          </p>
        </RevealOnScroll>

        <dl className="mt-10 grid grid-cols-2 border-y-[1.5px] border-line sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-5 ${index % 2 === 1 ? "border-l-[1.5px] border-line pl-5 sm:pl-6" : "sm:pl-0"} ${
                index > 1 ? "border-t-[1.5px] border-line sm:border-t-0" : ""
              } ${index >= 2 ? "sm:border-l-[1.5px] sm:pl-6" : ""}`}
            >
              <dd className="font-display text-4xl font-bold tracking-[-0.03em] text-aqua sm:text-5xl">
                <CountUp to={stat.value} />
              </dd>
              <dt className="label mt-1 text-dim">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <div
          role="group"
          aria-label="Filtrar desarrollos por rubro"
          className="mt-8 flex flex-wrap gap-2"
        >
          {chips.map((chip) => {
            const isActive = filter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(chip.id)}
                className={`min-h-11 rounded-xl border-[1.5px] px-4 text-sm font-medium ${
                  isActive
                    ? "border-aqua bg-aqua text-ink"
                    : "border-line text-dim hover:border-aqua hover:text-snow"
                }`}
              >
                {chip.label} · {chip.count}
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {matching.map((work, index) => {
            const featured = index === 0;
            // Escalón: la columna del medio baja, para que las filas no queden alineadas como una tabla.
            const step = !featured && index % 3 === 0 ? "lg:mt-14" : "";
            return (
              <li
                key={work.id}
                className={`${featured ? "sm:col-span-2" : ""} ${step} ${collapsed && index >= PREVIEW_COUNT ? "hidden" : ""}`}
              >
                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${work.name} — ${rubroLabel(work.rubro)} (se abre en una pestaña nueva)`}
                  className={`group flex h-full flex-col ${featured ? "lg:flex-row lg:items-end lg:gap-8" : ""}`}
                >
                  <span
                    className={`reveal-clip block overflow-hidden rounded-md border-[1.5px] border-line bg-night transition-colors duration-300 group-hover:border-aqua group-active:border-aqua ${
                      featured ? "lg:w-[62%] lg:shrink-0" : ""
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-6 items-center gap-1.5 border-b-[1.5px] border-line px-3"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-line" />
                      <span className="h-1.5 w-1.5 rounded-full bg-line" />
                      <span className="h-1.5 w-1.5 rounded-full bg-line" />
                    </span>
                    <span className="relative block aspect-[16/10]">
                      <Image
                        src={work.image}
                        alt={`Captura de pantalla de ${work.name}`}
                        fill
                        sizes={
                          featured
                            ? "(min-width: 1024px) 620px, 90vw"
                            : "(min-width: 1024px) 330px, (min-width: 640px) 45vw, 90vw"
                        }
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </span>
                  </span>

                  <span
                    className={`flex flex-1 flex-col pt-4 ${featured ? "lg:pt-0" : ""}`}
                  >
                    <span className="label text-aqua">
                      {rubroLabel(work.rubro)}
                    </span>
                    <span
                      className={`mt-2 font-display font-bold tracking-[-0.02em] ${
                        featured ? "text-2xl sm:text-3xl" : "text-xl"
                      }`}
                    >
                      {work.name}
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-dim">
                      {work.description}
                    </span>
                    <span className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm font-semibold group-hover:text-aqua">
                      <span className="truncate">{hostOf(work.url)}</span>
                      <ArrowRightIcon className="h-4 w-4 shrink-0 -rotate-45" />
                    </span>
                  </span>
                </a>
              </li>
            );
          })}

          <li className={`${smSpan} ${lgSpan}`}>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.web)}
              className="flex h-full flex-col items-start justify-between gap-5 rounded-md border-[1.5px] border-dashed border-line p-6 hover:border-aqua"
            >
              <span>
                <span className="block font-display text-xl font-bold">
                  ¿Tu rubro no está acá?
                </span>
                <span className="mt-2 block max-w-sm text-sm leading-relaxed text-dim">
                  Si vendés, mostrás trabajos o atendés clientes, podemos hacer
                  tu web.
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
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => setShowAll(!showAll)}
              className="btn btn-secondary"
            >
              {showAll ? "Ver menos" : `Ver los ${works.length} trabajos`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
