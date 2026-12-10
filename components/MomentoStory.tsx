"use client";

import Image from "next/image";
import ScrollStory, { type StoryStep } from "./ScrollStory";

const STEPS: StoryStep[] = [
  {
    id: "qr",
    label: "En la mesa",
    title: "Un QR en el centro de cada mesa",
    description: "Lo escanean con la cámara del celular, entran a la web de la fiesta y suben sus fotos. Sin descargar nada y sin registrarse.",
  },
  {
    id: "pantalla",
    label: "En el salón",
    title: "La pantalla las pasa en vivo",
    description: "Cada foto que suben aparece en la pantalla grande, mezclada con las fotos de la historia de los festejados.",
  },
  {
    id: "trivia",
    label: "En las mesas",
    title: "Una trivia que suma puntos por mesa",
    description: "¿Cuánto conocés a los festejados? Cada acierto suma para tu mesa y se ve el ranking en vivo.",
  },
  {
    id: "mensajes",
    label: "En la fiesta",
    title: "Mensajes para escuchar después",
    description: "Palabras, audios y videos de los invitados para los festejados, guardados para cuando termine la noche.",
  },
  {
    id: "guardado",
    label: "Después",
    title: "Todo queda guardado",
    description: "A la semana, la familia recibe la web-recuerdo con la historia, todas las fotos, los audios y un video resumen.",
  },
];

const IMAGES = [
  { src: "/screenshots/momento-qr.webp", alt: "Tarjeta de mesa con el código QR de la fiesta" },
  { src: "/screenshots/momento-pantalla.webp", alt: "Pantalla del salón pasando las fotos de los invitados en vivo" },
  { src: "/screenshots/momento-trivia.webp", alt: "Trivia por mesas con una foto y cuatro opciones de respuesta" },
  { src: "/screenshots/momento-mensajes.webp", alt: "Mensajes, audios y videos que dejan los invitados" },
  { src: "/screenshots/momento-guardado.webp", alt: "Web-recuerdo que recibe la familia con todo lo de la fiesta" },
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
