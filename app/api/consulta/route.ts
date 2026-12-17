import { isMailEnabled, sendQuoteMail } from "@/lib/mail";

const MAX_BODY = 20_000;
const MAX_MESSAGE = 8_000;
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

/* Freno simple contra envíos en serie. Es por instancia del servidor: alcanza para un formulario. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

const fail = (status: number) => Response.json({ ok: false }, { status });
const clean = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** El formulario largo (HTML estático) pregunta acá si puede mostrar el botón de mail. */
export function GET() {
  return Response.json({ enabled: isMailEnabled() });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return fail(403);
  if (!isMailEnabled()) return fail(503);

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail(413);

  let body: Record<string, unknown>;
  try {
    body = Object(JSON.parse(raw));
  } catch {
    return fail(400);
  }

  // Campo trampa: una persona no lo ve, un bot lo completa. Se responde "ok" y no se envía nada.
  if (clean(body.website)) return Response.json({ ok: true });

  const message = clean(body.message);
  if (message.length < 10 || message.length > MAX_MESSAGE) return fail(400);

  const replyTo = clean(body.replyTo).slice(0, 120);
  const name = clean(body.name).replace(/\s+/g, " ").slice(0, 80);

  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local")) return fail(429);

  try {
    await sendQuoteMail({ name, message, replyTo: EMAIL.test(replyTo) ? replyTo : undefined });
  } catch (error) {
    console.error("No se pudo enviar el pedido por mail:", error instanceof Error ? error.message : error);
    return fail(502);
  }
  return Response.json({ ok: true });
}
