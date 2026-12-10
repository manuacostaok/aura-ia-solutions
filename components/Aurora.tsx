/**
 * Aurora de la marca: cintas de líneas finas que ondulan, en aqua. No hay degradé, desenfoque ni brillo:
 * la "luz" sale de que las líneas del centro de cada cinta son más visibles que las de los bordes.
 * Decorativa; va detrás del contenido y se desvanece en los bordes.
 */

const WIDTH = 1600;
const STEP = 100;

type Ribbon = { base: number; amp: number; freq: number; phase: number; lines: number; spread: number; group: "a" | "b" };

const RIBBONS: Ribbon[] = [
  { base: 150, amp: 38, freq: 0.0042, phase: 0.4, lines: 14, spread: 70, group: "a" },
  { base: 270, amp: 46, freq: 0.0031, phase: 2.1, lines: 12, spread: 90, group: "b" },
  { base: 70, amp: 26, freq: 0.0056, phase: 4.0, lines: 10, spread: 50, group: "b" },
];

/** Curva suave que pasa por los puntos medios entre muestras (cuadráticas), con pocos puntos. */
function smoothPath(points: [number, number][]) {
  let d = `M ${points[0][0]} ${points[0][1].toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    d += ` Q ${x} ${y.toFixed(1)} ${((x + nx) / 2).toFixed(1)} ${((y + ny) / 2).toFixed(1)}`;
  }
  const last = points[points.length - 1];
  return `${d} L ${last[0]} ${last[1].toFixed(1)}`;
}

const bands = RIBBONS.map((ribbon) => ({
  group: ribbon.group,
  lines: Array.from({ length: ribbon.lines }, (_, k) => {
    const t = k / (ribbon.lines - 1);
    const points: [number, number][] = [];
    for (let x = 0; x <= WIDTH; x += STEP) {
      const y =
        ribbon.base +
        t * ribbon.spread +
        ribbon.amp * Math.sin(x * ribbon.freq + ribbon.phase + t * 1.4) +
        ribbon.amp * 0.45 * Math.sin(x * ribbon.freq * 2.3 + ribbon.phase * 1.7 + t * 2.2);
      points.push([x, y]);
    }
    return { d: smoothPath(points), opacity: 0.1 + 0.42 * Math.sin(Math.PI * t) ** 2 };
  }),
}));

const fadeY = "linear-gradient(to bottom, transparent, #000 22%, #000 70%, transparent)";
const fadeX = "linear-gradient(to right, transparent, #000 16%, #000 84%, transparent)";

export default function Aurora({
  intro = false,
  subtle = false,
  className = "",
}: {
  intro?: boolean;
  /** Más tenue, para ir detrás de texto de lectura. */
  subtle?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={
        {
          ...(intro ? { "--delay": "2.4s" } : {}),
          maskImage: fadeY,
          WebkitMaskImage: fadeY,
        } as React.CSSProperties
      }
      className={`${intro ? "intro-in" : "reveal"} pointer-events-none absolute -z-10 ${className}`}
    >
      <svg
        viewBox={`0 0 ${WIDTH} 500`}
        preserveAspectRatio="none"
        fill="none"
        className={`h-full w-full stroke-aqua ${subtle ? "opacity-45" : ""}`}
        style={{ maskImage: fadeX, WebkitMaskImage: fadeX }}
      >
        {bands.map((band, index) => (
          <g key={index} className={band.group === "a" ? "aurora-a" : "aurora-b"}>
            {band.lines.map((line, i) => (
              <path key={i} d={line.d} vectorEffect="non-scaling-stroke" strokeWidth={1.5} strokeOpacity={line.opacity} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
