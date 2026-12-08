import type { CSSProperties } from "react";
import { DELIVERY_DAYS, siteConfig } from "@/data/site-config";
import { ArrowRightIcon } from "./Icons";
import NeuralGalaxy from "./NeuralGalaxy";
import { works } from "@/data/projects";
import RotatingWord from "./RotatingWord";
import SitesOrbit from "./SitesOrbit";

const step = (index: number) => ({ "--i": index }) as CSSProperties;

const ORBIT_IDS = [
  "barby-jeans",
  "srta-wine",
  "castelar-growshop",
  "la-viuda-grow",
  "truno-racing",
  "alma-mates",
  "kawsay-nutrientes",
  "orlux-joyas",
  "twister-seeds",
  "guapeton",
];

const orbitSites = ORBIT_IDS.flatMap((id) => {
  const work = works.find((item) => item.id === id);
  return work ? [{ id: work.id, name: work.name, image: work.image, url: work.url }] : [];
});

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 pt-24 pb-16 text-center sm:px-8"
    >
      <div className="relative z-10 flex w-full flex-col items-center">
        <div
          style={step(0)}
          className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background-elevated/60 px-4 py-1.5 text-xs font-medium tracking-wide text-muted backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          {siteConfig.brand} · {siteConfig.tagline}
        </div>

        <h1
          style={step(1)}
          className="hero-in mx-auto max-w-4xl font-bold leading-[1.08] tracking-tight text-foreground [text-shadow:0_2px_32px_rgba(5,5,7,0.9)]"
        >
          <span className="block text-4xl sm:text-6xl">Tu web a medida en {DELIVERY_DAYS} días</span>
          <span className="mt-1 block whitespace-nowrap text-[clamp(1.6rem,6.6vw,3.6rem)]">
            para <RotatingWord />
          </span>
        </h1>

        <p
          style={step(2)}
          className="hero-in mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          <strong className="font-semibold text-foreground">{siteConfig.promise}</strong> {siteConfig.subheadline}
        </p>

        <div style={step(3)} className="hero-in relative mt-6 w-full sm:mt-8">
          <NeuralGalaxy className="left-1/2 top-1/2 z-[2] h-[230%] w-screen -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,#000_50%,transparent_100%)]" />
          <SitesOrbit sites={orbitSites} />
        </div>

        <div
          style={step(4)}
          className="hero-in mt-4 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:justify-center"
        >
          <a
            href="#presupuesto"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-[0_0_40px_-10px_rgba(139,107,255,0.6)] transition-transform hover:scale-[1.03] sm:w-auto"
          >
            Pedir presupuesto
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          <a
            href="#desarrollos"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-background-elevated/50 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:border-violet/50 sm:w-auto"
          >
            Ver trabajos
            <ArrowRightIcon className="h-4 w-4 rotate-90" />
          </a>
        </div>

        <p style={step(5)} className="hero-in mt-6 text-xs text-muted/70 sm:text-sm">
          Landing, web con carrito a WhatsApp o tienda completa. Te respondemos por WhatsApp.
        </p>
      </div>
    </section>
  );
}
