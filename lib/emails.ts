import { EVENTO } from "@/lib/evento";

export type ReservaEmail = {
  nombre: string;
  empresa: string;
  email: string;
  telefono?: string;
  personas: string;
  tarea?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const AVISOS_POR_DEFECTO = [
  "comercial@solverkey.es",
  "david.olivan@solverkey.es",
];

function notifyAddresses() {
  const fromEnv = process.env.RESEND_NOTIFY_EMAIL?.split(",")
    .map((email) => email.trim())
    .filter(Boolean);
  return fromEnv?.length ? fromEnv : AVISOS_POR_DEFECTO;
}

function layout(title: string, body: string) {
  return `<!DOCTYPE html>
<html lang="es">
  <body style="margin:0;padding:0;background:#faf9f5;font-family:Poppins,Arial,sans-serif;color:#141533;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#faf9f5;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#141533;border-radius:24px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 8px;color:#db495e;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;">
                Circular Universe
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 24px;color:#ffffff;font-size:28px;line-height:1.2;font-weight:700;">
                ${title}
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 32px;color:#faf9f5;font-size:16px;line-height:1.6;">
                ${body}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function sendReservaEmails(reserva: ReservaEmail) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY no está configurada");
  }

  const nombre = escapeHtml(reserva.nombre);
  const empresa = escapeHtml(reserva.empresa);
  const email = escapeHtml(reserva.email);
  const telefono = reserva.telefono ? escapeHtml(reserva.telefono) : "—";
  const personas = escapeHtml(reserva.personas);
  const tarea = reserva.tarea ? escapeHtml(reserva.tarea) : "—";
  const cuando = escapeHtml(EVENTO.cuando);
  const hora = escapeHtml(EVENTO.hora);
  const lugar = escapeHtml(EVENTO.lugar);
  const avisos = notifyAddresses();
  const fromEmail = process.env.RESEND_FROM_EMAIL || "masterclass@holasoyskai.com";
  const fromName = process.env.RESEND_FROM_NAME || "Circular Universe";

  const avisoHtml = layout(
    "Nueva inscripción",
    `<p style="margin:0 0 8px;"><strong>Nombre:</strong> ${nombre}</p>
     <p style="margin:0 0 8px;"><strong>Empresa:</strong> ${empresa}</p>
     <p style="margin:0 0 8px;"><strong>Email:</strong> ${email}</p>
     <p style="margin:0 0 8px;"><strong>Teléfono:</strong> ${telefono}</p>
     <p style="margin:0 0 8px;"><strong>Personas:</strong> ${personas}</p>
     <p style="margin:0 0 8px;"><strong>Tarea:</strong> ${tarea}</p>
     <p style="margin:0;"><strong>Evento:</strong> ${cuando} · ${hora} · ${lugar}</p>`,
  );

  const respuesta = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${fromName} <${fromEmail}>`,
      to: avisos,
      reply_to: reserva.email,
      subject: `Nueva reserva · ${reserva.nombre} · ${reserva.empresa}`,
      html: avisoHtml,
      text: `Nueva inscripción\n\nNombre: ${reserva.nombre}\nEmpresa: ${reserva.empresa}\nEmail: ${reserva.email}\nTeléfono: ${reserva.telefono || "—"}\nPersonas: ${reserva.personas}\nTarea: ${reserva.tarea || "—"}\nEvento: ${EVENTO.cuando} · ${EVENTO.hora} · ${EVENTO.lugar}`,
    }),
  });

  if (!respuesta.ok) {
    const detalle = await respuesta.text();
    throw new Error(`Resend respondió ${respuesta.status}: ${detalle}`);
  }
}
