import { works } from "@/data/projects";
import { DELIVERY_DAYS, siteConfig } from "@/data/site-config";
import { ArrowRightIcon } from "./Icons";
import MiniFlow from "./MiniFlow";
import RotatingWord from "./RotatingWord";
import SiteViewer from "./SiteViewer";
import Signal from "./Signal";
import Tilt from "./Tilt";

/** El trabajo real que abre la página estática. */
const FEATURED_ID = "barby-jeans";
const featured = works.find((work) => work.id === FEATURED_ID);

const hostOf = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Título del hero. */
export function HeroTitle({ overlay = false }: { overlay?: boolean }) {
  return (
    <h1
      className={`leading-[1.02] tracking-[-0.035em] ${
        overlay ? "text-[clamp(2.1rem,7.4vw,3.3rem)] lg:text-[clamp(2.1rem,3.7vw,3.4rem)]" : "text-[clamp(2.4rem,5.4vw,3.75rem)]"
      }`}
    >
      Tu web a medida en {DELIVERY_DAYS} días
      <span
        className={`block whitespace-nowrap ${
          overlay ? "text-[clamp(1.5rem,6.2vw,2.6rem)] lg:text-[clamp(1.5rem,2.7vw,2.6rem)]" : "text-[clamp(1.7rem,7.2vw,3.4rem)]"
        }`}
      >
        para <RotatingWord />
      </span>
    </h1>
  );
}

/** Promesa y botones. */
export function HeroBody({ overlay = false }: { overlay?: boolean }) {
  return (
    <div>
      <p className={`max-w-lg text-base leading-relaxed text-dim ${overlay ? "" : "sm:text-lg"}`}>
        <strong className="font-semibold text-snow">{siteConfig.promise}</strong> {siteConfig.subheadline}
      </p>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
        <a href="#presupuesto" className="btn btn-primary">
          Pedir presupuesto
          <ArrowRightIcon className="h-4 w-4" />
        </a>
        <a href="#desarrollos" className="btn btn-secondary">
          Ver trabajos
          <ArrowRightIcon className="h-4 w-4 rotate-90" />
        </a>
      </div>
    </div>
  );
}

/** Título, promesa y botones de la versión estática. */
export function HeroCopy() {
  return (
    <div>
      <HeroTitle />
      <div className="mt-5 sm:mt-6">
        <HeroBody />
      </div>
      <p className="mt-5 max-w-md text-sm text-dim">
        Landing, web con carrito a WhatsApp o tienda completa. Te respondemos por WhatsApp.
      </p>
      <div className="mt-10">
        <MiniFlow />
      </div>
    </div>
  );
}

/** Versión estática del hero (sin WebGL o con movimiento reducido): un trabajo real en una notebook. */
export default function Hero() {
  return (
    <section id="inicio" className="section relative isolate scroll-mt-16 overflow-clip border-t-[1.5px] border-line">
      <Signal orbit count={6} rotate={160} className="-bottom-80 -right-64 h-[58rem] w-[58rem]" />
      <div className="shell grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
        <HeroCopy />

        {featured && (
          <figure>
            <Tilt>
              <SiteViewer id={featured.id} name={featured.name} image={featured.image} priority />
            </Tilt>
            <figcaption className="mx-auto mt-6 flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <p className="max-w-sm text-sm leading-relaxed text-dim">
                <span className="label block text-aqua">Trabajo real · online hoy</span>
                <span className="mt-2 block font-display text-xl font-bold tracking-[-0.02em] text-snow">
                  {featured.name}
                </span>
                <span className="mt-1 block">{featured.description}</span>
              </p>
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold hover:text-aqua"
              >
                {hostOf(featured.url)}
                <ArrowRightIcon className="h-4 w-4 -rotate-45" />
              </a>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
