"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { buildQuoteMessage, getWhatsAppUrl, QUOTE_WEB_TYPES, type QuoteWebType } from "@/data/site-config";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

const fieldClass =
  "w-full min-h-12 rounded-xl border-[1.5px] border-line bg-night px-4 py-3 text-base text-snow placeholder:text-dim/70 focus:border-aqua focus:outline-none";

type Status = "idle" | "sending" | "sent" | "error" | "whatsapp";

/**
 * Con `emailEnabled` el pedido se manda por mail y WhatsApp queda como segunda opción.
 * Sin el envío configurado, solo WhatsApp.
 */
export default function QuoteForm({ emailEnabled }: { emailEnabled: boolean }) {
  const [webType, setWebType] = useState<QuoteWebType>("No sé, aconsejame");
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (status !== "whatsapp") return;
    const timer = setTimeout(() => setStatus("idle"), 6000);
    return () => clearTimeout(timer);
  }, [status]);

  function read(form: HTMLFormElement) {
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const name = value("name");
    const message = buildQuoteMessage({ name, business: value("business"), webType, notes: value("notes") });
    return { name, message, email: value("email"), website: value("website") };
  }

  function openWhatsApp(form: HTMLFormElement) {
    window.open(getWhatsAppUrl(read(form).message), "_blank", "noopener,noreferrer");
    setStatus("whatsapp");
  }

  /** WhatsApp no pide el mail: solo se revisan nombre y rubro. */
  function handleWhatsApp() {
    const form = formRef.current;
    if (!form) return;
    for (const key of ["name", "business"]) {
      const field = form.elements.namedItem(key) as HTMLInputElement;
      if (!field.reportValidity()) return;
    }
    openWhatsApp(form);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!emailEnabled) return openWhatsApp(form);

    const { name, message, email, website } = read(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/consulta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, replyTo: email, website, message: `${message}\nEmail: ${email}` }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const feedback: Record<Status, string> = {
    idle: emailEnabled ? "Te respondemos al mail que nos dejes." : "Se abre WhatsApp con tu mensaje listo para enviar.",
    sending: "Enviando tu pedido...",
    sent: "¡Listo! Recibimos tu pedido y te respondemos por mail.",
    error: "No se pudo enviar. Probá de nuevo o usá WhatsApp.",
    whatsapp: "Si no se abrió, volvé a tocar el botón. Te respondemos por WhatsApp.",
  };

  const check = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} className="draw-check" />
    </svg>
  );

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 text-left">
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

      {emailEnabled && (
        <>
          <label className="block">
            <span className="mb-2 block text-sm font-medium">¿A qué mail te respondemos?</span>
            <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="tunombre@mail.com" className={fieldClass} />
          </label>
          <div aria-hidden="true" className="sr-only">
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
        </>
      )}

      {emailEnabled ? (
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <button type="submit" disabled={status === "sending" || status === "sent"} className="btn btn-primary w-full sm:w-auto">
            {status === "sent" ? check : <ArrowRightIcon className="h-4 w-4" />}
            {status === "sending" ? "Enviando..." : status === "sent" ? "Pedido enviado" : "Enviar pedido"}
          </button>
          <button
            type="button"
            onClick={handleWhatsApp}
            className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-dim underline underline-offset-4 hover:text-snow"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Prefiero mandarlo por WhatsApp
          </button>
        </div>
      ) : (
        <button type="submit" className="btn btn-primary w-full !px-3 !text-sm sm:w-auto sm:!px-7">
          {status === "whatsapp" ? check : <WhatsAppIcon className="h-4 w-4" />}
          {status === "whatsapp" ? "Listo: se abrió WhatsApp" : "Pedir presupuesto por WhatsApp"}
        </button>
      )}
      <p role="status" className="text-sm text-dim">
        {feedback[status]}
      </p>
    </form>
  );
}
