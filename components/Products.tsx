import { projects, type Project } from "@/data/projects";
import { secondaryServices } from "@/data/services";
import AgentStory from "./AgentStory";
import { ArrowRightIcon, iconByKey } from "./Icons";
import LocalesStory from "./LocalesStory";
import MomentoStory from "./MomentoStory";
import ProductCard from "./ProductCard";
import ProductsCarousel from "./ProductsCarousel";
import RevealOnScroll from "./RevealOnScroll";
import Tilt from "./Tilt";
import Signal from "./Signal";
import type { StoryStep } from "./ScrollStory";

const AGENT_FLOW: StoryStep[] = [
  {
    id: "entrada",
    label: "Entrada",
    title: "Entra un mensaje",
    description: "Un cliente pregunta por WhatsApp, a cualquier hora.",
  },
  {
    id: "agente",
    label: "Agente",
    title: "El agente decide",
    description: "Entiende qué necesita y elige qué hacer.",
  },
  {
    id: "sistema",
    label: "Sistema",
    title: "Se ejecuta la acción",
    description: "Envía el catálogo, toma el pedido o agenda el turno.",
  },
  {
    id: "resultado",
    label: "Resultado",
    title: "Queda registrado",
    description: "Lo revisás cuando quieras. Si algo se sale de lo normal, el agente te lo pasa a vos.",
  },
];

export default function Products() {
  const enabledProjects = projects.filter((project) => project.enabled && project.featured);
  // Hay Cancha y Torneame tienen su propio bloque arriba; no se repiten en el carrusel.
  const canchas = ["hay-cancha", "torneame"]
    .map((id) => enabledProjects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project));
  const visibleProjects = enabledProjects.filter((project) => !canchas.includes(project));
  const momentoUrl = projects.find((project) => project.id === "momento")?.url ?? "#";

  return (
    <section id="productos" className="on-paper section relative isolate scroll-mt-16 overflow-clip bg-paper text-ink">
      <Signal tone="paper" count={5} rotate={110} className="-left-80 top-24 h-[50rem] w-[50rem]" />
      <div className="shell">
        <RevealOnScroll className="max-w-2xl">
          <h2 className="title">Cuando una web no alcanza, construimos el sistema.</h2>
          <p className="mt-4 text-base text-ink-2 sm:text-lg">
            Software a medida, automatizaciones y bots para que tu negocio también atienda y se organice solo.
          </p>
        </RevealOnScroll>

        <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {secondaryServices.map((service) => {
            const Icon = iconByKey[service.icon];
            return (
              <li key={service.id} className="flip-3d border-t-[1.5px] border-ink pt-5">
                <Icon className="h-6 w-6" />
                <p className="mt-3 font-display text-lg font-bold tracking-[-0.01em]">{service.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{service.description}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-20">
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Cómo atiende un agente</h3>
          <div className="mt-6">
            <AgentStory steps={AGENT_FLOW} />
          </div>
        </div>

        <div className="mt-20 max-w-2xl">
          <p className="label text-ink-3">Eventos digitales</p>
          <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            Momento: la fiesta, en la pantalla del salón.
          </h3>
          <p className="mt-3 text-base text-ink-2 sm:text-lg">
            Un QR en cada mesa para que los invitados suban sus fotos. Ya lo usamos en un casamiento real, con 13 mesas y más
            de 190 fotos pasando en vivo.
          </p>
        </div>
        <div className="mt-6">
          <MomentoStory />
        </div>
        <a
          href={momentoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ink mt-6"
        >
          Ver la demo de Momento
          <ArrowRightIcon className="h-4 w-4" />
        </a>

        <LocalesStory canchas={canchas} />

        <h3 className="mt-20 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          Plataformas que ya construimos y funcionan
        </h3>
        <div className="mt-5">
          <ProductsCarousel label="Plataformas y paneles">
            {visibleProjects.map((project) => (
              <li
                key={project.id}
                className="flex shrink-0 basis-[86%] snap-start sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
              >
                <Tilt className="flex w-full" max={6}>
                  <ProductCard project={project} />
                </Tilt>
              </li>
            ))}
          </ProductsCarousel>
        </div>
      </div>
    </section>
  );
}
