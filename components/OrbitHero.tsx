"use client";

import { useEffect, useRef, useState } from "react";
import { realCaseIds, works } from "@/data/projects";
import Aurora from "./Aurora";
import Hero, { HeroBody, HeroTitle } from "./Hero";
import { ArrowRightIcon } from "./Icons";
import Intro, { IntroText } from "./Intro";
import { LogoMark } from "./Logo";
import type { OrbitScene, OrbitSite } from "./orbitScene";
import { useWebGL } from "./webgl";

const SITES: OrbitSite[] = realCaseIds.flatMap((id) => {
  const work = works.find((item) => item.id === id);
  return work ? [{ id: work.id, name: work.name, url: work.url, image: work.image }] : [];
});

const hostOf = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

type Mode = "3d" | "static";

/**
 * Presentación inmersiva: el logo de Aura en 3D y, al bajar, las webs reales que hicimos girando como un carrusel sobre
 * sus anillos (se arrastran, se tocan) hasta que una queda de frente y sube una franja aqua con su nombre. Sin WebGL o con movimiento reducido se muestra la versión
 * estática de siempre (Intro + Hero).
 */
export default function OrbitHero() {
  const capable = useWebGL();
  const [failed, setFailed] = useState(false);
  const mode: Mode = capable && !failed ? "3d" : "static";
  const [front, setFront] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const placeholderRef = useRef<HTMLSpanElement>(null);
  const auroraRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<OrbitScene | null>(null);
  const [diveIndex, setDiveIndex] = useState(0);

  useEffect(() => {
    if (mode !== "3d") return;
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!section || !stage || !canvas) return;

    let disposed = false;
    let raf = 0;
    let visible = true;
    let lastFront = 0;
    let lastDive = 0;
    let observer: IntersectionObserver | undefined;
    let resizer: ResizeObserver | undefined;

    const small = window.matchMedia("(max-width: 767px)").matches;

    const setLayer = (el: HTMLElement | null, opacity: number, shift: number) => {
      if (!el) return;
      el.style.opacity = opacity.toFixed(3);
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      const hidden = opacity < 0.2;
      if (el.inert !== hidden) el.inert = hidden;
    };

    import("./orbitScene")
      .then(({ createOrbitScene }) => {
        if (disposed) return;
        let scene: OrbitScene;
        try {
          scene = createOrbitScene(canvas, SITES, { small });
        } catch {
          setFailed(true);
          return;
        }
        sceneRef.current = scene;

        const measure = () => scene.resize(stage.clientWidth, stage.clientHeight);
        measure();
        resizer = new ResizeObserver(measure);
        resizer.observe(stage);

        observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { rootMargin: "100px" });
        observer.observe(section);

        let placeholderGone = false;

        const tick = (ms: number) => {
          raf = requestAnimationFrame(tick);
          if (!visible || document.hidden) return;

          const rect = section.getBoundingClientRect();
          const span = Math.max(1, rect.height - stage.clientHeight);
          const p = clamp01(-rect.top / span);

          scene.frame(ms / 1000, p);
          const state = scene.state;

          if (state.ready && !placeholderGone) {
            placeholderGone = true;
            if (placeholderRef.current) placeholderRef.current.style.opacity = "0";
          }

          setLayer(introRef.current, 1 - smooth(0.03, 0.13, p), -smooth(0.03, 0.13, p) * 40);
          setLayer(copyRef.current, smooth(0.13, 0.26, p) * (1 - smooth(0.62, 0.74, p)), (1 - smooth(0.13, 0.26, p)) * 40);
          // La franja aqua sube desde abajo y se pega a la tira aqua que sigue.
          const band = bandRef.current;
          if (band) {
            const t = smooth(0.8, 0.95, p);
            band.style.transform = `translate3d(0, ${((1 - t) * 100).toFixed(2)}%, 0)`;
            const hidden = t < 0.2;
            if (band.inert !== hidden) band.inert = hidden;
          }

          if (auroraRef.current) auroraRef.current.style.opacity = (1 - smooth(0.05, 0.3, p) * 0.7).toFixed(3);
          if (railRef.current) railRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
          if (captionRef.current) {
            const o = smooth(0.24, 0.32, p) * (1 - smooth(0.7, 0.78, p));
            captionRef.current.style.opacity = o.toFixed(3);
            captionRef.current.inert = o < 0.2;
          }

          if (state.dive !== lastDive) {
            lastDive = state.dive;
            setDiveIndex(state.dive);
          }

          if (state.front !== lastFront) {
            lastFront = state.front;
            setFront(state.front);
          }
        };
        raf = requestAnimationFrame(tick);
      })
      .catch(() => !disposed && setFailed(true));

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer?.disconnect();
      resizer?.disconnect();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [mode]);

  if (mode === "static") {
    return (
      <>
        <Intro />
        <Hero />
      </>
    );
  }

  const frontSite = SITES[front] ?? SITES[0];
  const diveTarget = SITES[diveIndex] ?? SITES[0];

  return (
    <section ref={sectionRef} id="top" className="relative h-[400svh] sm:h-[430svh]">
      {/* Ancla para "Bajá": cae donde ya se ven las webs orbitando */}
      <span id="inicio" aria-hidden="true" className="absolute left-0 w-px" style={{ top: "120svh" }} />

      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-clip bg-night">
        <div ref={auroraRef} className="absolute inset-0" aria-hidden="true">
          <Aurora intro className="inset-x-0 top-0 h-[24rem] sm:h-[32rem]" />
        </div>

        {/* Isotipo mientras carga el 3D, para que la primera pantalla nunca quede vacía */}
        <span
          ref={placeholderRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[27%] block h-[26svh] w-[26svh] -translate-x-1/2 -translate-y-1/2 text-aqua transition-opacity duration-500"
        >
          <LogoMark animated className="h-full w-full" />
        </span>

        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full" />

        {/* 1 · Presentación */}
        <div
          ref={introRef}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end px-6 pb-[max(2.5rem,6svh)] text-center will-change-transform"
        >
          <IntroText />
        </div>

        {/* 2 · Promesa arriba, con el carrusel de webs abajo */}
        <div ref={copyRef} className="pointer-events-none absolute inset-x-0 top-0 pt-24 opacity-0 will-change-transform lg:pt-28">
          <div className="shell">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
              <div className="pointer-events-auto">
                <HeroTitle overlay />
              </div>
              <div className="pointer-events-auto">
                <HeroBody overlay />
              </div>
            </div>
          </div>
        </div>

        {/* 3 · Franja aqua: sube desde abajo con la web elegida y se une a la tira aqua de la sección siguiente */}
        <div
          ref={bandRef}
          inert
          style={{ transform: "translate3d(0, 100%, 0)" }}
          className="on-paper absolute inset-x-0 bottom-0 bg-aqua text-ink will-change-transform"
        >
          <div className="shell py-6 sm:py-8">
            <div className="flex items-center justify-between gap-4">
              <span className="label">Trabajo real · online hoy</span>
              <span aria-hidden="true" className="label hidden opacity-70 sm:block">
                Aqua Splash · 87CED2
              </span>
            </div>
            <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <p className="max-w-lg text-sm leading-relaxed sm:text-base">
                <span className="block font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{diveTarget.name}</span>
                <span className="mt-1 block">Esto lo hicimos nosotros. Ahora imaginá tu negocio acá adentro.</span>
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={diveTarget.url} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                  Ver {hostOf(diveTarget.url)}
                  <ArrowRightIcon className="h-4 w-4 -rotate-45" />
                </a>
                <a href="#desarrollos" className="btn btn-secondary">
                  Ver todos los trabajos
                  <ArrowRightIcon className="h-4 w-4 rotate-90" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* La web que está adelante del carrusel */}
        <div ref={captionRef} className="pointer-events-none absolute inset-x-0 bottom-0 opacity-0">
          <div className="shell flex flex-col items-center gap-1 pb-5 text-center sm:pb-7">
            <a
              href={frontSite.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex min-h-11 items-center gap-3 px-3 hover:text-aqua"
            >
              <span className="font-display text-xl font-bold tracking-[-0.02em] text-snow sm:text-2xl">{frontSite.name}</span>
              <span className="label text-aqua">{hostOf(frontSite.url)}</span>
              <ArrowRightIcon className="h-4 w-4 -rotate-45 text-aqua" />
            </a>
            <p className="label text-dim">Arrastrá para girar · tocá una web para traerla</p>
          </div>
        </div>

        {/* Progreso de la presentación */}
        <span aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 hidden h-28 w-px -translate-y-1/2 bg-line sm:block">
          <span ref={railRef} className="block h-full origin-top scale-y-0 bg-aqua" />
        </span>

        {/* Alternativa para lectores de pantalla y teclado: las mismas webs como lista de links */}
        <ul className="sr-only">
          {SITES.map((site) => (
            <li key={site.id}>
              <a href={site.url} target="_blank" rel="noopener noreferrer">
                {site.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
