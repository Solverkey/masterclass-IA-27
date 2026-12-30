"use client";

import { FormEvent, useState } from "react";

type Estado = "idle" | "enviando" | "ok" | "error";

export default function ReservaForm() {
  const [estado, setEstado] = useState<Estado>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = Object.fromEntries(new FormData(form).entries());
    setEstado("enviando");
    try {
      const res = await fetch("/api/reserva", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      if (!res.ok) throw new Error("Error al enviar");
      setEstado("ok");
      form.reset();
    } catch {
      setEstado("error");
    }
  }

  if (estado === "ok") {
    return (
      <div className="form form--ok" role="status">
        <h3>¡Plaza reservada!</h3>
        <p>
          Hemos recibido tus datos. El equipo de Circular Universe se pondrá
          en contacto contigo para confirmar la plaza.
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="field">
        Nombre y apellidos *
        <input className="input" name="nombre" type="text" autoComplete="name" required />
      </label>

      <label className="field">
        Empresa *
        <input className="input" name="empresa" type="text" autoComplete="organization" required />
      </label>

      <div className="row">
        <label className="field">
          Email *
          <input className="input" name="email" type="email" autoComplete="email" required />
        </label>
        <label className="field">
          Teléfono
          <input className="input" name="telefono" type="tel" autoComplete="tel" />
        </label>
      </div>

      <label className="field">
        ¿Cuántas personas venís? *
        <select className="input" name="personas" defaultValue="1">
          <option value="1">1 persona</option>
          <option value="2">2 personas</option>
          <option value="3">3 personas</option>
          <option value="4">4 personas</option>
        </select>
      </label>

      <label className="field">
        ¿Qué tarea te gustaría dejar de hacer? (opcional)
        <textarea className="input" name="tarea" rows={3} />
      </label>

      <label className="consent">
        <input type="checkbox" name="privacidad" required />
        <span>
          He leído y acepto la <a href="#">política de privacidad</a> y que mis
          datos se usen para gestionar mi inscripción.
        </span>
      </label>

      <button className="btn btn--block" type="submit" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando…" : "Reservar mi plaza"}
      </button>

      {estado === "error" && (
        <p className="formError" role="alert">
          No hemos podido enviar tu reserva. Inténtalo de nuevo en unos
          minutos.
        </p>
      )}
    </form>
  );
}
