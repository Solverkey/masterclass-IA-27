import { NextResponse } from "next/server";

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

  // TODO: aquí conecta el destino real de las reservas
  // (email, CRM, Google Sheets, base de datos…).
  console.log("Nueva reserva masterclass IA:", datos);

  return NextResponse.json({ ok: true });
}
