"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type StoryStep = { id: string; label: string; title: string; description: string };

/**
 * Sección anclada contada con el scroll: en pantallas grandes el panel queda fijo y cambia según el
 * paso que se está leyendo. En celular no hay nada fijo: el panel acompaña cada paso (o va al final).
 * Va sobre fondo claro.
 */
export default function ScrollStory({
  steps,
  panel,
  mobilePanel = "each",
}: {
  steps: StoryStep[];
  panel: (active: number) => ReactNode;
  mobilePanel?: "each" | "end";
}) {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    items.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-16">
      <div aria-hidden="true" className="hidden lg:block">
        <div className="sticky top-28">{panel(active)}</div>
      </div>

      <div>
        <ol>
          {steps.map((step, index) => {
            const isActive = index === active;
            const isLast = index === steps.length - 1;
            return (
              <li
                key={step.id}
                data-index={index}
                ref={(element) => {
                  items.current[index] = element;
                }}
                className={`border-l-2 py-7 pl-6 transition-colors duration-300 lg:flex lg:items-center ${
                  isLast ? "lg:min-h-[36vh]" : "lg:min-h-[50vh]"
                } ${isActive ? "border-ink" : "border-paper-line"}`}
              >
                <div>
                  <p
                    className={`label inline-block rounded-md px-2 py-1 transition-colors duration-300 ${
                      isActive ? "bg-aqua text-ink" : "text-ink-3"
                    }`}
                  >
                    {step.label}
                  </p>
                  <h3
                    className={`mt-3 text-2xl tracking-[-0.02em] transition-colors duration-300 sm:text-3xl ${
                      isActive ? "text-ink" : "text-ink-3"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className={`mt-2 max-w-md text-base leading-relaxed transition-colors duration-300 ${isActive ? "text-ink-2" : "text-ink-3"}`}>
                    {step.description}
                  </p>
                  {mobilePanel === "each" && (
                    <div aria-hidden="true" className="mt-6 lg:hidden">
                      {panel(index)}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        {mobilePanel === "end" && (
          <div aria-hidden="true" className="mt-4 lg:hidden">
            {panel(steps.length - 1)}
          </div>
        )}
      </div>
    </div>
  );
}
