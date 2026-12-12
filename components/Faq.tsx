import { getPesoEstimate } from "@/data/dollar";
import { faqItems } from "@/data/faq";
import { DELIVERY_PHRASE, PRICE_FROM } from "@/data/site-config";
import { ArrowRightIcon } from "./Icons";
import RevealOnScroll from "./RevealOnScroll";

const TERMS = [
  "50% al confirmar y 50% al entregar la web",
  `Online en ${DELIVERY_PHRASE}`,
  "Rondas de cambios incluidas",
  "Para negocios de toda Argentina",
];

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 h-5 w-5 shrink-0 text-aqua" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/** Precio de entrada, forma de pago y preguntas frecuentes (data/faq.ts, también alimenta los datos para Google). */
export default async function Faq() {
  const pesos = await getPesoEstimate();

  return (
    <section id="precios" className="section relative isolate scroll-mt-16 overflow-clip border-t-[1.5px] border-line">
      <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:gap-20">
        <RevealOnScroll className="lg:sticky lg:top-28 lg:self-start">
          <p className="label text-aqua">Precio y forma de pago</p>
          <p className="mt-4 text-dim">Tu web, desde</p>
          <p className="font-display text-[clamp(3rem,7vw,5.25rem)] font-bold leading-none tracking-[-0.04em] text-snow">
            {PRICE_FROM}
          </p>
          {pesos && (
            <p className="mt-3 text-base text-dim">
              Aprox. <span className="font-semibold text-snow">{pesos.amount}</span> al dólar oficial del {pesos.date}
            </p>
          )}
          <ul className="mt-7 space-y-3.5">
            {TERMS.map((term) => (
              <li key={term} className="flex gap-3 text-base leading-snug text-snow">
                <Check />
                {term}
              </li>
            ))}
          </ul>
          <a href="#presupuesto" className="btn btn-primary mt-9">
            Pedir presupuesto
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </RevealOnScroll>

        <div>
          <h2 className="title">Lo que suele preguntar la gente.</h2>
          <div className="mt-8">
            {faqItems.map((item) => (
              <details key={item.id} className="group border-t-[1.5px] border-line last:border-b-[1.5px]">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-lg font-bold tracking-[-0.01em] text-snow marker:hidden [&::-webkit-details-marker]:hidden sm:text-xl">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="relative h-5 w-5 shrink-0 text-aqua before:absolute before:left-0 before:top-1/2 before:h-[2px] before:w-full before:-translate-y-1/2 before:bg-current after:absolute after:left-1/2 after:top-0 after:h-full after:w-[2px] after:-translate-x-1/2 after:bg-current after:transition-transform group-open:after:scale-y-0"
                  />
                </summary>
                <p className="max-w-xl pb-6 text-base leading-relaxed text-dim">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
