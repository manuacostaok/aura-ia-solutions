import { INSTAGRAM_URL, PRICE_FROM } from "@/data/site-config";
import { isMailEnabled } from "@/lib/mail";
import { ArrowRightIcon, InstagramIcon } from "./Icons";
import QuoteForm from "./QuoteForm";
import RevealOnScroll from "./RevealOnScroll";
import Signal from "./Signal";
import WaveRings from "./WaveRings";

export default function IdeaCTA() {
  const emailEnabled = isMailEnabled();

  return (
    <section id="presupuesto" className="on-paper section relative isolate scroll-mt-16 overflow-clip wave wave-aqua text-ink">
      <WaveRings />
      <Signal tone="aqua" count={5} rotate={80} className="-left-80 -top-40 h-[50rem] w-[50rem]" />
      <span id="contacto" className="absolute left-0 top-0" aria-hidden="true" />
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:items-start lg:gap-16">
        <RevealOnScroll>
          <h2 className="font-display text-[clamp(2.4rem,5vw,var(--step-5))] font-bold leading-[1] tracking-[-0.04em]">
            Contanos qué tenés en mente y lo hacemos con aura.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">
            Respondé cuatro preguntas cortas y te escribimos {emailEnabled ? "por mail" : "por WhatsApp"} con info y presupuesto. Webs desde {PRICE_FROM}, y pagás 50% al confirmar y 50% al entregar.
          </p>
          <a href="/formulario" className="btn btn-ink mt-8 flex w-fit">
            Pedí tu web
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          {INSTAGRAM_URL && (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex min-h-11 w-fit items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
            >
              <InstagramIcon className="h-5 w-5" />
              Mirá nuestro Instagram
            </a>
          )}
        </RevealOnScroll>

        <div className="rise-3d-r rounded-md bg-night p-5 text-snow sm:p-8">
          <QuoteForm emailEnabled={emailEnabled} />
        </div>
      </div>
    </section>
  );
}
