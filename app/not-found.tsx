import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Página no encontrada — Aura Soft Solutions",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <LogoMark className="h-24 w-24 text-aqua" />
      <p className="label mt-8 text-dim">Error 404</p>
      <h1 className="mt-3 text-[clamp(2rem,6vw,3.5rem)] leading-[1.05] tracking-[-0.03em]">
        Esta página no tiene <span className="text-aqua">señal</span>.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-dim">
        El link que abriste no existe o se movió. Volvé al inicio y seguimos desde ahí.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Volver al inicio
      </Link>
    </main>
  );
}
