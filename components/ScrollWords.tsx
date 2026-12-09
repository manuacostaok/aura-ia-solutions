import type { CSSProperties } from "react";

/** Texto que se enciende palabra por palabra mientras se baja (ver `.scroll-word` en globals.css). */
export default function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(/\s+/);
  return (
    <p className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="scroll-word"
          style={{ "--i": index, "--n": words.length } as CSSProperties}
        >
          {word}
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
