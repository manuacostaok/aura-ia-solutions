type Entry = { step: number } & ({ from: "cliente" | "agente"; text: string } | { log: string });

const ENTRIES: Entry[] = [
  { step: 0, from: "cliente", text: "Hola, ¿tienen catálogo?" },
  { step: 0, log: "02:14 · TRIGGER · mensaje entrante" },
  { step: 1, log: "02:14 · DECISIÓN · pide el catálogo" },
  { step: 1, from: "agente", text: "¡Hola! Sí, te lo paso acá. ¿Qué estás buscando?" },
  { step: 2, log: "02:14 · ACCIÓN · catálogo enviado" },
  { step: 2, from: "cliente", text: "Necesito algo especial, por cantidad." },
  { step: 3, log: "02:16 · CONTROL · pasa a una persona" },
  { step: 3, from: "agente", text: "Eso lo ve el equipo. Ya le aviso y te responden por acá." },
];

/**
 * Ejemplo ilustrativo de cómo atiende un agente: trigger, decisión, acción y control humano.
 * Con `upTo` solo se enciende lo que ya pasó; el resto queda apagado pero ocupa su lugar.
 */
export default function ChatLog({ upTo = 3 }: { upTo?: number }) {
  return (
    <figure className="rounded-[26px] border-[1.5px] border-line bg-surface p-5 text-snow sm:p-7">
      <figcaption className="label border-b-[1.5px] border-line pb-4 text-dim">Ejemplo de conversación</figcaption>
      <ol className="mt-5 space-y-3">
        {ENTRIES.map((entry) => {
          const on = entry.step <= upTo;
          const motion = `transition-all duration-500 ${on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`;
          return "log" in entry ? (
            <li key={entry.log} className={`font-mono text-[11px] tracking-wide text-dim ${motion}`}>
              {entry.log}
            </li>
          ) : (
            <li key={entry.text} className={`flex ${entry.from === "agente" ? "justify-end" : ""} ${motion}`}>
              <p
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  entry.from === "agente" ? "bg-aqua text-ink" : "bg-bubble"
                }`}
              >
                <span className="sr-only">{entry.from === "agente" ? "Agente: " : "Cliente: "}</span>
                {entry.text}
              </p>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
