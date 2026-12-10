import { DELIVERY_DAYS } from "@/data/site-config";

const MESSAGES = [
  `Tu web en ${DELIVERY_DAYS} días`,
  "A medida de tu negocio",
  "Rondas de cambios incluidas",
  "Todo por WhatsApp",
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {MESSAGES.map((message) => (
        <li
          key={message}
          className="flex items-center gap-10 whitespace-nowrap pr-10 font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl"
        >
          {message}
          <span aria-hidden="true" className="h-[2px] w-12 bg-ink" />
        </li>
      ))}
    </ul>
  );
}

/** Franja tipográfica en aqua: es el primer bloque grande de color de la página. */
export default function PromiseStrip() {
  return (
    <section
      aria-label="Lo que prometemos"
      className="on-paper overflow-hidden border-y-[1.5px] border-ink bg-aqua py-5 text-ink sm:py-7"
    >
      <div className="flip-3d">
        <div className="marquee-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
