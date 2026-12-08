import RevealOnScroll from "./RevealOnScroll";

export type Step = { label: string; title: string; description: string; tone: "light" | "aqua" | "dark" };

const TONES = {
  light: { card: "border-paper-line bg-card text-ink", label: "text-ink-3", text: "text-ink-2" },
  aqua: { card: "border-aqua bg-aqua text-ink", label: "text-ink", text: "text-ink" },
  dark: { card: "border-ink bg-ink text-snow", label: "text-aqua", text: "text-dim" },
} as const;

/** Flujo en pasos: tarjetas apiladas con etiqueta mono, unidas por líneas verticales. */
export default function StepStack({ steps }: { steps: Step[] }) {
  return (
    <ol>
      {steps.map((step, index) => {
        const tone = TONES[step.tone];
        return (
          <li key={step.label}>
            {index > 0 && <span aria-hidden="true" className="ml-9 block h-6 w-[2px] bg-ink" />}
            <RevealOnScroll>
              <div className={`rounded-[22px] border-[1.5px] p-6 sm:p-7 ${tone.card}`}>
                <p className={`label ${tone.label}`}>{step.label}</p>
                <h3 className="mt-3 text-xl tracking-[-0.02em] sm:text-2xl">{step.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed sm:text-base ${tone.text}`}>{step.description}</p>
              </div>
            </RevealOnScroll>
          </li>
        );
      })}
    </ol>
  );
}
