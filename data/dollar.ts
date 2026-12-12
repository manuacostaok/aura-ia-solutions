import { PRICE_FROM_USD } from "./site-config";

/** Dólar oficial, precio de venta (API pública y gratuita, sin clave). */
const RATE_URL = "https://dolarapi.com/v1/dolares/oficial";

/** Cada cuánto se vuelve a pedir la cotización (segundos). La página se regenera sola con ese ritmo. */
const REVALIDATE_SECONDS = 3600;

export type PesoEstimate = {
  /** Precio de entrada en pesos, redondeado a $5.000. */
  amount: string;
  /** Fecha de la cotización usada, "11/12". */
  date: string;
};

/**
 * Aproximado en pesos del precio en dólares. Si la cotización no responde o viene rara,
 * devuelve null y la web muestra solo el precio en dólares: nunca un número inventado.
 */
export async function getPesoEstimate(): Promise<PesoEstimate | null> {
  try {
    const response = await fetch(RATE_URL, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    const data: { venta?: unknown; fechaActualizacion?: unknown } = await response.json();
    const rate = data.venta;
    const updated = new Date(String(data.fechaActualizacion));
    if (typeof rate !== "number" || !(rate > 0) || Number.isNaN(updated.getTime())) return null;

    const pesos = Math.round((PRICE_FROM_USD * rate) / 5000) * 5000;
    return {
      amount: `$${pesos.toLocaleString("es-AR")}`,
      date: updated.toLocaleDateString("es-AR", {
        day: "numeric",
        month: "numeric",
        timeZone: "America/Argentina/Buenos_Aires",
      }),
    };
  } catch {
    return null;
  }
}
