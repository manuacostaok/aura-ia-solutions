"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./Logo";
import type { LogoScene } from "./logoScene";
import { useWebGL } from "./webgl";

/**
 * El isotipo en 3D: anillos que giran en ejes distintos y siguen al puntero.
 * Sin WebGL o con movimiento reducido queda el isotipo plano de siempre.
 */
export default function Logo3D({ className = "" }: { className?: string }) {
  const capable = useWebGL();
  const [failed, setFailed] = useState(false);
  const active = capable && !failed;
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const flat = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    if (!active || !el || !cv) return;

    let disposed = false;
    let raf = 0;
    let visible = false;
    let scene: LogoScene | undefined;
    let observer: IntersectionObserver | undefined;
    let resizer: ResizeObserver | undefined;

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      scene?.setPointer(
        Math.max(-1.5, Math.min(1.5, ((event.clientX - rect.left) / rect.width) * 2 - 1)),
        Math.max(-1.5, Math.min(1.5, -(((event.clientY - rect.top) / rect.height) * 2 - 1))),
      );
    };

    import("./logoScene")
      .then(({ createLogoScene }) => {
        if (disposed) return;
        try {
          scene = createLogoScene(cv, { small: window.matchMedia("(max-width: 767px)").matches });
        } catch {
          setFailed(true);
          return;
        }
        const measure = () => scene?.resize(el.clientWidth, el.clientHeight);
        measure();
        resizer = new ResizeObserver(measure);
        resizer.observe(el);
        observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { rootMargin: "80px" });
        observer.observe(el);
        window.addEventListener("pointermove", onMove, { passive: true });

        const tick = (ms: number) => {
          raf = requestAnimationFrame(tick);
          if (!visible || document.hidden || !scene) return;
          const rect = el.getBoundingClientRect();
          const scroll = 1 - (rect.top + rect.height / 2) / window.innerHeight;
          scene.frame(ms / 1000, scroll);
          if (flat.current && scene.ready()) flat.current.style.opacity = "0";
        };
        raf = requestAnimationFrame(tick);
      })
      .catch(() => !disposed && setFailed(true));

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer?.disconnect();
      resizer?.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene?.dispose();
    };
  }, [active]);

  return (
    <div ref={box} className={`relative ${className}`}>
      <span ref={flat} className="absolute inset-0 flex items-center justify-center text-aqua transition-opacity duration-500" aria-hidden="true">
        <LogoMark className="h-1/4 w-1/4" />
      </span>
      {active && <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 block h-full w-full" />}
    </div>
  );
}
