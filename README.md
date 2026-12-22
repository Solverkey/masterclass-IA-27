# Landing · Masterclass de IA (Circular Universe)

Next.js (App Router) + TypeScript. Sin librerías de UI: estilos en `app/globals.css`.

## Arrancar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Dónde editar

| Qué | Dónde |
| --- | --- |
| Fechas, hora, duración, ponente, programa, textos de beneficios | `lib/evento.ts` |
| Colores y estilos | variables al inicio de `app/globals.css` |
| Reloj con órbitas | `components/ClockOrbit.tsx` |
| Formulario | `components/ReservaForm.tsx` |
| Destino de las reservas | `app/api/reserva/route.ts` (ahora solo valida y hace `console.log`) |

## Pendiente de confirmar

- Fechas, hora de inicio y duración (`[FECHAS]`, `[HORA DE INICIO]`, `[DURACIÓN]`).
- Ponente: nombre y cargo ya están en `lib/evento.ts`; la foto está en `public/david-olivan-avatar.jpg`.
- Empresas del grupo del desplegable.
- Horas del programa (`[HH:MM]`) y si el programa propuesto es el definitivo.
- Logo real de Circular Universe (ahora es un texto provisional).
- Enlace de la política de privacidad.
- Conectar el formulario a un destino real (email, CRM, hoja de cálculo…).
