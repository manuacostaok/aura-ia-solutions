import type { CSSProperties } from "react";
import { ArrowRightIcon } from "./Icons";
import { LogoMark, Wordmark } from "./Logo";
import Aurora from "./Aurora";
import Signal, { signalExtent } from "./Signal";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

const SIGNAL_RINGS = 16;
// Tamaño de la señal relativo al isotipo (560 unidades de ancho), para que los anillos coincidan con los del logo.
const SIGNAL_SIZE = `${((2 * signalExtent(SIGNAL_RINGS)) / 560) * 100}%`;

/** Primera pantalla: presentación sobria. El contacto aparece recién al bajar. */
export default function Intro() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-clip px-6 pb-24 pt-16 text-center">
      <Aurora intro className="inset-x-0 top-0 h-[24rem] sm:h-[32rem]" />
      <div role="img" aria-label="Aura Soft Solutions" className="flex flex-col items-center text-aqua">
        <span className="relative block h-40 w-40 sm:h-52 sm:w-52">
          <Signal
            intro
            orbit
            count={SIGNAL_RINGS}
            size={SIGNAL_SIZE}
            className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          />
          <LogoMark animated className="relative h-full w-full" />
        </span>
        <span className="intro-in mt-6 block" style={delay(1.7)}>
          <Wordmark className="h-9 w-auto sm:h-11" />
        </span>
      </div>

      <p className="label intro-in mt-5 text-dim" style={delay(2)}>
        Web · Panel · Agentes
      </p>

      <p
        className="intro-in mt-12 max-w-3xl font-display text-[clamp(1.9rem,5.6vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em]"
        style={delay(2.3)}
      >
        ¿Cuántos clientes perdiste por responder <span className="text-aqua">tarde</span>?
      </p>
      <p className="intro-in mt-5 max-w-xl text-base leading-relaxed text-dim sm:text-lg" style={delay(2.55)}>
        Webs con panel propio, agentes de WhatsApp y sistemas a medida para que tu negocio responda aunque no estés
        mirando.
      </p>

      <a
        href="#inicio"
        className="label intro-in mt-10 flex min-h-11 items-center gap-2 px-3 text-snow hover:text-aqua"
        style={delay(2.8)}
      >
        Bajá
        <ArrowRightIcon className="h-4 w-4 rotate-90" />
      </a>
    </section>
  );
}
