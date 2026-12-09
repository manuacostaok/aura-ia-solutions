"use client";

import { useEffect, useState } from "react";

const NODES = ["Mensaje", "Agente", "Pedido"];

/** Mini flujo: el nodo activo avanza solo, como un mensaje que se vuelve pedido. */
export default function MiniFlow() {
  const [active, setActive] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((current) => (current + 1) % NODES.length), 1700);
    return () => clearInterval(timer);
  }, []);

  return (
    <ol aria-label="Mensaje, agente, pedido" className="flex max-w-sm items-center">
      {NODES.map((node, index) => (
        <li key={node} className={`flex items-center ${index > 0 ? "flex-1" : ""}`}>
          {index > 0 && (
            <span aria-hidden="true" className="relative h-[1.5px] flex-1 bg-line">
              <span
                className={`absolute inset-y-0 left-0 bg-aqua transition-[width] duration-700 ${
                  index <= active ? "w-full" : "w-0"
                }`}
              />
            </span>
          )}
          <span
            className={`label rounded-xl border-[1.5px] px-3 py-2.5 transition-colors duration-500 ${
              index === active ? "border-aqua bg-aqua text-ink" : "border-line bg-surface text-snow"
            }`}
          >
            {node}
          </span>
        </li>
      ))}
    </ol>
  );
}
