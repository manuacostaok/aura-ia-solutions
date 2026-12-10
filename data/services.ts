export type PrimaryService = {
  id: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  icon: "web" | "catalog" | "systems";
  rubros: string[];
  /** Proyecto real (data/projects.ts) que se muestra como prueba en el preview. */
  exampleId: string;
};

export const primaryServices: PrimaryService[] = [
  {
    id: "landing",
    title: "Landing o sitio web",
    problem: "Te buscan en Google o Instagram y no encuentran qué hacés, tus fotos ni cómo contactarte.",
    solution: "Un sitio claro, con tu identidad, que muestra tu trabajo y hace que te escriban.",
    result: "Una web que trabaja para vos, no un folleto digital.",
    icon: "web",
    rubros: ["Inmobiliarias", "Fotografía", "Gimnasios", "Artistas", "Estudios"],
    exampleId: "truno-racing",
  },
  {
    id: "carrito-whatsapp",
    title: "Web con carrito a WhatsApp",
    problem: "Tus productos viven en fotos de Instagram y capturas por WhatsApp.",
    solution: "Catálogo con fichas y filtros: tus clientes eligen y el pedido te llega armado por WhatsApp, con el total.",
    result: "Vendés ordenado y recibís pedidos listos para confirmar.",
    icon: "catalog",
    rubros: ["Indumentaria", "Marcas", "Distribuidores", "Florerías"],
    exampleId: "barby-jeans",
  },
  {
    id: "tienda-completa",
    title: "Tienda completa con panel",
    problem: "Vender por mensajes no escala: tomás pedidos, cobrás y controlás stock a mano.",
    solution: "Tienda con carrito, pago online (Mercado Pago) y un panel para gestionar productos y pedidos.",
    result: "Una tienda que vende y se administra sola, desde el celular o la compu.",
    icon: "systems",
    rubros: ["Tiendas", "Marcas propias", "Venta mayorista"],
    exampleId: "guapeton",
  },
];

export type SecondaryService = {
  id: string;
  title: string;
  description: string;
  icon: "automation" | "bot" | "ai" | "saas";
};

export const secondaryServices: SecondaryService[] = [
  {
    id: "automatizaciones",
    title: "Automatización de consultas",
    description: "Respuestas y seguimiento automático para que ninguna consulta se pierda.",
    icon: "automation",
  },
  {
    id: "whatsapp-bots",
    title: "WhatsApp Bots",
    description: "Atención, turnos y pedidos por WhatsApp, también cuando no estás.",
    icon: "bot",
  },
  {
    id: "ia",
    title: "IA aplicada",
    description: "Inteligencia artificial integrada a la atención y a los procesos del negocio.",
    icon: "ai",
  },
  {
    id: "software",
    title: "Software y SaaS a medida",
    description: "Si tu idea necesita algo más grande, la convertimos en producto.",
    icon: "saas",
  },
];
