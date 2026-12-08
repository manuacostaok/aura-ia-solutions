"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRightIcon } from "./Icons";

/**
 * Carrusel con scroll-snap nativo: se arrastra con el dedo, se mueve con el trackpad y con
 * el teclado (el contenedor es enfocable), y las flechas solo agregan comodidad en desktop.
 */
export default function ProductsCarousel({ label, children }: { label: string; children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ canPrev: false, canNext: true });

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setState({ canPrev: track.scrollLeft > 4, canNext: track.scrollLeft < max - 4 });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [update]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={update}
        tabIndex={0}
        aria-label={label}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto overscroll-x-contain px-6 py-1 [scrollbar-width:none] sm:-mx-10 sm:scroll-px-10 sm:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>

      <div className="mt-5 flex justify-end gap-2">
        {(["prev", "next"] as const).map((dir) => {
          const isPrev = dir === "prev";
          const disabled = isPrev ? !state.canPrev : !state.canNext;
          return (
            <button
              key={dir}
              type="button"
              disabled={disabled}
              onClick={() => scrollByCard(isPrev ? -1 : 1)}
              aria-label={isPrev ? `${label}: anterior` : `${label}: siguiente`}
              className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-ink disabled:border-paper-line disabled:text-paper-line"
            >
              <ArrowRightIcon className={`h-4 w-4 ${isPrev ? "rotate-180" : ""}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
