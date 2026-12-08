import Image from "next/image";
import type { Project } from "@/data/projects";
import { ArrowRightIcon } from "./Icons";

export default function ProductCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full flex-col rounded-[22px] border-[1.5px] border-paper-line bg-card p-3 text-ink transition-colors hover:border-ink"
    >
      <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border-[1.5px] border-paper-line">
        <Image
          src={project.image}
          alt={`Captura de pantalla de ${project.name}`}
          fill
          sizes="(min-width: 1024px) 330px, (min-width: 640px) 45vw, 85vw"
          className="object-cover object-top"
        />
      </span>

      <span className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <span className="label text-ink-3">{project.badge}</span>
        <span className="mt-2 font-display text-xl font-bold tracking-[-0.02em]">{project.name}</span>
        <span className="mt-2 text-sm leading-relaxed text-ink-2">{project.description}</span>

        <span className="mt-4 block space-y-2">
          {project.features.map((feature) => (
            <span key={feature} className="flex items-start gap-2.5 text-sm text-ink-2">
              <span aria-hidden="true" className="mt-[9px] h-[2px] w-3 shrink-0 bg-ink" />
              {feature}
            </span>
          ))}
        </span>

        <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold">
          {project.ctaLabel.replace(" →", "")}
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </span>
    </a>
  );
}
