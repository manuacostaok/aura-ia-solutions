import { projects } from "@/data/projects";
import { secondaryServices } from "@/data/services";
import ChatLog from "./ChatLog";
import { iconByKey } from "./Icons";
import ProductCard from "./ProductCard";
import ProductsCarousel from "./ProductsCarousel";
import RevealOnScroll from "./RevealOnScroll";
import StepStack, { type Step } from "./StepStack";

const AGENT_FLOW: Step[] = [
  {
    label: "01 · Entrada",
    title: "Entra un mensaje",
    description: "Un cliente pregunta por WhatsApp, a cualquier hora.",
    tone: "light",
  },
  {
    label: "02 · Agente",
    title: "El agente decide",
    description: "Entiende qué necesita y elige qué hacer.",
    tone: "aqua",
  },
  {
    label: "03 · Sistema",
    title: "Se ejecuta la acción",
    description: "Envía el catálogo, toma el pedido o agenda el turno.",
    tone: "light",
  },
  {
    label: "04 · Resultado",
    title: "Queda registrado",
    description: "Lo revisás cuando quieras.",
    tone: "dark",
  },
];

export default function Products() {
  const visibleProjects = projects.filter((project) => project.enabled && project.featured);

  return (
    <section id="productos" className="on-paper section scroll-mt-16 bg-paper text-ink">
      <div className="shell">
        <RevealOnScroll className="max-w-2xl">
          <p className="label text-ink-3">Más que webs</p>
          <h2 className="title mt-4">
            Cuando una web no alcanza, construimos el <span className="mark">sistema</span>.
          </h2>
          <p className="mt-4 text-base text-ink-2 sm:text-lg">
            Software a medida, automatizaciones y bots para que tu negocio también atienda y se organice solo.
          </p>
        </RevealOnScroll>

        <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {secondaryServices.map((service) => {
            const Icon = iconByKey[service.icon];
            return (
              <li key={service.id} className="border-t-[1.5px] border-ink pt-5">
                <Icon className="h-6 w-6" />
                <p className="mt-3 font-display text-lg font-bold tracking-[-0.01em]">{service.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{service.description}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-20">
          <p className="label text-ink-3">Cómo atiende un agente</p>
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start lg:gap-14">
            <div>
              <StepStack steps={AGENT_FLOW} />
              <p className="mt-6 text-base font-semibold">Si algo se sale de lo normal, el agente te lo pasa a vos.</p>
            </div>
            <RevealOnScroll className="lg:sticky lg:top-24">
              <ChatLog />
            </RevealOnScroll>
          </div>
        </div>

        <p className="label mt-20 text-ink-3">Plataformas que ya construimos y funcionan</p>
        <div className="mt-5">
          <ProductsCarousel label="Plataformas y paneles">
            {visibleProjects.map((project) => (
              <li
                key={project.id}
                className="flex shrink-0 basis-[86%] snap-start sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
              >
                <ProductCard project={project} />
              </li>
            ))}
          </ProductsCarousel>
        </div>
      </div>
    </section>
  );
}
