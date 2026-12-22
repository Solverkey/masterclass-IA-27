import type { Payload } from "payload";
import { getMasterclass } from "@/lib/masterclass";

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

export async function sendReservaEmails(payload: Payload, reserva: ReservaEmail) {
  if (!process.env.RESEND_API_KEY) {
    payload.logger.warn(
      "RESEND_API_KEY no está configurada: la reserva se guardó, pero no se envió el email.",
    );
    return;
  }

  const evento = await getMasterclass();
  const nombre = escapeHtml(reserva.nombre);
  const empresa = escapeHtml(reserva.empresa);
  const email = escapeHtml(reserva.email);
  const telefono = reserva.telefono ? escapeHtml(reserva.telefono) : "—";
  const personas = escapeHtml(reserva.personas);
  const tarea = reserva.tarea ? escapeHtml(reserva.tarea) : "—";
  const cuando = escapeHtml(evento.cuando);
  const hora = escapeHtml(evento.hora);
  const duracion = escapeHtml(evento.duracion);
  const lugar = escapeHtml(evento.lugar);
  const direccion = escapeHtml(evento.direccion);
  const avisos = notifyAddresses();

  const confirmacionHtml = layout(
    "Plaza reservada",
    `<p style="margin:0 0 16px;">Hola ${nombre},</p>
     <p style="margin:0 0 16px;">Te hemos apuntado a la masterclass de IA. Estos son los datos:</p>
     <p style="margin:0 0 8px;"><strong>Cuándo:</strong> ${cuando}</p>
     <p style="margin:0 0 8px;"><strong>Hora:</strong> ${hora}</p>
     <p style="margin:0 0 8px;"><strong>Duración:</strong> ${duracion}</p>
     <p style="margin:0 0 16px;"><strong>Dónde:</strong> ${direccion}</p>
     <p style="margin:0;">Si necesitas cambiar algo, responde a este email.</p>`,
  );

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

  const resultados = await Promise.allSettled([
    payload.sendEmail({
      to: reserva.email,
      replyTo: avisos[0],
      subject: `Plaza reservada · Masterclass de IA · ${evento.cuando}`,
      html: confirmacionHtml,
      text: `Hola ${reserva.nombre},\n\nTe hemos apuntado a la masterclass de IA.\n\nCuándo: ${evento.cuando}\nHora: ${evento.hora}\nDuración: ${evento.duracion}\nDónde: ${evento.direccion}\n\nSi necesitas cambiar algo, responde a este email.`,
    }),
    payload.sendEmail({
      to: avisos,
      replyTo: reserva.email,
      subject: `Nueva reserva · ${reserva.nombre} · ${reserva.empresa}`,
      html: avisoHtml,
      text: `Nueva inscripción\n\nNombre: ${reserva.nombre}\nEmpresa: ${reserva.empresa}\nEmail: ${reserva.email}\nTeléfono: ${reserva.telefono || "—"}\nPersonas: ${reserva.personas}\nTarea: ${reserva.tarea || "—"}\nEvento: ${evento.cuando} · ${evento.hora} · ${evento.lugar}`,
    }),
  ]);

  for (const resultado of resultados) {
    if (resultado.status === "rejected") {
      payload.logger.error({
        err: resultado.reason,
        msg: "No se pudo enviar un email de reserva con Resend",
      });
    }
  }
}
