/**
 * Textura de fondo propia de la marca: los anillos de señal del logo, repetidos hacia afuera como
 * líneas finas (sin relleno ni degradé). Decorativa y muy tenue; va detrás del contenido.
 */
/** Radio exterior (en unidades del logo) de una señal con `count` anillos. */
export const signalExtent = (count: number) => 115 + (count - 1) * 75 + 12;

export default function Signal({
  count = 6,
  tone = "dark",
  rotate = 0,
  intro = false,
  size,
  className = "",
}: {
  count?: number;
  tone?: "dark" | "paper" | "aqua";
  rotate?: number;
  /** Aparece al cargar, después del logo, en vez de al bajar. */
  intro?: boolean;
  /** Ancho y alto fijos (CSS). Si no se da, el tamaño sale de className. */
  size?: string;
  className?: string;
}) {
  const start = 115;
  const step = 75;
  const gap = (21.5 * Math.PI) / 180;
  const radii = Array.from({ length: count }, (_, index) => start + index * step);
  const extent = signalExtent(count);

  return (
    <svg
      aria-hidden="true"
      viewBox={`${-extent} ${-extent} ${extent * 2} ${extent * 2}`}
      fill="none"
      strokeLinecap="round"
      style={{
        ...(intro ? { "--delay": "2.1s" } : {}),
        ...(size ? { width: size, height: size } : {}),
      } as React.CSSProperties}
      className={`${intro ? "intro-in" : "reveal"} pointer-events-none absolute -z-10 ${tone === "dark" ? "stroke-aqua/20" : tone === "aqua" ? "stroke-ink/15" : "stroke-paper-line"} ${className}`}
    >
      <g transform={`rotate(${rotate})`}>
        {radii.map((r) => (
          <path
            key={r}
            vectorEffect="non-scaling-stroke"
            strokeWidth={2}
            d={`M ${-r * Math.sin(gap)} ${-r * Math.cos(gap)} A ${r} ${r} 0 1 0 ${r * Math.sin(gap)} ${-r * Math.cos(gap)}`}
          />
        ))}
      </g>
    </svg>
  );
}
