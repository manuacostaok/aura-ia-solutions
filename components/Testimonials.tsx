import { testimonials, type Testimonial } from "@/data/testimonials";
import { INSTAGRAM_URL } from "@/data/site-config";
import { ArrowRightIcon } from "./Icons";
import RevealOnScroll from "./RevealOnScroll";
import ScrollWords from "./ScrollWords";

function Stars() {
  return (
    <span role="img" aria-label="5 de 5 estrellas" className="flex gap-1 text-aqua">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M10 1.6l2.5 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8 4.8 17.8 6 11.9 1.5 7.8l6-.7z" />
        </svg>
      ))}
    </span>
  );
}

function Author({ item }: { item: Testimonial }) {
  return (
    <figcaption className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <p className="font-display text-lg font-bold tracking-[-0.01em]">{item.business}</p>
        <p className="mt-0.5 text-sm text-dim">{item.field}</p>
      </div>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="label inline-flex items-center gap-1.5 text-aqua underline-offset-4 hover:underline"
      >
        {item.site}
        <ArrowRightIcon className="h-3.5 w-3.5 -rotate-45" />
      </a>
    </figcaption>
  );
}

/** Reseñas reales de clientes (ver data/testimonials.ts): una grande y el resto en columnas, separadas por líneas. */
export default function Testimonials() {
  const [featured, ...rest] = testimonials;

  return (
    <section id="resenas" className="section relative isolate scroll-mt-16 overflow-clip border-t-[1.5px] border-line">
      <div className="shell">
        <RevealOnScroll className="max-w-3xl">
          <p className="label text-aqua">Reseñas reales</p>
          <h2 className="title mt-3">Lo dicen quienes ya tienen su web.</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-dim sm:text-lg">
            Textos de clientes, tal como nos los mandaron. Los publicamos en las historias de nuestro{" "}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-snow underline decoration-aqua decoration-2 underline-offset-4"
            >
              Instagram
            </a>
            .
          </p>
        </RevealOnScroll>

        <figure className="mt-14 grid grid-cols-1 gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)]">
          <div className="flex items-start gap-5 lg:sticky lg:top-28 lg:flex-col lg:gap-6 lg:self-start">
            <span aria-hidden="true" className="font-display text-[5.5rem] font-bold leading-[0.7] text-aqua lg:text-[9rem]">
              “
            </span>
            <Stars />
          </div>
          <blockquote>
            <ScrollWords
              className="font-display text-[clamp(1.25rem,2.1vw,1.7rem)] font-medium leading-[1.3] tracking-[-0.02em] text-snow"
              text={featured.quote}
            />
            <Author item={featured} />
          </blockquote>
        </figure>

        <ul className="mt-16 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
          {rest.map((item) => (
            <li key={item.id} className="border-t-[1.5px] border-line pt-6">
              <RevealOnScroll>
                <figure>
                  <Stars />
                  <blockquote className="mt-5 text-base leading-relaxed text-snow sm:text-[1.0625rem]">
                    <p>{item.quote}</p>
                  </blockquote>
                  <Author item={item} />
                </figure>
              </RevealOnScroll>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
