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
          className="flex items-center gap-6 whitespace-nowrap pr-6 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80 sm:gap-8 sm:pr-8 sm:text-sm"
        >
          {message}
          <span aria-hidden="true" className="text-violet">
            ✹
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function PromiseStrip() {
  return (
    <section aria-label="Lo que prometemos" className="relative border-y border-border/60 py-4">
      <div className="marquee-fade overflow-hidden">
        <div className="marquee-track" style={{ animationDuration: "28s" }}>
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
