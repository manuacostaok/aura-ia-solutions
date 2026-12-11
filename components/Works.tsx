"use client";

import Image from "next/image";
import { useState } from "react";
import { projects, realCaseIds, rubroLabel, works } from "@/data/projects";
import { DELIVERY_DAYS, DELIVERY_PHRASE, getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/data/site-config";
import CountUp from "./CountUp";
import Geometry from "./Geometry";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";
import RevealOnScroll from "./RevealOnScroll";
import SiteViewer from "./SiteViewer";
import Tilt from "./Tilt";

const hostOf = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Total aproximado de webs y demos hechas (proyectos en Vercel, sin duplicados, propuestas ni plataformas). Actualizar a mano. */
const WEBS_MADE = 150;

const platformCount = projects.filter((project) => project.enabled && project.featured).length;

const stats = [
  { value: WEBS_MADE, prefix: "+", label: "Webs y demos hechas", spoken: `Más de ${WEBS_MADE} webs y demos hechas` },
  { value: new Set(works.map((work) => work.rubro)).size, label: "Rubros distintos" },
  { value: platformCount, label: "Plataformas propias" },
  { value: DELIVERY_DAYS, prefix: "<", label: "Días de entrega", spoken: `Entrega en ${DELIVERY_PHRASE}` },
];

const cases = realCaseIds.flatMap((id) => {
  const work = works.find((item) => item.id === id);
  return work ? [work] : [];
});

const library = works.filter((work) => !realCaseIds.includes(work.id));

function Detail({ work }: { work: (typeof cases)[number] }) {
  return (
    <div key={work.id} className="intro-in">
      <Tilt>
        <SiteViewer id={work.id} name={work.name} image={work.image} />
      </Tilt>
      <div className="mx-auto mt-5 flex max-w-2xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <p className="max-w-md text-base leading-relaxed text-dim">{work.description}</p>
        <a
          href={work.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver ${work.name} en vivo (se abre en una pestaña nueva)`}
          className="btn btn-primary shrink-0"
        >
          {hostOf(work.url)}
          <ArrowRightIcon className="h-4 w-4 -rotate-45" />
        </a>
      </div>
    </div>
  );
}

export default function Works() {
  const [activeId, setActiveId] = useState(cases[0].id);
  const active = cases.find((work) => work.id === activeId) ?? cases[0];

  return (
    <section id="desarrollos" className="section relative isolate scroll-mt-16 overflow-clip">
      <Geometry kind="spiral" className="-right-32 top-6 w-[50rem]" />
      <div className="shell">
        <RevealOnScroll className="max-w-2xl">
          <h2 className="title">Desarrollos reales.</h2>
          <p className="mt-4 text-base text-dim sm:text-lg">
            Webs que ya están online. Elegí una y recorrela como la ve un cliente, en la compu y en el celular.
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
                <CountUp to={stat.value} prefix={stat.prefix} />
                {stat.spoken ? <span className="sr-only">{stat.spoken}</span> : null}
              </dd>
              <dt className="label mt-1 text-dim">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <h3 className="mt-14 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Algunos de nuestros casos reales</h3>

        <div className="mt-6 grid grid-cols-1 gap-x-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)]">
          <ul aria-label="Algunos de nuestros casos reales">
            {cases.map((work) => {
              const isActive = work.id === active.id;
              return (
                <li key={work.id} className="border-t-[1.5px] border-line last:border-b-[1.5px]">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(work.id)}
                    onMouseEnter={() => setActiveId(work.id)}
                    onFocus={() => setActiveId(work.id)}
                    className={`group flex min-h-16 w-full items-center gap-3 py-4 text-left transition-colors ${
                      isActive ? "text-snow" : "text-dim hover:text-snow"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-[2px] shrink-0 bg-aqua transition-[width] duration-300 ${isActive ? "w-8" : "w-0"}`}
                    />
                    <span className="flex min-w-0 flex-col">
                      <span className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-4xl">
                        {work.name}
                      </span>
                      <span className="label mt-1.5 text-dim">{rubroLabel(work.rubro)}</span>
                    </span>
                  </button>

                  {/* En celular el detalle se abre debajo del caso elegido. */}
                  {isActive && (
                    <div className="pb-8 lg:hidden">
                      <Detail work={work} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="sticky top-24 hidden self-start lg:block">
            <Detail work={active} />
          </div>
        </div>

        <div className="mt-24">
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">También en nuestra biblioteca</h3>
          <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
            {library.map((work) => (
              <li key={work.id} className="flip-3d">
                <Tilt max={9}>
                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${work.name} — ${rubroLabel(work.rubro)} (se abre en una pestaña nueva)`}
                  className="group block"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-md border-[1.5px] border-line bg-night transition-colors group-hover:border-aqua group-active:border-aqua">
                    <Image
                      src={work.image}
                      alt={`Captura de pantalla de ${work.name}`}
                      fill
                      sizes="(min-width: 1024px) 270px, 45vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="label mt-3 block text-dim">{rubroLabel(work.rubro)}</span>
                  <span className="mt-1 block font-display text-lg font-bold tracking-[-0.02em] group-hover:text-aqua">
                    {work.name}
                  </span>
                </a>
                </Tilt>
              </li>
            ))}

            <li className="flip-3d">
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.web)}
                className="flex h-full min-h-48 flex-col items-start justify-between gap-5 rounded-md border-[1.5px] border-dashed border-line p-5 hover:border-aqua"
              >
                <span>
                  <span className="block font-display text-lg font-bold tracking-[-0.02em]">¿Tu rubro no está acá?</span>
                  <span className="mt-2 block text-sm leading-relaxed text-dim">
                    Si vendés, mostrás trabajos o atendés clientes, podemos hacer tu web.
                  </span>
                </span>
                <span className="btn btn-primary !min-h-11 max-w-full !px-4 !text-sm">
                  <WhatsAppIcon className="h-4 w-4" />
                  Escribinos
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
