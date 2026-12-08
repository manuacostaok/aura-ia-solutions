import { INSTAGRAM_URL } from "@/data/site-config";
import { ArrowRightIcon, InstagramIcon } from "./Icons";
import QuoteForm from "./QuoteForm";
import RevealOnScroll from "./RevealOnScroll";

export default function IdeaCTA() {
  return (
    <section id="presupuesto" className="section relative scroll-mt-16 border-t-[1.5px] border-line">
      <span id="contacto" className="absolute -top-16" aria-hidden="true" />
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <RevealOnScroll>
          <p className="label text-dim">Último paso</p>
          <h2 className="title mt-4">
            Contanos qué tenés en mente y lo hacemos con <span className="text-aqua">aura</span>.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-dim sm:text-lg">
            Respondé cuatro preguntas cortas y te escribimos por WhatsApp con info y presupuesto.
          </p>
          <a href="/formulario" className="btn btn-secondary mt-8 flex w-fit">
            Pedí tu web
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          {INSTAGRAM_URL && (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex min-h-11 w-fit items-center gap-2 text-sm font-semibold hover:text-aqua"
            >
              <InstagramIcon className="h-5 w-5" />
              Mirá nuestro Instagram
            </a>
          )}
        </RevealOnScroll>

        <div className="rounded-[26px] border-[1.5px] border-line bg-surface p-5 sm:p-8">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
