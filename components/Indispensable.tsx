import { ArrowRightIcon } from "./Icons";
import RevealOnScroll from "./RevealOnScroll";
import ScrollWords from "./ScrollWords";
import Signal from "./Signal";

const WITHOUT = [
  "Te encuentran por fotos sueltas y un número de teléfono.",
  "Cada consulta empieza de cero: precios, horarios, envíos.",
  "Dependés de lo que decida una red social o una plataforma.",
];

const WITH = [
  "Ven qué hacés, tus trabajos y cómo contactarte antes de escribirte.",
  "La consulta te llega ordenada por WhatsApp.",
  "Podés aparecer cuando buscan tu rubro y tu zona en Google.",
];

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 h-5 w-5 shrink-0 text-aqua" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/** Bloque de color: el argumento central de la página, en aqua y con tipografía grande. */
export default function Indispensable() {
  return (
    <section id="indispensable" className="on-paper section relative isolate scroll-mt-16 overflow-clip bg-aqua text-ink">
      <Signal tone="aqua" count={6} rotate={200} className="-right-72 -top-24 h-[60rem] w-[60rem]" />

      <div className="shell">
        <ScrollWords
          className="max-w-6xl font-display text-[clamp(2.5rem,7.6vw,6.5rem)] font-bold leading-[1] tracking-[-0.04em]"
          text="Hoy, antes de elegirte, te buscan. Si no encuentran tu web, eligen a otro."
        />

        <RevealOnScroll className="mt-10 max-w-2xl">
          <p className="text-xl leading-relaxed text-ink-2 sm:text-2xl">
            Tener una web propia para tu negocio hoy es <strong className="font-bold text-ink">indispensable</strong>: es lo
            mínimo para que te tomen en serio y para no depender de nadie más para mostrar lo que hacés.
          </p>
        </RevealOnScroll>

        <div className="mt-16 grid grid-cols-1 items-stretch gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] md:gap-0">
          <RevealOnScroll className="md:py-10 md:pr-12">
            <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-ink-2">Sin web</h3>
            <ul className="mt-6 space-y-5">
              {WITHOUT.map((item) => (
                <li key={item} className="flex gap-3 text-lg leading-relaxed text-ink-2">
                  <span aria-hidden="true" className="mt-[0.8em] h-[2px] w-4 shrink-0 bg-ink-2" />
                  {item}
                </li>
              ))}
            </ul>
          </RevealOnScroll>

          <div className="rise-3d rounded-md bg-night p-8 text-snow sm:p-10">
            <h3 className="font-display text-3xl font-bold tracking-[-0.03em]">Con web propia</h3>
            <ul className="mt-6 space-y-5">
              {WITH.map((item) => (
                <li key={item} className="flex gap-3 text-lg leading-relaxed">
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <a href="#proceso" className="btn btn-ink mt-12">
          Mirá cómo la armamos
          <ArrowRightIcon className="h-4 w-4 rotate-90" />
        </a>
      </div>
    </section>
  );
}
