"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { realCaseIds, works } from "@/data/projects";
import Aurora from "./Aurora";
import Hero, { HeroCopy } from "./Hero";
import { ArrowRightIcon } from "./Icons";
import Intro, { IntroText } from "./Intro";
import { LogoMark } from "./Logo";
import type { OrbitScene, OrbitSite } from "./orbitScene";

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

let capability: boolean | undefined;
const subscribeNothing = () => () => {};

/** Sin WebGL, o con movimiento reducido, queda la presentación estática. Se calcula una sola vez. */
function detectCapability() {
  if (capability === undefined) capability = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && canUseWebGL();
  return capability;
}

function canUseWebGL() {
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Presentación inmersiva: el logo de Aura en 3D y, al bajar, las webs reales que hicimos orbitando sobre sus anillos
 * (se arrastran, se tocan) hasta que la cámara entra en una. Sin WebGL o con movimiento reducido se muestra la versión
 * estática de siempre (Intro + Hero).
 */
export default function OrbitHero() {
  const capable = useSyncExternalStore(subscribeNothing, detectCapability, () => true);
  const [failed, setFailed] = useState(false);
  const mode: Mode = capable && !failed ? "3d" : "static";
  const [active, setActive] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const diveRef = useRef<HTMLDivElement>(null);
  const placeholderRef = useRef<HTMLSpanElement>(null);
  const auroraRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<OrbitScene | null>(null);
  const diveSite = useRef(0);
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
    let lastActive: number | null = null;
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
          setLayer(diveRef.current, smooth(0.9, 0.97, p), (1 - smooth(0.9, 0.97, p)) * 30);

          if (auroraRef.current) auroraRef.current.style.opacity = (1 - smooth(0.05, 0.3, p) * 0.7).toFixed(3);
          if (railRef.current) railRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
          if (hintRef.current) hintRef.current.style.opacity = (smooth(0.22, 0.3, p) * (1 - smooth(0.6, 0.68, p))).toFixed(3);

          if (state.dive !== lastDive) {
            lastDive = state.dive;
            diveSite.current = state.dive;
            setDiveIndex(state.dive);
          }

          const showLabel = p > 0.2 && p < 0.7 ? state.active : null;
          if (showLabel !== lastActive) {
            lastActive = showLabel;
            setActive(showLabel);
          }
          if (labelRef.current && showLabel !== null) {
            labelRef.current.style.transform = `translate3d(${state.labelX.toFixed(1)}px, ${state.labelY.toFixed(1)}px, 0) translate(-50%, 10px)`;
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

  const activeSite = active !== null ? SITES[active] : null;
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

        {/* 2 · Promesa, con las webs orbitando */}
        <div
          ref={copyRef}
          className="pointer-events-none absolute inset-0 flex items-start pt-24 opacity-0 will-change-transform lg:items-center lg:pt-0"
        >
          <div className="shell">
            <div className="pointer-events-auto max-w-xl lg:max-w-[min(36rem,44%)]">
              <HeroCopy overlay />
            </div>
          </div>
        </div>

        {/* 3 · La cámara entra a una web */}
        <div
          ref={diveRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end opacity-0 will-change-transform"
        >
          <div className="shell w-full pb-8 sm:pb-12">
            <div className="flex flex-col gap-4 border-t-[1.5px] border-aqua pt-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-sm leading-relaxed text-dim">
                <span className="label block text-aqua">Trabajo real · online hoy</span>
                <span className="mt-2 block font-display text-2xl font-bold tracking-[-0.02em] text-snow sm:text-3xl">
                  {diveTarget.name}
                </span>
                <span className="mt-1 block">Esto lo hicimos nosotros. Ahora imaginá tu negocio acá adentro.</span>
              </p>
              <div className="pointer-events-auto flex flex-col gap-3 sm:flex-row">
                <a href={diveTarget.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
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

        {/* Etiqueta de la web señalada (mouse) o tocada (celular) */}
        <div ref={labelRef} className="pointer-events-none absolute left-0 top-0 z-10">
          {activeSite && (
            <a
              href={activeSite.url}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={() => sceneRef.current && (sceneRef.current.state.labelHover = true)}
              onPointerLeave={() => sceneRef.current && (sceneRef.current.state.labelHover = false)}
              className="pointer-events-auto flex min-h-11 items-center gap-3 border-[1.5px] border-aqua bg-night px-4 py-2 text-left hover:bg-surface"
            >
              <span>
                <span className="label block text-aqua">{hostOf(activeSite.url)}</span>
                <span className="block font-display text-base font-bold tracking-[-0.02em] text-snow">{activeSite.name}</span>
              </span>
              <ArrowRightIcon className="h-4 w-4 -rotate-45 text-aqua" />
            </a>
          )}
        </div>

        <p
          ref={hintRef}
          aria-hidden="true"
          className="label pointer-events-none absolute inset-x-0 bottom-3 hidden text-center text-dim opacity-0 sm:block"
        >
          Arrastrá para girar
        </p>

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
