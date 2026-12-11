/**
 * Eco de la onda: tres anillos concéntricos (los del logo) que salen del centro del borde superior de una sección
 * clara mientras entra. Va dentro de una sección con la clase `wave`. Decorativo; sin soporte de animación por
 * scroll se ve quieto y casi invisible.
 */
export default function WaveRings() {
  return (
    <svg aria-hidden="true" viewBox="-100 -100 200 200" className="wave-rings">
      <circle r="92" />
      <circle r="68" />
      <circle r="44" />
    </svg>
  );
}
