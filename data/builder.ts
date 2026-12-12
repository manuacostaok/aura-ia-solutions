/**
 * Datos de "Tu web, armándose": cuatro rubros de ejemplo con marca, colores y productos inventados
 * (no son clientes). Cada uno tiene su propia identidad para mostrar que cada web sale distinta.
 */

export type BuilderItem = { name: string; price: string };

export type BuilderRubro = {
  id: string;
  /** Texto del botón de rubro. */
  label: string;
  brand: string;
  domain: string;
  kicker: string;
  headline: string;
  cta: string;
  listTitle: string;
  items: [BuilderItem, BuilderItem, BuilderItem];
  /** Mensaje que le llega al local por WhatsApp (se completa con lo elegido). */
  message: string;
  /** Forma del dibujo de la portada y de las tarjetas. */
  shape: "circle" | "block" | "arch" | "soft";
  /** Tipografía de la web de ejemplo. */
  voice: "heavy" | "caps" | "calm" | "playful";
  colors: { bg: string; fg: string; soft: string; accent: string; accentInk: string };
};

export const BUILDER_RUBROS: BuilderRubro[] = [
  {
    id: "fashion",
    label: "Ropa",
    brand: "Mara Indumentaria",
    domain: "maraindumentaria.com.ar",
    kicker: "Colección nueva",
    headline: "Looks que te quedan como a vos.",
    cta: "Ver colección",
    listTitle: "Lo nuevo",
    items: [
      { name: "Jean wide leg", price: "$48.000" },
      { name: "Remera oversize", price: "$19.500" },
      { name: "Campera de cuero", price: "$96.000" },
    ],
    message: "Hola! Quiero comprar el Jean wide leg y la Remera oversize.",
    shape: "soft",
    voice: "playful",
    colors: { bg: "#f8e4ec", fg: "#2b1020", soft: "#fff5f8", accent: "#d6336c", accentInk: "#ffffff" },
  },
  {
    id: "burgers",
    label: "Hamburguesería",
    brand: "La Esquina",
    domain: "laesquina.com.ar",
    kicker: "Burgers de barrio",
    headline: "Pedí tu burger sin esperar.",
    cta: "Armar mi pedido",
    listTitle: "Las más pedidas",
    items: [
      { name: "Doble cheddar", price: "$9.800" },
      { name: "Bacon BBQ", price: "$10.500" },
      { name: "Veggie", price: "$8.900" },
    ],
    message: "Hola! Quiero pedir una Doble cheddar y una Bacon BBQ.",
    shape: "circle",
    voice: "heavy",
    colors: { bg: "#ffd23f", fg: "#1b1b1b", soft: "#fff6d6", accent: "#e63b2e", accentInk: "#ffffff" },
  },
  {
    id: "gym",
    label: "Gimnasio",
    brand: "Fuerza Club",
    domain: "fuerzaclub.com.ar",
    kicker: "Musculación y funcional",
    headline: "Entrená sin excusas.",
    cta: "Reservá tu clase",
    listTitle: "Planes",
    items: [
      { name: "Pase libre", price: "$28.000" },
      { name: "3 por semana", price: "$22.000" },
      { name: "Clase suelta", price: "$4.500" },
    ],
    message: "Hola! Quiero sumarme al plan Pase libre y reservar una clase.",
    shape: "block",
    voice: "caps",
    colors: { bg: "#101112", fg: "#f4f4f2", soft: "#1c1e20", accent: "#c8ff3d", accentInk: "#101112" },
  },
  {
    id: "homes",
    label: "Inmobiliaria",
    brand: "Costa Propiedades",
    domain: "costapropiedades.com.ar",
    kicker: "Venta y alquiler",
    headline: "Encontrá tu próximo hogar.",
    cta: "Ver propiedades",
    listTitle: "Destacadas",
    items: [
      { name: "Depto 2 amb · Palermo", price: "USD 125.000" },
      { name: "Casa con jardín · Tigre", price: "USD 210.000" },
      { name: "Local · Centro", price: "USD 780/mes" },
    ],
    message: "Hola! Quiero coordinar una visita al Depto 2 amb de Palermo.",
    shape: "arch",
    voice: "calm",
    colors: { bg: "#f3efe7", fg: "#1d2b24", soft: "#fffdf8", accent: "#1f6f50", accentInk: "#ffffff" },
  },
];

export type BuilderStep = { id: string; title: string; text: string };

/** Lo que se va armando mientras se baja. El paso 0 (pantalla en blanco) no se lista. */
export const BUILDER_STEPS: BuilderStep[] = [
  { id: "marca", title: "Tu marca", text: "Tu nombre, tus colores y un título que dice qué vendés." },
  { id: "catalogo", title: "Tu catálogo", text: "Productos con precio, listos para que tu cliente elija." },
  { id: "pedido", title: "Tu pedido", text: "El cliente arma su pedido y te llega ordenado por WhatsApp." },
  { id: "online", title: "Online", text: "Publicada con tu dominio, lista para compartir." },
];
