import Image from "next/image";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/data/site-config";
import { works, type Project } from "@/data/projects";
import { ArrowRightIcon } from "./Icons";
import ProductCard from "./ProductCard";
import Tilt from "./Tilt";

const MENU_POINTS = [
  "Carta con QR en cada mesa, sin descargar nada",
  "El pedido le llega armado al local por WhatsApp",
  "La comanda sale para la cocina",
  "Un bot que atiende las consultas",
];

/**
 * Dos rubros que piden sistema y no solo web: canchas (alquiler, turnos y torneos) y
 * locales gastronómicos (carta con QR por mesa, comanda y bot). Ambos se muestran con demos reales.
 */
export default function LocalesStory({ canchas }: { canchas: Project[] }) {
  const burger = works.find((work) => work.id === "burger-bombys");

  return (
    <div className="mt-24 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:gap-16">
      <div>
        <p className="label text-ink-3">Bares y restaurantes</p>
        <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          La carta en un QR, y el pedido directo a la cocina.
        </h3>
        <p className="mt-3 text-base text-ink-2 sm:text-lg">
          El cliente abre la carta desde su celular y pide. Si cambia un precio o se termina un plato, lo actualizás
          una vez y no reimprimís nada.
        </p>

        <ul className="mt-6 space-y-2">
          {MENU_POINTS.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-ink-2 sm:text-base">
              <span aria-hidden="true" className="mt-[11px] h-[2px] w-3 shrink-0 bg-ink" />
              {point}
            </li>
          ))}
        </ul>

        {burger && (
          <Tilt className="mt-8 block" max={5}>
            <a
              href={burger.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-[22px] border-[1.5px] border-paper-line bg-card p-3 text-ink transition-colors hover:border-ink"
            >
              <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border-[1.5px] border-paper-line">
                <Image
                  src={burger.image}
                  alt={`Captura de pantalla de ${burger.name}`}
                  fill
                  sizes="(min-width: 1024px) 380px, 90vw"
                  className="object-cover object-top"
                />
              </span>
              <span className="flex items-center justify-between gap-3 px-2 pb-1 pt-4">
                <span>
                  <span className="label block text-ink-3">DEMO</span>
                  <span className="mt-1 block font-display text-lg font-bold tracking-[-0.02em]">{burger.name}</span>
                </span>
                <span className="flex items-center gap-2 text-sm font-semibold">
                  Ver la demo
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </a>
          </Tilt>
        )}

        <a
          href={getWhatsAppUrl(WHATSAPP_MESSAGES.menuQr)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ink mt-6"
        >
          Quiero mi menú con QR
          <ArrowRightIcon className="h-4 w-4" />
        </a>
      </div>

      <div className="border-t-[1.5px] border-ink pt-8 lg:border-l-[1.5px] lg:border-t-0 lg:pl-12 lg:pt-0">
        <p className="label text-ink-3">Canchas y complejos</p>
        <h3 className="mt-3 max-w-xl font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          Alquilá canchas, llená turnos y organizá torneos.
        </h3>
        <p className="mt-3 max-w-xl text-base text-ink-2 sm:text-lg">
          Que reserven desde el celular en vez de escribirte por WhatsApp a cada hora, y que cada torneo tenga su
          inscripción, sus cruces y sus resultados en un solo lugar.
        </p>
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {canchas.map((project) => (
            <li key={project.id} className="flex">
              <Tilt className="flex w-full" max={5}>
                <ProductCard project={project} />
              </Tilt>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
