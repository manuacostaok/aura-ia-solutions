import { DELIVERY_PHRASE, PRICE_FROM } from "./site-config";

export type FaqItem = {
  id: string;
  question: string;
  /** Texto plano: se usa tal cual en la página y en los datos estructurados para Google. */
  answer: string;
};

/** Preguntas frecuentes. Lo que se promete acá tiene que coincidir con lo que se hace: editarlo en un solo lugar. */
export const faqItems: FaqItem[] = [
  {
    id: "precio",
    question: "¿Cuánto cuesta una página web?",
    answer: `Desde ${PRICE_FROM}. El precio final depende del tipo de web (sitio simple, catálogo o tienda), de cuántas secciones lleva y de si sumás funciones a medida. El precio está en dólares: en pesos es un aproximado al dólar oficial del día y el monto se confirma en el presupuesto. Contanos qué necesitás y te lo pasamos por WhatsApp.`,
  },
  {
    id: "pago",
    question: "¿Cómo se paga?",
    answer:
      "En dos partes: el 50% cuando confirmás el trabajo y el 50% restante cuando te entregamos la web. Los medios de pago los coordinamos por WhatsApp.",
  },
  {
    id: "plazo",
    question: "¿En cuánto tiempo está lista?",
    answer: `En ${DELIVERY_PHRASE}, una vez que nos pasás el logo, las fotos y los textos. Te vamos mostrando los avances por WhatsApp.`,
  },
  {
    id: "contenido",
    question: "¿Qué tengo que darles para empezar?",
    answer:
      "Tu logo, fotos y textos de lo que ofrecés. No hace falta que esté todo perfecto: te guiamos para que sepas qué enviar y cómo.",
  },
  {
    id: "cambios",
    question: "¿Y si algo no me convence?",
    answer:
      "Las rondas de cambios están incluidas: ajustamos lo que haga falta hasta que quede como la imaginaste. Las funciones o secciones nuevas que no estaban pactadas se cotizan aparte.",
  },
  {
    id: "dominio",
    question: "¿Qué pasa con el dominio (el .com.ar)?",
    answer:
      "El dominio se registra a tu nombre y lo pagás vos directamente, en NIC Argentina (suele costar entre $8.000 y $10.000 por año). Si ya tenés uno, usamos ese.",
  },
  {
    id: "panel",
    question: "¿Puedo editar yo la web, cargar productos o cambiar precios?",
    answer:
      "Sí: podemos sumarle un panel de gestión para que cargues productos, precios y fotos sin depender de nadie. Se cotiza aparte del sitio.",
  },
  {
    id: "zona",
    question: "¿Trabajan con negocios de todo el país?",
    answer:
      "Sí, con negocios de toda Argentina. Todo el proceso es por WhatsApp y online, así que no importa en qué provincia estés.",
  },
];
