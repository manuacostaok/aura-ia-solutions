import { DELIVERY_DAYS } from "./site-config";

export type ProcessStep = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    id: "elegimos",
    number: "01",
    title: "Elegimos juntos",
    description: "Charlamos por WhatsApp y definimos qué tipo de web necesita tu negocio para vender.",
  },
  {
    id: "contenido",
    number: "02",
    title: "Nos pasás tu contenido",
    description: "Logo, fotos y textos. Te guiamos para que sepas qué enviar y cómo.",
  },
  {
    id: "diseno",
    number: "03",
    title: "Diseñamos tu web",
    description: "La armamos con tu identidad de marca y te mostramos los avances por WhatsApp.",
  },
  {
    id: "cambios",
    number: "04",
    title: "Rondas de cambios",
    description: "Ajustamos lo que haga falta hasta que quede como la imaginaste.",
  },
  {
    id: "online",
    number: "05",
    title: "Sale online",
    description: `Publicamos tu web, lista para recibir clientes. Todo, en ${DELIVERY_DAYS} días.`,
  },
];

export type Differentiator = {
  id: string;
  title: string;
  description: string;
};

export const differentiators: Differentiator[] = [
  {
    id: "trato-directo",
    title: "Trato directo",
    description: "Hablás con quien desarrolla, no con un intermediario que traduce el pedido.",
  },
  {
    id: "productos-propios",
    title: "Todo lo que mostramos funciona",
    description: "Cada sitio y plataforma de esta página está online: podés abrirlo y usarlo ahora.",
  },
  {
    id: "medida",
    title: "Hecho a medida",
    description: "Nada de plantillas genéricas. Cada web se piensa para tu negocio y tu rubro puntual.",
  },
  {
    id: "comunicacion",
    title: "Comunicación clara",
    description: "Todo por WhatsApp, con tiempos y alcance definidos desde el principio.",
  },
];
