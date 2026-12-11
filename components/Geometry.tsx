/**
 * Geometría sagrada de fondo, en línea fina y muy tenue: Flor de la Vida, Semilla de la Vida, Cubo de Metatrón y la
 * espiral áurea sobre los cuadrados de Fibonacci. Decorativa (aria-hidden), va detrás del contenido y se dibuja sola
 * al entrar en pantalla (CSS por scroll, con respaldo estático). Los trazos usan el color del texto de la sección.
 */

import type { ReactNode } from "react";

export type GeometryKind = "flower" | "seed" | "metatron" | "spiral";

type Pt = { x: number; y: number };

const round = (n: number) => Math.round(n * 100) / 100;

/** Centros de una malla hexagonal con círculos de radio 1, tocándose entre sí, hasta `reach` unidades del centro. */
function hexCenters(reach: number): Pt[] {
  const points: Pt[] = [];
  for (let i = -4; i <= 4; i++) {
    for (let j = -4; j <= 4; j++) {
      const x = i * 1 + j * 0.5;
      const y = j * (Math.sqrt(3) / 2);
      if (Math.hypot(x, y) <= reach + 0.001) points.push({ x, y });
    }
  }
  return points;
}

/** Los 13 puntos del Cubo de Metatrón: el centro y dos anillos de seis, en línea. */
function metatronCenters(): Pt[] {
  const points: Pt[] = [{ x: 0, y: 0 }];
  for (const radius of [2, 4]) {
    for (let k = 0; k < 6; k++) {
      const angle = (Math.PI / 3) * k - Math.PI / 2;
      points.push({ x: Math.cos(angle) * radius, y: Math.sin(angle) * radius });
    }
  }
  return points;
}

/** Espiral áurea: cuadrados de lado 1, 1, 2, 3, 5, 8, 13, 21, con un cuarto de círculo en cada uno. */
function spiralShapes() {
  const sizes = [1, 1, 2, 3, 5, 8, 13, 21];
  let p: Pt = { x: 0, y: 0 };
  let d: Pt = { x: 1, y: 0 };
  const squares: string[] = [];
  let arc = `M ${p.x} ${p.y}`;
  const xs: number[] = [0];
  const ys: number[] = [0];
  for (const s of sizes) {
    const n = { x: -d.y, y: d.x }; // d girado 90° (en pantalla, hacia la derecha de la marcha)
    const corners = [
      p,
      { x: p.x + s * d.x, y: p.y + s * d.y },
      { x: p.x + s * d.x + s * n.x, y: p.y + s * d.y + s * n.y },
      { x: p.x + s * n.x, y: p.y + s * n.y },
    ];
    squares.push(`M ${corners.map((c) => `${round(c.x)} ${round(c.y)}`).join(" L ")} Z`);
    corners.forEach((c) => {
      xs.push(c.x);
      ys.push(c.y);
    });
    const end = { x: p.x + s * n.x + s * d.x, y: p.y + s * n.y + s * d.y };
    arc += ` A ${s} ${s} 0 0 1 ${round(end.x)} ${round(end.y)}`;
    p = end;
    d = n;
  }
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  return { arc, squares, viewBox: `${minX - 0.5} ${minY - 0.5} ${maxX - minX + 1} ${maxY - minY + 1}` };
}

const SPIRAL = spiralShapes();

export default function Geometry({
  kind,
  tone = "dark",
  className = "",
}: {
  kind: GeometryKind;
  /** Color del trazo: aqua sobre oscuro, tinta sobre claro. */
  tone?: "dark" | "paper" | "aqua";
  /** Posición y tamaño (ancho); el alto sale solo. */
  className?: string;
}) {
  const stroke = tone === "dark" ? "text-aqua" : "text-ink";

  let viewBox = "-5 -5 10 10";
  let content: ReactNode;

  if (kind === "flower" || kind === "seed") {
    const centers = hexCenters(kind === "flower" ? 2 : 1);
    viewBox = kind === "flower" ? "-3.2 -3.2 6.4 6.4" : "-2.2 -2.2 4.4 4.4";
    content = (
      <>
        {centers.map((c, index) => (
          <circle key={index} cx={round(c.x)} cy={round(c.y)} r={1} pathLength={1} className="geo-draw" />
        ))}
        <circle r={kind === "flower" ? 3 : 2} pathLength={1} className="geo-draw" />
        {kind === "flower" && <circle r={3.08} pathLength={1} className="geo-draw geo-faint" />}
      </>
    );
  } else if (kind === "metatron") {
    const points = metatronCenters();
    viewBox = "-5.2 -5.2 10.4 10.4";
    const lines: ReactNode[] = [];
    for (let a = 0; a < points.length; a++) {
      for (let b = a + 1; b < points.length; b++) {
        lines.push(
          <line
            key={`${a}-${b}`}
            x1={round(points[a].x)}
            y1={round(points[a].y)}
            x2={round(points[b].x)}
            y2={round(points[b].y)}
            pathLength={1}
            className="geo-draw geo-faint"
          />,
        );
      }
    }
    content = (
      <>
        {lines}
        {points.map((c, index) => (
          <circle key={index} cx={round(c.x)} cy={round(c.y)} r={1} pathLength={1} className="geo-draw" />
        ))}
      </>
    );
  } else {
    viewBox = SPIRAL.viewBox;
    content = (
      <>
        {SPIRAL.squares.map((d, index) => (
          <path key={index} d={d} pathLength={1} className="geo-draw geo-faint" />
        ))}
        <path d={SPIRAL.arc} pathLength={1} className="geo-draw geo-bold" />
      </>
    );
  }

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute -z-10 geo-${tone} ${stroke} ${className}`}>
      <svg viewBox={viewBox} className="geo block h-auto w-full" fill="none" stroke="currentColor" strokeLinecap="round">
        {content}
      </svg>
    </div>
  );
}
