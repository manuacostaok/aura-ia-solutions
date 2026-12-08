type Entry = { from: "cliente" | "agente"; text: string } | { log: string };

const ENTRIES: Entry[] = [
  { from: "cliente", text: "Hola, ¿tienen catálogo?" },
  { log: "02:14 · TRIGGER · mensaje entrante" },
  { log: "02:14 · DECISIÓN · pide el catálogo" },
  { from: "agente", text: "¡Hola! Sí, te lo paso acá. ¿Qué estás buscando?" },
  { log: "02:14 · ACCIÓN · catálogo enviado" },
  { from: "cliente", text: "Necesito algo especial, por cantidad." },
  { log: "02:16 · CONTROL · pasa a una persona" },
  { from: "agente", text: "Eso lo ve el equipo. Ya le aviso y te responden por acá." },
];

/** Ejemplo ilustrativo de cómo atiende un agente: trigger, decisión, acción y control humano. */
export default function ChatLog() {
  return (
    <figure className="rounded-[26px] border-[1.5px] border-line bg-surface p-5 text-snow sm:p-7">
      <figcaption className="label border-b-[1.5px] border-line pb-4 text-dim">Ejemplo de conversación</figcaption>
      <ol className="mt-5 space-y-3">
        {ENTRIES.map((entry) =>
          "log" in entry ? (
            <li key={entry.log} className="font-mono text-[11px] tracking-wide text-dim">
              {entry.log}
            </li>
          ) : (
            <li key={entry.text} className={`flex ${entry.from === "agente" ? "justify-end" : ""}`}>
              <p
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  entry.from === "agente" ? "bg-aqua text-ink" : "bg-bubble"
                }`}
              >
                <span className="sr-only">{entry.from === "agente" ? "Agente: " : "Cliente: "}</span>
                {entry.text}
              </p>
            </li>
          ),
        )}
      </ol>
    </figure>
  );
}
