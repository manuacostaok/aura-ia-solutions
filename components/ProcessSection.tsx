import { processSteps } from "@/data/content";
import Geometry from "./Geometry";
import WaveRings from "./WaveRings";
import { DELIVERY_PHRASE } from "@/data/site-config";
import ProcessStory from "./ProcessStory";
import RevealOnScroll from "./RevealOnScroll";
import Signal from "./Signal";

const TAGS: Record<string, string> = {
  elegimos: "Elegimos",
  contenido: "Contenido",
  diseno: "Diseño",
  cambios: "Cambios",
  online: "Online",
};

export default function ProcessSection() {
  return (
    <section id="proceso" className="on-paper section relative isolate scroll-mt-16 overflow-clip wave wave-paper text-ink">
      <WaveRings />
      <Geometry kind="seed" tone="paper" className="-left-28 bottom-16 w-[26rem]" />
      <Signal tone="paper" count={5} rotate={20} className="-right-72 -top-48 h-[48rem] w-[48rem]" />
      <div className="shell">
        <RevealOnScroll className="max-w-2xl">
          <h2 className="title">Tu web en {DELIVERY_PHRASE} y sin estrés.</h2>
          <p className="mt-5 text-base leading-relaxed text-ink-2 sm:text-lg">
            Nos ocupamos del diseño y de la puesta online. Vos contanos de tu negocio y mandanos tus fotos.
          </p>
        </RevealOnScroll>

        <div className="mt-12 lg:mt-16">
          <ProcessStory
            steps={processSteps.map((step) => ({
              id: step.id,
              label: TAGS[step.id] ?? step.title,
              title: step.title,
              description: step.description,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
