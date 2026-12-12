/**
 * Configuración central del sitio.
 * Completar WHATSAPP_NUMBER e INSTAGRAM_URL antes de publicar.
 */

// Número de WhatsApp en formato internacional sin signos: 54 9 + código de área + número.
export const WHATSAPP_NUMBER = "5491165028141";

// URL completa del perfil de Instagram.
export const INSTAGRAM_URL = "https://instagram.com/aura.soft.solutions";

export const TURNOS_AHORA_URL = "https://turnosahora.vercel.app/";
export const GROWTRACK_PRO_URL = "https://growtrackpro.vercel.app/";

/** Precio de entrada que se muestra en la web (dólares). Un solo lugar para cambiarlo. */
export const PRICE_FROM_USD = 280;
export const PRICE_FROM = `US$ ${PRICE_FROM_USD}`;

/** Plazo prometido en la web y en los textos para buscadores. Un solo lugar para cambiarlo. */
export const DELIVERY_DAYS = 7;

/** La promesa tal como se dice en los textos: se entrega antes del día 7, no justo en el 7. */
export const DELIVERY_PHRASE = `menos de ${DELIVERY_DAYS} días`;

export const siteConfig = {
  brand: "Aura Soft Solutions",
  tagline: "Soluciones digitales",
  headline: `Tu web a medida en ${DELIVERY_PHRASE}.`,
  promise: "Nos ocupamos de todo, vos seguí con tu negocio.",
  subheadline:
    "Webs, catálogos y tiendas con la identidad de tu marca, para negocios de toda Argentina. Rondas de cambios incluidas, hasta que quede como la imaginaste.",
  title: "Diseño de páginas web y tiendas online en Argentina | Aura Soft Solutions",
  description:
    `Páginas web, catálogos y tiendas online a medida para negocios de toda Argentina. Online en ${DELIVERY_PHRASE}, desde ${PRICE_FROM}. Pagás 50% al confirmar y 50% al entregar.`,
  url: "https://www.aurasoftsolutions.com.ar",
  whatsapp: WHATSAPP_NUMBER,
  instagram: INSTAGRAM_URL,
};

export const WHATSAPP_MESSAGES = {
  general: "Hola Aura Soft Solutions, quiero consultar por una solución digital.",
  web: "Hola Aura Soft Solutions, quiero consultar por una página web para mi negocio.",
  desarrollo: "Hola Aura Soft Solutions, tengo una idea y quiero consultar por un desarrollo a medida.",
  menuQr: "Hola Aura Soft Solutions, quiero consultar por un menú digital con QR para las mesas de mi local.",
} as const;

/**
 * Genera la URL de wa.me con el mensaje precargado.
 * Sanitiza el número (espacios, +, -, paréntesis) y codifica el mensaje.
 * Si no hay número configurado, devuelve "#" para no romper el render.
 */
export function getWhatsAppUrl(message: string = WHATSAPP_MESSAGES.general): string {
  const sanitizedNumber = WHATSAPP_NUMBER.replace(/[\s+\-()]/g, "");
  if (!sanitizedNumber) return "#";
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${sanitizedNumber}?text=${encodedMessage}`;
}

export const QUOTE_WEB_TYPES = [
  "Landing o sitio web",
  "Web con carrito a WhatsApp",
  "Tienda completa con pago online",
  "No sé, aconsejame",
] as const;

export type QuoteWebType = (typeof QUOTE_WEB_TYPES)[number];

/** Arma el mensaje de WhatsApp del formulario de presupuesto. */
export function buildQuoteMessage(data: { name: string; business: string; webType: QuoteWebType; notes: string }): string {
  const lines = [
    "Hola Aura Soft Solutions, quiero pedir un presupuesto para una web.",
    "",
    `Nombre: ${data.name.trim()}`,
    `Negocio o rubro: ${data.business.trim()}`,
    `Tipo de web: ${data.webType}`,
  ];
  if (data.notes.trim()) lines.push(`Quiero contarles: ${data.notes.trim()}`);
  return lines.join("\n");
}
