import { works } from "@/data/projects";
import { DELIVERY_DAYS, siteConfig } from "@/data/site-config";
import DeviceShowcase from "./DeviceShowcase";
import { ArrowRightIcon } from "./Icons";
import RotatingWord from "./RotatingWord";

/** Casos reales: cada uno tiene captura de PC y de celular en public/screenshots. */
const REAL_IDS = [
  "barby-jeans",
  "srta-wine",
  "castelar-growshop",
  "la-viuda-grow",
  "truno-racing",
  "alma-mates",
  "kawsay-nutrientes",
  "orlux-joyas",
  "twister-seeds",
  "guapeton",
];

const sites = REAL_IDS.flatMap((id) => {
  const work = works.find((item) => item.id === id);
  return work ? [{ id: work.id, name: work.name, image: work.image, url: work.url }] : [];
});

const FLOW = ["Mensaje", "Agente", "Pedido"];

function MiniFlow() {
  return (
    <ol aria-label="Mensaje, agente, pedido" className="flex max-w-sm items-center">
      {FLOW.map((node, index) => (
        <li key={node} className={`flex items-center ${index > 0 ? "flex-1" : ""}`}>
          {index > 0 && <span aria-hidden="true" className="h-[1.5px] flex-1 bg-aqua" />}
          <span
            className={`label rounded-xl border-[1.5px] px-3 py-2.5 ${
              node === "Agente" ? "border-aqua bg-aqua text-ink" : "border-line bg-surface text-snow"
            }`}
          >
            {node}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="section scroll-mt-16 border-t-[1.5px] border-line">
      <div className="shell grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <p className="label text-dim">
            {siteConfig.brand} · {siteConfig.tagline}
          </p>

          <h1 className="mt-5 text-[clamp(2.4rem,5.4vw,3.75rem)] leading-[1.02] tracking-[-0.035em]">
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
