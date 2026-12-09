import type { CSSProperties } from "react";

const RINGS = [
  "M 501.7 312.8 A 115 115 0 1 0 578.3 312.8",
  "M 470.1 245.6 A 190 190 0 1 0 609.9 245.6",
  "M 440.8 175.7 A 265 265 0 1 0 639.2 175.7",
];

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

/** Isotipo: anillos de señal. Toma el color del texto. Con `animated`, aparecen uno por uno. */
export function LogoMark({ className, animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg
      viewBox="260 140 560 560"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="22"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="540"
        cy="420"
        r="42"
        fill="currentColor"
        stroke="none"
        className={animated ? "intro-in" : undefined}
        style={animated ? delay(0.15) : undefined}
      />
      {RINGS.map((path, index) => (
        <path
          key={path}
          d={path}
          pathLength={1}
          className={animated ? "intro-ring" : undefined}
          style={animated ? delay(0.45 + index * 0.45) : undefined}
        />
      ))}
    </svg>
  );
}

/**
 * Isotipo que sirve de indicador de progreso: los tres anillos se completan a medida que se
 * baja por la página. Sin soporte del navegador o con "reducir movimiento" se ve completo.
 */
export function ProgressMark({ className }: { className?: string }) {
  return (
    <svg viewBox="260 140 560 560" fill="none" strokeLinecap="round" strokeWidth="26" className={className} aria-hidden="true">
      <circle cx="540" cy="420" r="42" fill="currentColor" stroke="none" />
      {RINGS.map((path, index) => (
        <g key={path}>
          <path d={path} pathLength={1} className="ring-track" />
          <path d={path} pathLength={1} stroke="currentColor" className={`ring-fill ring-fill-${index + 1}`} />
        </g>
      ))}
    </svg>
  );
}

/** Palabra AURA con las A sin travesaño. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="190 710 700 170"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="26"
      className={className}
      aria-hidden="true"
    >
      <path d="M 208 860 L 268 742 Q 276 726 284 742 L 344 860" />
      <path d="M 394 738 L 394 812 Q 394 860 442 860 L 470 860 Q 518 860 518 812 L 518 738" />
      <path d="M 572 860 L 572 738 L 646 738 Q 690 738 690 776 Q 690 812 646 812 L 586 812 M 646 812 L 694 860" />
      <path d="M 736 860 L 796 742 Q 804 726 812 742 L 872 860" />
    </svg>
  );
}

export function LogoLockup({ className = "", progress = false }: { className?: string; progress?: boolean }) {
  const Mark = progress ? ProgressMark : LogoMark;
  return (
    <span role="img" aria-label="Aura Soft Solutions" className={`flex items-center gap-3.5 text-aqua ${className}`}>
      <Mark className="h-9 w-9" />
      <Wordmark className="h-[19px] w-auto" />
    </span>
  );
}
