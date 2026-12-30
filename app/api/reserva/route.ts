import { NextResponse } from "next/server";
import { sendReservaEmails } from "@/lib/emails";

const OBLIGATORIOS = ["nombre", "empresa", "email", "privacidad"];

export async function POST(req: Request) {
  let datos: Record<string, unknown>;
  try {
    datos = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON no válido" }, { status: 400 });
  }

  const faltan = OBLIGATORIOS.filter((k) => !datos[k]);
  if (faltan.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Faltan campos", campos: faltan },
      { status: 400 },
    );
  }

  const reserva = {
    nombre: String(datos.nombre),
    empresa: String(datos.empresa),
    email: String(datos.email),
    telefono: datos.telefono ? String(datos.telefono) : undefined,
    personas: datos.personas ? String(datos.personas) : "1",
    tarea: datos.tarea ? String(datos.tarea) : undefined,
  };

  try {
    await sendReservaEmails(reserva);
  } catch (error) {
    console.error("No se pudo enviar el aviso de reserva:", error);
    return NextResponse.json(
      { ok: false, error: "No se pudo enviar la reserva" },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
