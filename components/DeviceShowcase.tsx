"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRightIcon } from "./Icons";

export type ShowcaseSite = { id: string; name: string; url: string; image: string };

/** Capturas reales de webs entregadas dentro de una notebook y un celular. */
export default function DeviceShowcase({ sites }: { sites: ShowcaseSite[] }) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const site = sites[index];

  useEffect(() => {
    if (shouldReduceMotion || paused) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % sites.length), 4200);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, paused, sites.length]);

  const go = (step: number) => setIndex((current) => (current + step + sites.length) % sites.length);

  const fade = {
    initial: shouldReduceMotion ? false : ({ opacity: 0 } as const),
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.45 },
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative mx-auto max-w-xl">
        <div className="hidden sm:block sm:pr-16">
          <div className="laptop-screen">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-md bg-night">
              <AnimatePresence initial={false}>
                <motion.div key={site.id} className="absolute inset-0" {...fade}>
                  <Image
                    src={site.image}
                    alt={`Web de ${site.name} en computadora`}
                    fill
                    sizes="(min-width: 1024px) 480px, 80vw"
                    className="object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="laptop-base" />
        </div>

        <div className="parallax-y phone mx-auto w-[220px] sm:absolute sm:-bottom-8 sm:right-0 sm:w-[150px]">
          <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[27px] bg-night">
            <AnimatePresence initial={false}>
              <motion.div key={site.id} className="absolute inset-0" {...fade}>
                <Image
                  src={`/screenshots/mobile/${site.id}.webp`}
                  alt={`Web de ${site.name} en celular`}
                  fill
                  sizes="220px"
                  className="object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-xl items-center justify-between gap-3 sm:mt-14">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Web anterior"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-line hover:border-aqua"
        >
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
        </button>

        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 min-w-0 flex-col items-center justify-center text-center hover:text-aqua"
        >
          <span className="label text-dim">
            {index + 1} de {sites.length} · Ver en vivo
          </span>
          <span className="mt-1 max-w-full truncate text-sm font-semibold">{site.name}</span>
        </a>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Web siguiente"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-line hover:border-aqua"
        >
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
