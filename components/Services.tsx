"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { findShowcase, type Showcase } from "@/data/projects";
import { primaryServices } from "@/data/services";
import { ArrowRightIcon, iconByKey } from "./Icons";
import RevealOnScroll from "./RevealOnScroll";
import Tilt from "./Tilt";
import Geometry from "./Geometry";
import Signal from "./Signal";

function Laptop({ showcase }: { showcase: Showcase }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <div className="lid-stage px-[4%]">
      <div className="laptop-screen lid">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-md bg-night">
          <AnimatePresence initial={false}>
            <motion.div
              key={showcase.id}
              className="absolute inset-0"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Image
                src={showcase.image}
                alt={`Captura de pantalla de ${showcase.name}`}
                fill
                sizes="(min-width: 1024px) 520px, 90vw"
                className="object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="laptop-base" />
    </div>
  );
}

function LiveLink({ showcase }: { showcase: Showcase }) {
  return (
    <a
      href={showcase.url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-aqua"
    >
      Ver {showcase.name} en vivo
      <ArrowRightIcon className="h-4 w-4 -rotate-45" />
    </a>
  );
}

export default function Services() {
  const [activeId, setActiveId] = useState(primaryServices[0].id);
  const active = primaryServices.find((service) => service.id === activeId) ?? primaryServices[0];
  const activeShowcase = findShowcase(active.exampleId);

  return (
    <section id="servicios" className="section relative isolate scroll-mt-16 overflow-clip border-t-[1.5px] border-line">
      <Geometry kind="flower" className="-right-52 -top-36 w-[38rem]" />
      <Signal count={5} rotate={250} className="-bottom-72 -left-72 h-[50rem] w-[50rem]" />
      <div className="shell">
        <RevealOnScroll className="max-w-2xl">
          <h2 className="title">Elegí la web que tu negocio necesita.</h2>
          <p className="mt-4 text-base text-dim sm:text-lg">
            Tres formatos, según cómo vendés. Tocá uno para ver un trabajo real.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:items-start lg:gap-14">
          <ul className="space-y-3">
            {primaryServices.map((service) => {
              const Icon = iconByKey[service.icon];
              const isActive = service.id === activeId;
              const showcase = findShowcase(service.exampleId);

              return (
                <li
                  key={service.id}
                  className={`flip-3d rounded-[22px] border-[1.5px] transition-colors ${
                    isActive ? "border-aqua bg-surface" : "border-line"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveId(service.id)}
                    onMouseEnter={() => setActiveId(service.id)}
                    onFocus={() => setActiveId(service.id)}
                    className="flex w-full items-start gap-4 rounded-[22px] p-5 text-left sm:p-6"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] ${
                        isActive ? "border-aqua bg-aqua text-ink" : "border-line text-dim"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-xl font-bold tracking-[-0.02em]">{service.title}</span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-dim">{service.solution}</span>
                    </span>
                  </button>

                  <div className={`grid transition-[grid-template-rows] duration-300 ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className={`overflow-hidden ${isActive ? "" : "invisible"}`}>
                      <div className="space-y-4 px-5 pb-5 sm:px-6 sm:pb-6">
                        <dl className="grid grid-cols-1 gap-4 border-t-[1.5px] border-line pt-4 sm:grid-cols-2">
                          <div>
                            <dt className="label text-dim">Problema</dt>
                            <dd className="mt-1.5 text-sm leading-relaxed text-dim">{service.problem}</dd>
                          </div>
                          <div>
                            <dt className="label text-aqua">Resultado</dt>
                            <dd className="mt-1.5 text-sm leading-relaxed">{service.result}</dd>
                          </div>
                        </dl>
                        <ul className="flex flex-wrap gap-2">
                          {service.rubros.map((rubro) => (
                            <li key={rubro} className="rounded-xl border-[1.5px] border-line px-3 py-1.5 text-xs text-dim">
                              {rubro}
                            </li>
                          ))}
                        </ul>

                        {/* En celular la captura va dentro de la tarjeta para no obligar a subir. */}
                        {showcase && (
                          <div className="pt-2 lg:hidden">
                            <Laptop showcase={showcase} />
                            <LiveLink showcase={showcase} />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {activeShowcase && (
            <div className="hidden lg:sticky lg:top-24 lg:block">
              <Tilt>
                <Laptop showcase={activeShowcase} />
              </Tilt>
              <LiveLink showcase={activeShowcase} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
