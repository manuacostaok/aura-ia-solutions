import { canchaDemos, projects } from "@/data/projects";
import { secondaryServices } from "@/data/services";
import ChatLog from "./ChatLog";
import { ArrowRightIcon, iconByKey } from "./Icons";
import LocalesStory from "./LocalesStory";
import MomentoStory from "./MomentoStory";
import ProductCard from "./ProductCard";
import ProductsCarousel from "./ProductsCarousel";
import RevealOnScroll from "./RevealOnScroll";
import Tilt from "./Tilt";
import Geometry from "./Geometry";
import Signal from "./Signal";
import WaveRings from "./WaveRings";

const AGENT_FLOW = [
  {
    id: "entrada",
    title: "Entra un mensaje",
    description: "Un cliente pregunta por WhatsApp, a cualquier hora.",
  },
  {
    id: "agente",
    title: "El agente decide",
    description: "Entiende qué necesita y elige qué hacer.",
  },
  {
    id: "sistema",
    title: "Se ejecuta la acción",
    description: "Envía el catálogo, toma el pedido o agenda el turno.",
  },
  {
    id: "resultado",
    title: "Queda registrado",
    description: "Lo revisás cuando quieras. Si algo se sale de lo normal, el agente te lo pasa a vos.",
  },
];

export default function Products() {
  const visibleProjects = projects.filter((project) => project.enabled && project.featured);
  const canchas = canchaDemos.filter((project) => project.enabled);
  const momentoUrl = projects.find((project) => project.id === "momento")?.url ?? "#";

  return (
    <section id="productos" className="on-paper section relative isolate scroll-mt-16 overflow-clip wave wave-paper text-ink">
      <WaveRings />
      <Geometry kind="flower" tone="paper" className="-bottom-44 -right-48 w-[36rem]" />
      <Signal tone="paper" count={5} rotate={110} className="-left-80 top-24 h-[50rem] w-[50rem]" />
      <div className="shell">
        <RevealOnScroll className="max-w-2xl">
          <h2 className="title">Cuando una web no alcanza, construimos el sistema.</h2>
          <p className="mt-4 text-base text-ink-2 sm:text-lg">
            Software a medida, automatizaciones y bots para que tu negocio también atienda y se organice solo.
          </p>
        </RevealOnScroll>

        <div className="mt-14 max-w-2xl">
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
        <a href={momentoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-6">
          Ver la demo de Momento
          <ArrowRightIcon className="h-4 w-4" />
        </a>

        <LocalesStory canchas={canchas} />

        <div className="mt-24">
          <p className="label text-ink-3">WhatsApp y automatización</p>
          <h3 className="mt-3 max-w-2xl font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            Tu WhatsApp contesta aunque sean las 2 de la mañana.
          </h3>

          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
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

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <ChatLog />
            <ol className="border-l-2 border-ink">
              {AGENT_FLOW.map((step) => (
                <li key={step.id} className="py-3 pl-6">
                  <p className="font-display text-lg font-bold tracking-[-0.01em]">{step.title}</p>
                  <p className="mt-1 max-w-md text-base leading-relaxed text-ink-2">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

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
