import { projects } from "@/data/projects";
import { secondaryServices } from "@/data/services";
import { iconByKey } from "./Icons";
import ProductCard from "./ProductCard";
import ProductsCarousel from "./ProductsCarousel";
import RevealOnScroll from "./RevealOnScroll";

export default function Products() {
  const visibleProjects = projects.filter((project) => project.enabled && project.featured);

  return (
    <section id="productos" className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <RevealOnScroll className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Más que webs</span>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
          Cuando una web no alcanza, construimos el sistema.
        </h2>
        <p className="mt-3 text-base text-muted sm:text-lg">
          Software a medida, automatizaciones y bots para que tu negocio también atienda y se organice solo.
        </p>
      </RevealOnScroll>

      <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {secondaryServices.map((service) => {
          const Icon = iconByKey[service.icon];
          return (
            <li key={service.id} className="flex items-start gap-3">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
              <div>
                <p className="text-sm font-semibold text-foreground">{service.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{service.description}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-muted/70">
        Plataformas que ya construimos y funcionan
      </p>

      <div className="mt-5">
        <ProductsCarousel label="Plataformas y paneles">
          {visibleProjects.map((project) => (
            <li
              key={project.id}
              className="flex shrink-0 basis-[82%] snap-start sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
            >
              <ProductCard project={project} />
            </li>
          ))}
        </ProductsCarousel>
      </div>
    </section>
  );
}
