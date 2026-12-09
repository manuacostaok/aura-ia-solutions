import { processSteps } from "@/data/content";
import { DELIVERY_DAYS } from "@/data/site-config";
import ProcessStory from "./ProcessStory";
import RevealOnScroll from "./RevealOnScroll";

const TAGS: Record<string, string> = {
  elegimos: "Elegimos",
  contenido: "Contenido",
  diseno: "Diseño",
  cambios: "Cambios",
  online: "Online",
};

export default function ProcessSection() {
  return (
    <section id="proceso" className="on-paper section scroll-mt-16 bg-paper text-ink">
      <div className="shell">
        <RevealOnScroll className="max-w-2xl">
          <p className="label text-ink-3">Cómo trabajamos</p>
          <h2 className="title mt-4">
            Tu web en <span className="mark whitespace-nowrap">{DELIVERY_DAYS} días</span> y sin estrés.
          </h2>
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
