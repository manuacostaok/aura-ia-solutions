/**
 * Eco de la onda: tres anillos concéntricos (los del logo) que salen del centro del borde superior de una sección
 * clara mientras entra. Va dentro de una sección con la clase `wave`. Decorativo; sin soporte de animación por
 * scroll se ve quieto y casi invisible.
 */
export default function WaveRings() {
  return (
    <svg aria-hidden="true" viewBox="-100 -100 200 200" className="wave-rings">
      {/* Radios en proporción áurea: r, r/φ, r/φ² */}
      <circle r="90" />
      <circle r="55.6" />
      <circle r="34.4" />
    </svg>
  );
}
