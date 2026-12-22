"use client";

import { useEffect, useState } from "react";

const CATALOGO = [
  { text: "Clasificar 24 correos", meta: "12 min" },
  { text: "Pasar pedidos al Excel", meta: "25 min" },
  { text: "Resumir la reunión", meta: "18 min" },
  { text: "Actualizar el CRM", meta: "15 min" },
  { text: "Preparar el informe semanal", meta: "30 min" },
  { text: "Confirmar citas de mañana", meta: "10 min" },
  { text: "Pasar facturas a PDF", meta: "20 min" },
  { text: "Responder presupuestos", meta: "16 min" },
  { text: "Ordenar albaranes", meta: "14 min" },
  { text: "Revisar el stock bajo", meta: "11 min" },
];

type TaskState = "in" | "idle" | "done" | "out";

type Task = {
  id: number;
  text: string;
  meta: string;
  state: TaskState;
};

function wait(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export default function HeroVisual() {
  const [tasks, setTasks] = useState<Task[]>(() =>
    CATALOGO.slice(0, 3).map((task, index) => ({
      ...task,
      id: index,
      state: "idle" as const,
    })),
  );
  const [badge, setBadge] = useState(3);
  const [notice, setNotice] = useState("3 tareas nuevas");
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      setTasks((current) => current.map((task) => ({ ...task, state: "done" })));
      setNotice("Tareas resueltas");
      return;
    }

    let cancelled = false;
    let catalogIndex = 3;
    let nextId = 3;

    async function loop() {
      while (!cancelled) {
        await wait(1500);
        if (cancelled) return;

        setTasks((current) => {
          const idleIndexes = current
            .map((task, index) => (task.state === "idle" ? index : -1))
            .filter((index) => index !== -1);
          if (idleIndexes.length === 0) return current;
          const index =
            idleIndexes[Math.floor(Math.random() * idleIndexes.length)];
          return current.map((task, taskIndex) =>
            taskIndex === index ? { ...task, state: "done" } : task,
          );
        });
        setBadge((count) => Math.max(1, count - 1));
        setNotice("Tarea resuelta");

        await wait(850);
        if (cancelled) return;

        setTasks((current) =>
          current.map((task) =>
            task.state === "done" ? { ...task, state: "out" } : task,
          ),
        );

        await wait(320);
        if (cancelled) return;

        const incoming = CATALOGO[catalogIndex % CATALOGO.length];
        catalogIndex += 1;
        nextId += 1;

        setBadge((count) => count + 1);
        setNotice(`Nueva: ${incoming.text}`);
        setPulse(true);
        setTasks((current) =>
          [
            { ...incoming, id: nextId, state: "in" as const },
            ...current.filter((task) => task.state !== "out"),
          ].slice(0, 3),
        );

        await wait(420);
        if (cancelled) return;

        setTasks((current) =>
          current.map((task) =>
            task.state === "in" ? { ...task, state: "idle" } : task,
          ),
        );
        setPulse(false);
      }
    }

    loop();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className="heroVisual"
      role="img"
      aria-label="SKAI resuelve tareas repetitivas de oficina y deja tiempo libre"
    >
      <div className="heroVisualTop">
        <span className="inboxTitle">
          Bandeja de hoy
          <span className={`inboxBadge${pulse ? " isPulse" : ""}`}>{badge}</span>
        </span>
        <span className="heroVisualLive">SKAI en marcha</span>
      </div>

      <p className={`inboxNotice${pulse ? " isPulse" : ""}`}>{notice}</p>

      <ul className="taskList">
        {tasks.map((task) => (
          <li className={`task task--${task.state}`} key={task.id}>
            <span className="taskCheck" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="10" height="10">
                <path
                  d="M3.2 8.2 6.4 11.3 12.8 4.6"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="taskText">{task.text}</span>
            <span className="taskMeta">
              {task.state === "done" || task.state === "out"
                ? "Hecho"
                : task.meta}
            </span>
          </li>
        ))}
      </ul>

      <div className="timeBack">
        <div className="heroVisualCore" aria-hidden="true">
          <span className="heroVisualRing" />
          <img
            className="heroVisualMark"
            src="/isotipo-circular-universe.png"
            alt=""
            width={36}
            height={36}
          />
        </div>
        <div className="timeBackCopy">
          <span className="timeBackLabel">Tiempo para lo importante</span>
          <strong>+2 h esta semana</strong>
          <span className="timeBackBar" aria-hidden="true">
            <span className="timeBackFill" />
          </span>
        </div>
      </div>
    </div>
  );
}
