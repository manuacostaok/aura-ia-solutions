"use client";

import { useEffect, useState, type FormEvent } from "react";
import { buildQuoteMessage, getWhatsAppUrl, QUOTE_WEB_TYPES, type QuoteWebType } from "@/data/site-config";
import { WhatsAppIcon } from "./Icons";

const fieldClass =
  "w-full min-h-12 rounded-xl border-[1.5px] border-line bg-night px-4 py-3 text-base text-snow placeholder:text-dim/70 focus:border-aqua focus:outline-none";

export default function QuoteForm() {
  const [webType, setWebType] = useState<QuoteWebType>("No sé, aconsejame");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 6000);
    return () => clearTimeout(timer);
  }, [sent]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = buildQuoteMessage({
      name: String(form.get("name") ?? ""),
      business: String(form.get("business") ?? ""),
      webType,
      notes: String(form.get("notes") ?? ""),
    });
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-left">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium">1. Tu nombre</span>
          <input name="name" type="text" required maxLength={80} autoComplete="name" placeholder="Cómo te llamás" className={fieldClass} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">2. Tu negocio o rubro</span>
          <input name="business" type="text" required maxLength={120} placeholder="Ej: indumentaria, inmobiliaria" className={fieldClass} />
        </label>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">3. ¿Qué tipo de web necesitás?</legend>
        <div className="flex flex-wrap gap-2">
          {QUOTE_WEB_TYPES.map((type) => {
            const isActive = webType === type;
            return (
              <label
                key={type}
                className={`flex min-h-11 cursor-pointer items-center rounded-xl border-[1.5px] px-4 text-sm font-medium ${
                  isActive ? "border-aqua bg-aqua text-ink" : "border-line text-dim hover:border-aqua hover:text-snow"
                }`}
              >
                <input
                  type="radio"
                  name="webType"
                  value={type}
                  checked={isActive}
                  onChange={() => setWebType(type)}
                  className="sr-only"
                />
                {type}
              </label>
            );
          })}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-2 block text-sm font-medium">
          4. ¿Algo más que quieras contarnos? <span className="font-normal text-dim">(opcional)</span>
        </span>
        <textarea
          name="notes"
          rows={3}
          maxLength={600}
          placeholder="Webs que te gustan, qué vendés, para cuándo la necesitás..."
          className={`${fieldClass} resize-none`}
        />
      </label>

      <button type="submit" className="btn btn-primary w-full !px-3 !text-sm sm:w-auto sm:!px-7">
        {sent ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} className="draw-check" />
          </svg>
        ) : (
          <WhatsAppIcon className="h-4 w-4" />
        )}
        {sent ? "Listo: se abrió WhatsApp" : "Pedir presupuesto por WhatsApp"}
      </button>
      <p role="status" className="text-sm text-dim">
        {sent
          ? "Si no se abrió, volvé a tocar el botón. Te respondemos por WhatsApp."
          : "Se abre WhatsApp con tu mensaje listo para enviar."}
      </p>
    </form>
  );
}
