import { TURNOS_AHORA_URL, GROWTRACK_PRO_URL } from "./site-config";

/* -------------------------------------------------------------------------- */
/* Plataformas y paneles propios (productos)                                  */
/* -------------------------------------------------------------------------- */

export type Project = {
  id: string;
  name: string;
  category: string;
  badge: string;
  description: string;
  features: string[];
  url: string;
  image: string;
  ctaLabel: string;
  featured: boolean;
  enabled: boolean;
};

export const projects: Project[] = [
  {
    id: "torneame",
    name: "Torneame",
    category: "Sports Platform",
    badge: "SPORTS PLATFORM",
    description: "Gestión de torneos y competencias sin complicaciones.",
    features: ["Creación de torneos", "Inscripciones y brackets", "Resultados en vivo"],
    url: "https://torneame.vercel.app/",
    image: "/screenshots/torneame.webp",
    ctaLabel: "Ver proyecto →",
    featured: true,
    enabled: true,
  },
  {
    id: "hay-cancha",
    name: "Hay Cancha",
    category: "Sports Venue Management",
    badge: "VENUE MANAGEMENT",
    description: "Reservas y gestión completa para complejos deportivos.",
    features: ["Turnos y reservas", "Clientes y estadísticas", "Promociones"],
    url: "https://hay-cancha-ahora.vercel.app/",
    image: "/screenshots/hay-cancha.webp",
    ctaLabel: "Ver proyecto →",
    featured: true,
    enabled: true,
  },
  {
    id: "turnos-ahora",
    name: "Turnos Ahora",
    category: "Booking System",
    badge: "BOOKING SYSTEM",
    description: "Sistema de reservas y turnos online para negocios.",
    features: ["Clientes y profesionales", "Horarios y servicios", "Panel de administración"],
    url: TURNOS_AHORA_URL,
    image: "/screenshots/turnos-ahora.webp",
    ctaLabel: "Ver proyecto →",
    featured: true,
    enabled: true,
  },
  {
    id: "growtrack-pro",
    name: "GrowTrack Pro",
    category: "Digital Tracking",
    badge: "DIGITAL PLATFORM",
    description: "Plataforma digital para seguimiento y gestión de cultivos.",
    features: ["Seguimiento en tiempo real", "Panel de control", "Gestión centralizada"],
    url: GROWTRACK_PRO_URL,
    image: "/screenshots/growtrack-pro.webp",
    ctaLabel: "Ver proyecto →",
    featured: true,
    enabled: true,
  },
  {
    id: "el-detalle",
    name: "El Detalle",
    category: "Digital Gifts",
    badge: "GESTOS DIGITALES",
    description: "Regalos digitales para pareja, amigos y familia, que se entregan con un link o un código QR.",
    features: ["Contador en vivo del tiempo juntos", "Link o QR para imprimir", "Sin registro, listo en minutos"],
    url: "https://soulmates-site.vercel.app/",
    image: "/screenshots/soulmates.webp",
    ctaLabel: "Ver proyecto →",
    featured: true,
    enabled: true,
  },
  {
    id: "momento",
    name: "Momento",
    category: "Digital Events",
    badge: "EVENTOS DIGITALES",
    description: "Recuerdos digitales para casamientos, fiestas de 15 y cumpleaños: un QR en cada mesa para subir fotos, que se ven en vivo en la pantalla del salón.",
    features: ["QR por mesa, sin registro", "Pantalla en vivo y trivia por mesas", "Ya funcionó en un casamiento real"],
    url: "https://momento-fiestas.vercel.app",
    image: "/screenshots/momento.webp",
    ctaLabel: "Ver la demo →",
    featured: true,
    enabled: true,
  },
];

/** Webs reales de canchas y torneos que se muestran en su propio bloque (no entran al carrusel de plataformas). */
export const canchaDemos: Project[] = [
  {
    id: "lusail-futbol",
    name: "Lusail Fútbol",
    category: "Sports Venue",
    badge: "CANCHAS Y SALÓN",
    description: "Complejo de fútbol 5 y 7 con salón de eventos: reserva de turnos, escuelitas, cumples y pedido por WhatsApp.",
    features: ["Turnos libres a la vista", "Escuelitas y torneos del predio", "Cumples y salón con presupuesto"],
    url: "https://lusail-futbol.vercel.app/",
    image: "/screenshots/lusail-futbol.webp",
    ctaLabel: "Ver la demo →",
    featured: false,
    enabled: true,
  },
  {
    id: "torneos-el-ceibo",
    name: "Torneos El Ceibo",
    category: "Tournaments",
    badge: "TORNEOS",
    description: "Torneos de fútbol F5, F7 y F9: fixture, tabla, partidos en vivo e inscripción de equipos por WhatsApp.",
    features: ["Torneo en curso con tabla y fixture", "Partidos en vivo por Kick", "Inscripción de equipos"],
    url: "https://torneos-elceibo.vercel.app/",
    image: "/screenshots/torneos-el-ceibo.webp",
    ctaLabel: "Ver la demo →",
    featured: false,
    enabled: true,
  },
];

/* -------------------------------------------------------------------------- */
/* Desarrollos reales: sitios web, catálogos y plataformas por rubro          */
/* -------------------------------------------------------------------------- */

export type RubroId =
  | "inmobiliarias"
  | "fotografia"
  | "tiendas"
  | "fitness"
  | "musica"
  | "marketing"
  | "cultivo"
  | "automotor"
  | "gastronomia"
  | "deportes";

export const rubros: { id: RubroId; label: string }[] = [
  { id: "inmobiliarias", label: "Inmobiliarias y arquitectura" },
  { id: "tiendas", label: "Tiendas y catálogos" },
  { id: "marketing", label: "Marketing y publicidad" },
  { id: "fotografia", label: "Fotografía" },
  { id: "fitness", label: "Gimnasios y clubes" },
  { id: "musica", label: "Música y eventos" },
  { id: "cultivo", label: "Growshops y cultivo" },
  { id: "automotor", label: "Autos y talleres" },
  { id: "gastronomia", label: "Gastronomía" },
  { id: "deportes", label: "Canchas y torneos" },
];

export type Work = {
  id: string;
  name: string;
  rubro: RubroId;
  description: string;
  url: string;
  image: string;
};

export const works: Work[] = [
  {
    id: "barby-jeans",
    name: "Barby Jeans",
    rubro: "tiendas",
    description: "Catálogo de más de 470 modelos con filtro por talle, guía de talles y pedido armado directo a WhatsApp, con envíos a todo el país.",
    url: "https://www.barbyjeans.com.ar/",
    image: "/screenshots/barby-jeans.webp",
  },
  {
    id: "srta-wine",
    name: "Srta Wine",
    rubro: "tiendas",
    description: "Tienda de remeras de Tan Biónica y Airbag: carrito, talles XS a XXXL, puntos de entrega en CABA, envíos a todo el país y pago con Mercado Pago.",
    url: "https://srtawine.pages.dev/",
    image: "/screenshots/srta-wine.webp",
  },
  {
    id: "castelar-growshop",
    name: "Castelar Growshop",
    rubro: "cultivo",
    description: "Catálogo de más de 20 marcas de cultivo con formulario de consultas a WhatsApp y panel de gestión con precios editables.",
    url: "https://www.castelargrowshop.ar/",
    image: "/screenshots/castelar-growshop.webp",
  },
  {
    id: "la-viuda-grow",
    name: "La Viuda Grow",
    rubro: "cultivo",
    description: "Web catálogo de estilo psicodélico para un banco de semillas de colección, con cotizador que arma el pedido directo a WhatsApp.",
    url: "https://laviudagrow.com.ar/",
    image: "/screenshots/la-viuda-grow.webp",
  },
  {
    id: "truno-racing",
    name: "Truno Racing",
    rubro: "automotor",
    description: "Sitio para un lubricentro y taller mecánico: servicios, ploteos y accesorios, con pedido y consultas directo a WhatsApp.",
    url: "https://trunoracing.com.ar/",
    image: "/screenshots/truno-racing.webp",
  },
  {
    id: "alma-mates",
    name: "Alma Mates",
    rubro: "tiendas",
    description: "Catálogo de mates, bombillas, termos y materas con grabados, armado del equipo y pedido por WhatsApp, en City Bell, La Plata.",
    url: "https://almamates.ar/",
    image: "/screenshots/alma-mates.webp",
  },
  {
    id: "kawsay-nutrientes",
    name: "Kawsay Nutrientes",
    rubro: "cultivo",
    description: "Nutrientes para cultivo: productos, planilla de riego, calculadora de dosis y más de 190 puntos de venta en todo el país.",
    url: "https://kawsaynutrientes.com.ar/",
    image: "/screenshots/kawsay-nutrientes.webp",
  },
  {
    id: "orlux-joyas",
    name: "ORLUX Joyas",
    rubro: "tiendas",
    description: "Joyería en oro 18K, plata 925 y piedras naturales: colecciones, guía de talles y pedido de presupuesto por WhatsApp.",
    url: "https://orluxjoyas.com.ar/",
    image: "/screenshots/orlux-joyas.webp",
  },
  {
    id: "twister-seeds",
    name: "Twister Seeds",
    rubro: "cultivo",
    description: "Tienda online de genéticas argentinas: carrito, pago con Mercado Pago y envíos a todo el país.",
    url: "https://twisterseeds.com/",
    image: "/screenshots/twister-seeds.webp",
  },
  {
    id: "guapeton",
    name: "Guapetón",
    rubro: "tiendas",
    description: "Catálogo online y checkout con Mercado Pago para una marca de camas para mascotas.",
    url: "https://guapeton.pages.dev/",
    image: "/screenshots/guapeton.webp",
  },
  {
    id: "reld",
    name: "Reld Refrigeración",
    rubro: "tiendas",
    description: "Tienda online de equipos e insumos de refrigeración: catálogo por rubro, carrito, cotización y precios en pesos o dólares.",
    url: "https://reld-web-demo.vercel.app/",
    image: "/screenshots/reld.webp",
  },
  {
    id: "boutique-flower-baskets",
    name: "Boutique Flower Baskets",
    rubro: "tiendas",
    description: "Sitio bilingüe (ES/EN) para una florería de Edmonton: galería de trabajos y armado de regalos por WhatsApp.",
    url: "https://boutiqueflowerbaskets.vercel.app/",
    image: "/screenshots/boutique-flowers.webp",
  },
  {
    id: "condes",
    name: "Condes Marketing Digital",
    rubro: "marketing",
    description: "Sitio para una agencia de marketing digital y diseño de Uruguay: servicios, trabajos y presupuesto por WhatsApp.",
    url: "https://condes-demoweb.vercel.app/",
    image: "/screenshots/condes.webp",
  },
  {
    id: "burger-bombys",
    name: "The Burger Bomby's",
    rubro: "gastronomia",
    description: "Hamburguesería de San Miguel: menú con extras, pedido armado a WhatsApp, presupuesto para juntadas y atención con bot.",
    url: "https://the-burger-bombys.vercel.app/",
    image: "/screenshots/burger-bombys.webp",
  },
  {
    id: "lusail-futbol",
    name: "Lusail Fútbol",
    rubro: "deportes",
    description: "Canchas de fútbol 5 y 7 con salón de eventos en Solano: reserva de turnos, escuelitas, cumples y pedido por WhatsApp.",
    url: "https://lusail-futbol.vercel.app/",
    image: "/screenshots/lusail-futbol.webp",
  },
  {
    id: "torneos-el-ceibo",
    name: "Torneos El Ceibo",
    rubro: "deportes",
    description: "Torneos de fútbol F5, F7 y F9: torneo en curso, fixture, partidos en vivo e inscripción de equipos por WhatsApp.",
    url: "https://torneos-elceibo.vercel.app/",
    image: "/screenshots/torneos-el-ceibo.webp",
  },
  {
    id: "dj-panda",
    name: "DJ Panda",
    rubro: "musica",
    description: "Sitio para un DJ de bodas, corporativos y fiestas: servicios, sets y presupuesto por WhatsApp.",
    url: "https://djpanda-aura-demo.vercel.app/",
    image: "/screenshots/djpanda.webp",
  },
  {
    id: "reciclaprop",
    name: "ReciclaProp",
    rubro: "inmobiliarias",
    description: "Plataforma de flipping inmobiliario: búsqueda, calculadora de rentabilidad e IA de diseño.",
    url: "https://recicla-prop-demo.vercel.app/",
    image: "/screenshots/reciclaprop.webp",
  },
  {
    id: "creart-publicidad",
    name: "CreArt Publicidad",
    rubro: "marketing",
    description: "Catálogo para una empresa de publicidad: gigantografía, textil, stands e inflables, con cotización por WhatsApp.",
    url: "https://creart-publicidad.vercel.app/",
    image: "/screenshots/creart.webp",
  },
  {
    id: "guacamaya-music",
    name: "Guacamaya Music",
    rubro: "musica",
    description: "Landing de venta para una agencia de mentoría, distribución y marketing para artistas.",
    url: "https://guacamayomusica.vercel.app/",
    image: "/screenshots/guacamaya.webp",
  },
];

/** Casos reales ya online. Cada uno tiene captura de PC (screenshots/) y de celular (screenshots/mobile/). */
export const realCaseIds = [
  "barby-jeans",
  "srta-wine",
  "castelar-growshop",
  "la-viuda-grow",
  "truno-racing",
  "alma-mates",
  "kawsay-nutrientes",
  "orlux-joyas",
  "twister-seeds",
  "guapeton",
];

/** Alto (en px) de las capturas de página completa, a 1000 px de ancho, en public/screenshots/full. */
const FULL_PAGE_HEIGHTS: Record<string, number> = {
  "alma-mates": 3333,
  "barby-jeans": 3333,
  "castelar-growshop": 3333,
  guapeton: 3333,
  "kawsay-nutrientes": 3333,
  "la-viuda-grow": 3333,
  "orlux-joyas": 2292,
  "srta-wine": 2583,
  "truno-racing": 3333,
  "twister-seeds": 3333,
};

export const fullPageOf = (id: string) =>
  FULL_PAGE_HEIGHTS[id] ? { src: `/screenshots/full/${id}.webp`, width: 1000, height: FULL_PAGE_HEIGHTS[id] } : undefined;

export const rubroLabel = (id: RubroId) => rubros.find((rubro) => rubro.id === id)?.label ?? id;

/** Resuelve un proyecto (web o plataforma) a un formato común para previews. */
export type Showcase = { id: string; name: string; url: string; image: string };

export function findShowcase(id: string): Showcase | undefined {
  const work = works.find((item) => item.id === id);
  if (work) return { id: work.id, name: work.name, url: work.url, image: work.image };
  const project = projects.find((item) => item.id === id && item.enabled);
  if (project) return { id: project.id, name: project.name, url: project.url, image: project.image };
  return undefined;
}
