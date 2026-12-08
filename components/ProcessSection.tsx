import { processSteps } from "@/data/content";
import { DELIVERY_DAYS } from "@/data/site-config";
import RevealOnScroll from "./RevealOnScroll";
import StepStack from "./StepStack";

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
      <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <RevealOnScroll className="lg:sticky lg:top-28 lg:self-start">
          <p className="label text-ink-3">Cómo trabajamos</p>
          <h2 className="title mt-4">
            Tu web en <span className="mark whitespace-nowrap">{DELIVERY_DAYS} días</span> y sin estrés.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-2 sm:text-lg">
            Nos ocupamos del diseño y de la puesta online. Vos contanos de tu negocio y mandanos tus fotos.
          </p>
        </RevealOnScroll>

        <StepStack
          steps={processSteps.map((step) => ({
            label: `${step.number} · ${TAGS[step.id] ?? step.title}`,
            title: step.title,
            description: step.description,
            tone: step.id === "diseno" ? "aqua" : step.id === "online" ? "dark" : "light",
          }))}
        />
      </div>
    </section>
  );
}
