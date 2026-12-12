const MESSAGES = [
  { from: "cliente", text: "Hola, ¿tienen catálogo?" },
  { from: "agente", text: "¡Hola! Sí, te lo paso acá. ¿Qué estás buscando?" },
  { from: "cliente", text: "Necesito algo especial, por cantidad." },
  { from: "agente", text: "Eso lo ve el equipo. Ya le aviso y te responden por acá." },
];

/** Ejemplo ilustrativo de cómo contesta el agente, y cuándo le pasa la consulta a una persona. */
export default function ChatLog() {
  return (
    <figure className="rounded-[26px] border-[1.5px] border-line bg-surface p-5 text-snow sm:p-7">
      <figcaption className="label border-b-[1.5px] border-line pb-4 text-dim">Ejemplo de conversación · 02:14</figcaption>
      <ol className="mt-5 space-y-3">
        {MESSAGES.map((message) => (
          <li key={message.text} className={`flex ${message.from === "agente" ? "justify-end" : ""}`}>
            <p
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                message.from === "agente" ? "bg-aqua text-ink" : "bg-bubble"
              }`}
            >
              <span className="sr-only">{message.from === "agente" ? "Agente: " : "Cliente: "}</span>
              {message.text}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
