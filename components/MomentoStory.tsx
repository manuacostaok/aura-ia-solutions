"use client";

import Image from "next/image";
import ScrollStory, { type StoryStep } from "./ScrollStory";

const STEPS: StoryStep[] = [
  {
    id: "qr",
    label: "En la mesa",
    title: "Un QR en el centro de cada mesa",
    description: "Los invitados lo escanean con la cámara del celular y entran a la web de la fiesta. Sin descargar nada y sin registrarse.",
  },
  {
    id: "subir",
    label: "En el celular",
    title: "Suben fotos y juegan la trivia por mesas",
    description: "Cada foto se sube en calidad original. Mientras tanto, la trivia suma puntos para la mesa de cada uno.",
  },
  {
    id: "pantalla",
    label: "En el salón",
    title: "La pantalla las pasa en vivo",
    description: "Cada foto aparece en la pantalla grande apenas llega, y después queda el álbum para que todos lo descarguen.",
  },
];

const IMAGES = [
  { src: "/screenshots/momento-qr.webp", alt: "Tarjeta de mesa con el código QR de la fiesta" },
  { src: "/screenshots/momento.webp", alt: "Web de la fiesta en el celular de los invitados, con contador de fotos y mensajes" },
  { src: "/screenshots/momento-pantalla.webp", alt: "Pantalla del salón mostrando las fotos de los invitados en vivo" },
];

/** Momento: de la mesa a la pantalla. Sección anclada: el panel cambia con el paso que se lee. */
export default function MomentoStory() {
  return (
    <ScrollStory
      steps={STEPS}
      panel={(active) => (
        <div className="lid-stage">
          <div className="relative aspect-[8/5] overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-night">
            {IMAGES.map((image, index) => (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 520px, 90vw"
                className={`object-cover transition-opacity duration-500 ${index === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            <span className="label absolute left-3 top-3 rounded-[3px] bg-aqua px-2 py-1 text-ink">Demo de fiesta</span>
          </div>
        </div>
      )}
    />
  );
}
