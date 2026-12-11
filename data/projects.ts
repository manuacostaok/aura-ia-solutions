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
  | "deportes"
  | "turismo"
  | "industria"
  | "muebles"
  | "salud"
  | "legal"
  | "energia"
  | "belleza";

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
  { id: "turismo", label: "Turismo y cabañas" },
  { id: "industria", label: "Maquinaria e industria" },
  { id: "muebles", label: "Muebles a medida" },
  { id: "salud", label: "Salud y bienestar" },
  { id: "legal", label: "Abogados y estudios" },
  { id: "energia", label: "Energía solar" },
  { id: "belleza", label: "Barberías y estética" },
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
    id: "jade-burbujas",
    name: "Jade Burbujas",
    rubro: "tiendas",
    description: "Jabones artesanales de glicerina hechos en Segovia, España: colecciones, un armador para diseñar tu jabón y pedidos para bodas, bautizos y empresas, con consulta por WhatsApp.",
    url: "https://jadeburbujas.es/",
    image: "/screenshots/jade-burbujas.webp",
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
    id: "el-contrabandista",
    name: "El Contrabandista",
    rubro: "gastronomia",
    description: "Alfajores artesanales de Santa Clara del Mar desde 1997: carta por categoría, pedido armado a WhatsApp y cajones para regalar.",
    url: "https://alfajores-el-contrabandista.vercel.app/",
    image: "/screenshots/el-contrabandista.webp",
  },
  {
    id: "costa-florentino",
    name: "Costa Florentino",
    rubro: "turismo",
    description: "Complejo de once cabañas frente al Paraná, en Entre Ríos: tipos de cabaña, galería, recorrido del predio y cotización de la estadía.",
    url: "https://costa-florentino.vercel.app/",
    image: "/screenshots/costa-florentino.webp",
  },
  {
    id: "panamerican-vial",
    name: "Panamerican Vial",
    rubro: "industria",
    description: "Venta y alquiler de maquinaria vial: equipos filtrables por tipo, taller propio y pedido de precio por WhatsApp.",
    url: "https://panamerican-vial.vercel.app/",
    image: "/screenshots/panamerican-vial.webp",
  },
  {
    id: "garaje-muebles",
    name: "Garaje Muebles",
    rubro: "muebles",
    description: "Fábrica de muebles a medida en San Juan: trabajos entregados por categoría, cotización y envíos a todo el país.",
    url: "https://garaje-muebles.vercel.app/",
    image: "/screenshots/garaje-muebles.webp",
  },
  {
    id: "dique-loreto",
    name: "Dique Loreto Eventos",
    rubro: "musica",
    description: "Salón de eventos en Dique Luján, Tigre: espacios, fiestas ya realizadas por tipo de evento y presupuesto a medida.",
    url: "https://dique-loreto-eventos.vercel.app/",
    image: "/screenshots/dique-loreto.webp",
  },
  {
    id: "mova-btl",
    name: "MOVA Soluciones BTL",
    rubro: "marketing",
    description: "Activaciones de marca, personal para eventos y contenido para redes: servicios, trabajos y cotización de cada activación.",
    url: "https://mova-soluciones-btl.vercel.app/",
    image: "/screenshots/mova-btl.webp",
  },
  {
    id: "hilos-de-vida",
    name: "Hilos de Vida",
    rubro: "salud",
    description: "Consultorio de psicología en línea y presencial: un selector de motivos que se suma solo al mensaje para agendar la cita.",
    url: "https://hilos-de-vida-psico.vercel.app/",
    image: "/screenshots/hilos-de-vida.webp",
  },
  {
    id: "limache-detailing",
    name: "Limache Detailing",
    rubro: "automotor",
    description: "Limpieza de interiores y tapizados a domicilio en Salta: precios a la vista, pasos para pedir turno y presupuesto por WhatsApp.",
    url: "https://limache-detailing.vercel.app/",
    image: "/screenshots/limache-detailing.webp",
  },
  {
    id: "remeros-rf5",
    name: "RF5 Rooftop",
    rubro: "deportes",
    description: "Fútbol 5 en un rooftop de Tigre: reserva de cancha, torneo en juego con tablas y fixture, e inscripción de equipos por WhatsApp.",
    url: "https://remeros-futbol-5.vercel.app/",
    image: "/screenshots/remeros-rf5.webp",
  },
  {
    id: "abogada-palavecino",
    name: "Brenda Palavecino",
    rubro: "legal",
    description: "Abogada de familia y sucesiones: elegís el área que te preocupa, mirás los temas que acompaña y consultás directo por WhatsApp.",
    url: "https://abogada-palavecino.vercel.app/",
    image: "/screenshots/abogada-palavecino.webp",
  },
  {
    id: "figo-bodegon",
    name: "Figo Bodegón",
    rubro: "gastronomia",
    description: "Bodegón y parrilla en San Miguel: la carta con precios donde armás tu mesa con un toque y la mandás junto con la reserva por WhatsApp.",
    url: "https://figo-bodegon-aura.vercel.app/",
    image: "/screenshots/figo-bodegon.webp",
  },
  {
    id: "peyber-energia",
    name: "PeyBer Energías",
    rubro: "energia",
    description: "Paneles solares en Buenos Aires: una calculadora de ahorro según la factura de luz y presupuesto sin cargo por WhatsApp.",
    url: "https://peyber-energia.vercel.app/",
    image: "/screenshots/peyber-energia.webp",
  },
  {
    id: "tierra-gaucha",
    name: "Tierra Gaucha Brokers",
    rubro: "inmobiliarias",
    description: "Campos, lotes y casas en El Calafate y Santa Cruz: un recorrido que dibuja la ruta al bajar y muestra lo que hay en cada parada.",
    url: "https://tierragauchabrokers.vercel.app/",
    image: "/screenshots/tierra-gaucha.webp",
  },
  {
    id: "farmacia-roma",
    name: "Farmacia Roma",
    rubro: "salud",
    description: "Farmacia de barrio en Villa Martelli desde 1977: obras sociales, ofertas 2x1, ortopedia y pedido con delivery por WhatsApp.",
    url: "https://farmacia-roma-martelli.vercel.app/",
    image: "/screenshots/farmacia-roma.webp",
  },
  {
    id: "chicago-studio",
    name: "Chicago Studio Barber Shop",
    rubro: "belleza",
    description: "Barbería en Cancún: elegís los servicios, los sumás a tu turno y agendás día y hora, con los precios confirmados por WhatsApp.",
    url: "https://chicago-studio-cancun.vercel.app/",
    image: "/screenshots/chicago-studio.webp",
  },
  {
    id: "dj-panda",
    name: "DJ Panda",
    rubro: "musica",
    description: "Sitio para un DJ de bodas, corporativos y fiestas: servicios, sets y presupuesto por WhatsApp.",
    url: "https://djpanda-aura-demo.vercel.app/",
    image: "/screenshots/djpanda.webp",
  },
];

/**
 * Casos reales ya online. Cada uno tiene captura de PC (screenshots/) y de celular (screenshots/mobile/).
 * El orden importa: el primero es la web principal (con la que termina el hero y que abre la lista de casos);
 * después van de las más finas a las más simples.
 */
export const realCaseIds = [
  "alma-mates",
  "barby-jeans",
  "orlux-joyas",
  "jade-burbujas",
  "castelar-growshop",
  "srta-wine",
  "la-viuda-grow",
  "kawsay-nutrientes",
  "truno-racing",
  "guapeton",
  "twister-seeds",
];

/** Alto (en px) de las capturas de página completa, a 1000 px de ancho, en public/screenshots/full. */
const FULL_PAGE_HEIGHTS: Record<string, number> = {
  "alma-mates": 3333,
  "barby-jeans": 3333,
  "castelar-growshop": 3333,
  guapeton: 3333,
  "jade-burbujas": 3333,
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
