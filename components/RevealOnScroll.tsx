import type { ReactNode } from "react";

/**
 * Aparición suave al bajar, hecha solo con CSS (ver `.reveal` en globals.css).
 * Sin JavaScript, sin soporte del navegador o con "reducir movimiento", el contenido se ve siempre.
 */
export default function RevealOnScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
