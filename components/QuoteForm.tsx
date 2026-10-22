"use client";

import { useState, type FormEvent } from "react";
import { buildQuoteMessage, getWhatsAppUrl, QUOTE_WEB_TYPES, type QuoteWebType } from "@/data/site-config";
import { WhatsAppIcon } from "./Icons";

const fieldClass =
  "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-violet/60 focus:outline-none";

export default function QuoteForm() {
  const [webType, setWebType] = useState<QuoteWebType>("No sé, aconsejame");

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
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-foreground/90">1. Tu nombre</span>
          <input name="name" type="text" required maxLength={80} autoComplete="name" placeholder="Cómo te llamás" className={fieldClass} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-foreground/90">2. Tu negocio o rubro</span>
          <input name="business" type="text" required maxLength={120} placeholder="Ej: indumentaria, inmobiliaria" className={fieldClass} />
        </label>
      </div>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold text-foreground/90">3. ¿Qué tipo de web necesitás?</legend>
        <div className="flex flex-wrap gap-2">
          {QUOTE_WEB_TYPES.map((type) => {
            const isActive = webType === type;
            return (
              <label
                key={type}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-violet ${
                  isActive
                    ? "border-transparent bg-foreground text-background"
                    : "border-border bg-background/40 text-muted hover:border-border-strong hover:text-foreground"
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
        <span className="mb-1.5 block text-xs font-semibold text-foreground/90">
          4. ¿Algo más que quieras contarnos? <span className="font-normal text-muted/70">(opcional)</span>
        </span>
        <textarea
          name="notes"
          rows={3}
          maxLength={600}
          placeholder="Webs que te gustan, qué vendés, para cuándo la necesitás..."
          className={`${fieldClass} resize-none`}
        />
      </label>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background shadow-[0_0_50px_-10px_rgba(139,107,255,0.7)] transition-transform hover:scale-[1.02] sm:w-auto"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Pedir presupuesto por WhatsApp
      </button>
      <p className="text-xs text-muted/70">Se abre WhatsApp con tu mensaje listo para enviar.</p>
    </form>
  );
}
