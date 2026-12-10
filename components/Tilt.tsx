"use client";

import { useRef } from "react";

/**
 * Inclina su contenido en 3D hacia donde apunta el puntero (solo mouse y sin movimiento reducido).
 * En pantallas táctiles no hace nada: el contenido queda recto.
 */
export default function Tilt({ children, max = 7, className = "" }: { children: React.ReactNode; max?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const apply = (x: number, y: number) => {
    const el = ref.current;
    if (el) el.style.transform = `perspective(1100px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
  };

  return (
    <div
      ref={ref}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        apply(((event.clientX - rect.left) / rect.width) * 2 - 1, ((event.clientY - rect.top) / rect.height) * 2 - 1);
      }}
      onPointerLeave={() => apply(0, 0)}
    >
      {children}
    </div>
  );
}
