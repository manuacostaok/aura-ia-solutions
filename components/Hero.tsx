import { realCaseIds, works } from "@/data/projects";
import { DELIVERY_DAYS, siteConfig } from "@/data/site-config";
import DeviceShowcase from "./DeviceShowcase";
import { ArrowRightIcon } from "./Icons";
import MiniFlow from "./MiniFlow";
import RotatingWord from "./RotatingWord";
import Signal from "./Signal";

const sites = realCaseIds.flatMap((id) => {
  const work = works.find((item) => item.id === id);
  return work ? [{ id: work.id, name: work.name, image: work.image, url: work.url }] : [];
});

export default function Hero() {
  return (
    <section id="inicio" className="section relative isolate scroll-mt-16 overflow-clip border-t-[1.5px] border-line">
      <Signal count={6} rotate={160} className="-bottom-80 -right-64 h-[58rem] w-[58rem]" />
      <div className="shell grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <h1 className="text-[clamp(2.4rem,5.4vw,3.75rem)] leading-[1.02] tracking-[-0.035em]">
            Tu web a medida en {DELIVERY_DAYS} días
            <span className="block whitespace-nowrap text-[clamp(1.7rem,7.2vw,3.4rem)]">
              para <RotatingWord />
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-dim sm:text-lg">
            <strong className="font-semibold text-snow">{siteConfig.promise}</strong> {siteConfig.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#presupuesto" className="btn btn-primary">
              Pedir presupuesto
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a href="#desarrollos" className="btn btn-secondary">
              Ver trabajos
              <ArrowRightIcon className="h-4 w-4 rotate-90" />
            </a>
          </div>

          <p className="mt-5 max-w-md text-sm text-dim">
            Landing, web con carrito a WhatsApp o tienda completa. Te respondemos por WhatsApp.
          </p>

          <div className="mt-10">
            <MiniFlow />
          </div>
        </div>

        <DeviceShowcase sites={sites} />
      </div>
    </section>
  );
}
