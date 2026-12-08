import { INSTAGRAM_URL } from "@/data/site-config";
import { ArrowRightIcon, InstagramIcon } from "./Icons";
import QuoteForm from "./QuoteForm";
import RevealOnScroll from "./RevealOnScroll";

export default function IdeaCTA() {
  return (
    <section id="presupuesto" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
      <span id="contacto" className="absolute -top-20" aria-hidden="true" />
      <RevealOnScroll>
        <div className="glow-border relative overflow-hidden rounded-3xl border border-border-strong bg-background-elevated/60 px-6 py-12 sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet/30 to-blue/30 blur-[100px]"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Último paso</span>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
                Contanos qué tenés en mente
                <span className="text-gradient-brand"> y lo hacemos con aura.</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
                Respondé cuatro preguntas cortas y te escribimos por WhatsApp con info y presupuesto.
              </p>
              <a
                href="/formulario"
                className="mt-8 flex w-fit items-center gap-2 rounded-full border border-border-strong bg-background/50 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-violet/60"
              >
                Pedí tu web
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              {INSTAGRAM_URL && (
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-violet"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Mirá nuestro Instagram
                </a>
              )}
            </div>

            <QuoteForm />
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
