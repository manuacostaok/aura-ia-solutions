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
        <li key={message} className="label flex items-center gap-8 whitespace-nowrap pr-8 text-snow">
          {message}
          <span aria-hidden="true" className="h-[1.5px] w-10 bg-aqua" />
        </li>
      ))}
    </ul>
  );
}

export default function PromiseStrip() {
  return (
    <section aria-label="Lo que prometemos" className="overflow-hidden border-y-[1.5px] border-line bg-surface py-5">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
