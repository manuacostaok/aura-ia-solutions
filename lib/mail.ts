import nodemailer from "nodemailer";

/** A quién le llegan los pedidos de los formularios. Solo vive en el servidor. */
const RECIPIENTS = ["aurasoftsolutions@hotmail.com", "manuacostaok@gmail.com"];

/*
 * Variables de entorno (en Vercel: Settings > Environment Variables):
 *   GMAIL_USER          cuenta que envía
 *   GMAIL_APP_PASSWORD  contraseña de aplicación de esa cuenta (no la contraseña normal)
 *   SMTP_HOST, SMTP_PORT  opcionales, solo si se cambia de proveedor
 */
const user = () => process.env.GMAIL_USER?.trim() ?? "";
const pass = () => process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "") ?? "";

/** Sin las variables, los formularios muestran solo WhatsApp: nunca un botón que no envía. */
export const isMailEnabled = () => Boolean(user() && pass());

export async function sendQuoteMail({ name, message, replyTo }: { name: string; message: string; replyTo?: string }) {
  const port = Number(process.env.SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: user(), pass: pass() },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });

  await transport.sendMail({
    from: { name: "Web de Aura", address: user() },
    to: RECIPIENTS,
    replyTo,
    subject: name ? `Nuevo pedido de web: ${name}` : "Nuevo pedido de web",
    text: message,
  });
}
