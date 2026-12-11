"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BUILDER_RUBROS, BUILDER_STEPS, type BuilderRubro } from "@/data/builder";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/data/site-config";
import Geometry from "./Geometry";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Etapa de armado (0 = pantalla en blanco … 4 = publicada) según cuánto se bajó de la sección. */
const stageFor = (p: number) => (p < 0.0618 ? 0 : p < 0.236 ? 1 : p < 0.382 ? 2 : p < 0.618 ? 3 : 4);

const FINAL_STAGE = 4;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

const themeOf = (rubro: BuilderRubro) =>
  ({
    "--bg": rubro.colors.bg,
    "--fg": rubro.colors.fg,
    "--soft": rubro.colors.soft,
    "--ac": rubro.colors.accent,
    "--ac-ink": rubro.colors.accentInk,
  }) as CSSProperties;

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/** La web de ejemplo. Es una ilustración: no se toca ni se lee con lector de pantalla (el texto de al lado dice lo mismo). */
function MockSite({ rubro, stage }: { rubro: BuilderRubro; stage: number }) {
  const on = (from: number) => (stage >= from ? "on" : "");
  const picked = stage >= 3 ? 2 : 0;

  return (
    <div className="mk-frame">
      <div className="mk" style={themeOf(rubro)} data-voice={rubro.voice} data-shape={rubro.shape} aria-hidden="true">
        <div className="mk-bar">
          <span className="mk-url">{rubro.domain}</span>
          <span className={`mk-live mk-b ${on(4)}`}>En línea</span>
        </div>

        <div className="mk-page">
          <header className={`mk-head mk-b ${on(1)}`}>
            <strong className="mk-brand">{rubro.brand}</strong>
            <span className="mk-links">
              <span>Inicio</span>
              <span>{rubro.listTitle}</span>
              <span>Contacto</span>
            </span>
            <span className="mk-cart">Pedido · {picked}</span>
          </header>

          <section className="mk-hero">
            <div className="mk-copy">
              <span className={`mk-kicker mk-b ${on(1)}`} style={delay(0.146)}>
                {rubro.kicker}
              </span>
              <h3 className={`mk-title mk-b ${on(1)}`} style={delay(0.236)}>
                {rubro.headline}
              </h3>
              <span className={`mk-btn mk-b ${on(1)}`} style={delay(0.382)}>
                {rubro.cta}
              </span>
            </div>
            <div className={`mk-art mk-b ${on(1)}`} style={delay(0.236)} />
          </section>

          <section className="mk-list">
            <span className={`mk-listtitle mk-b ${on(2)}`}>{rubro.listTitle}</span>
            <div className="mk-grid">
              {rubro.items.map((item, index) => (
                <div
                  key={item.name}
                  className={`mk-card mk-b ${on(2)} ${index < picked ? "sel" : ""}`}
                  style={delay([0.146, 0.236, 0.382][index])}
                >
                  <span className="mk-tile" />
                  <span className="mk-name">{item.name}</span>
                  <span className="mk-row">
                    <span className="mk-price">{item.price}</span>
                    <span className="mk-add">{index < picked ? "Listo" : "+"}</span>
                  </span>
                </div>
              ))}
            </div>
          </section>

          <div className={`mk-wa mk-b ${on(3)}`}>
            <span className="mk-sum">{stage >= 4 ? "En línea · menos de 7 días" : `${picked} productos`}</span>
            <span className="mk-wabtn">
              <span className="mk-wide">Pedir por </span>WhatsApp
            </span>
          </div>

          <div className={`mk-bubble mk-b ${on(3)}`} style={delay(0.382)}>
            <span className="mk-bubble-from">Nuevo pedido</span>
            {rubro.message}
          </div>
        </div>

      </div>
    </div>
  );
}

export default function SiteBuilder() {
  const reduced = useReducedMotion();
  const [rubroId, setRubroId] = useState(BUILDER_RUBROS[0].id);
  const [scrollStage, setScrollStage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const rubro = BUILDER_RUBROS.find((item) => item.id === rubroId) ?? BUILDER_RUBROS[0];
  const stage = reduced ? FINAL_STAGE : scrollStage;

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const pinned = stageRef.current;
    if (!section || !pinned) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const span = Math.max(1, rect.height - pinned.clientHeight);
      setScrollStage(stageFor(clamp01(-rect.top / span)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  const active = BUILDER_STEPS[Math.max(0, stage - 1)];

  return (
    <section
      ref={sectionRef}
      id="armado"
      aria-labelledby="armado-title"
      className={`relative isolate scroll-mt-16 border-t-[1.5px] border-line ${reduced ? "" : "h-[300svh] lg:h-[320svh]"}`}
    >
      <div
        ref={stageRef}
        className={`${reduced ? "py-20" : "sticky top-0 h-[100svh] overflow-clip pt-[4.5rem] lg:pt-16"} flex flex-col justify-center`}
      >
        <Geometry kind="spiral" className="-right-[16%] top-1/2 w-[36rem] -translate-y-1/2 lg:w-[58rem]" />
        <div className="shell grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:gap-12">
          <div>
            <p className="label text-aqua">Un ejemplo</p>
            <h2 id="armado-title" className="title mt-3 text-[clamp(1.75rem,5.2vw,3.25rem)]">
              Una forma de contar tu negocio.
            </h2>
            <p className="mt-4 hidden max-w-md text-base leading-relaxed text-dim lg:block">
              Cada web la pensamos distinta, según tu rubro y cómo vendés: no todas llevan este scroll ni se arman igual. Esta es una de las formas. Elegí un rubro y mirá cómo se va armando.
            </p>

            <div role="group" aria-label="Rubro de ejemplo" className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:mt-6 lg:flex-wrap lg:overflow-visible">
              {BUILDER_RUBROS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === rubroId}
                  onClick={() => setRubroId(item.id)}
                  className={`label inline-flex min-h-11 shrink-0 items-center rounded-[3px] border-[1.5px] px-4 transition-colors ${
                    item.id === rubroId ? "border-aqua bg-aqua text-ink" : "border-line text-snow hover:border-aqua"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <ol className="mt-8 hidden border-l-[1.5px] border-line pl-6 lg:block">
              {BUILDER_STEPS.map((step, index) => {
                const isActive = stage === index + 1;
                const done = stage > index + 1;
                return (
                  <li key={step.id} className="relative py-2.5">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[1.95rem] top-[1.05rem] h-3 w-3 rounded-full border-[1.5px] transition-colors duration-300 ${
                        isActive ? "border-aqua bg-aqua" : done ? "border-aqua bg-night" : "border-line bg-night"
                      }`}
                    />
                    <h3
                      className={`font-display text-lg font-bold tracking-[-0.02em] transition-colors duration-300 ${
                        isActive || done ? "text-snow" : "text-dim/60"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`grid text-sm leading-relaxed text-dim transition-[grid-template-rows,opacity] duration-300 ${
                        isActive || reduced ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">{step.text}</span>
                    </p>
                  </li>
                );
              })}
            </ol>

            <a href={getWhatsAppUrl(WHATSAPP_MESSAGES.web)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 hidden w-fit lg:inline-flex">
              Quiero la mía
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="mx-auto w-[min(100%,36svh)] lg:w-[min(100%,98svh)]">
            <MockSite rubro={rubro} stage={stage} />
            <p className="label mt-3 text-center text-[0.65rem] text-dim/70">Ejemplo ilustrativo · marcas inventadas</p>
          </div>

          {/* Celular: el paso actual va debajo de la web, sin nada que tape */}
          <div className="min-h-[5.5rem] lg:hidden">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{stage === 0 ? "Empezamos de cero" : active.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-dim">{stage === 0 ? "Bajá y mirá cómo se arma tu web." : active.text}</p>
            {stage >= FINAL_STAGE && (
              <a href={getWhatsAppUrl(WHATSAPP_MESSAGES.web)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-3 !min-h-11">
                <WhatsAppIcon className="h-4 w-4" />
                Quiero la mía
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
