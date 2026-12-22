# Landing · Masterclass de IA (Circular Universe)

Next.js (App Router) + TypeScript + Payload CMS.

## Arrancar

```bash
npm install
cp .env.example .env.local   # rellena PAYLOAD_SECRET
npm run dev                  # http://localhost:3000
```

- Landing: [http://localhost:3001](http://localhost:3001)
- Panel: [http://localhost:3001/admin](http://localhost:3001/admin)

La primera vez, crea el usuario administrador en `/admin`.

## Dónde editar

| Qué | Dónde |
| --- | --- |
| Fechas, hora, duración, ponente, programa, beneficios | Payload → Landing de la masterclass |
| Reservas del formulario | Payload → Reservas |
| Colores y estilos | `app/(frontend)/globals.css` |
| Formulario | `components/ReservaForm.tsx` |

Si Payload no responde, la landing usa los textos de `lib/evento.ts`.

## Variables

- `PAYLOAD_SECRET`: clave del panel.
- `DATABASE_URL`: en local puede ser `file:./payload.db`. En Vercel hace falta Postgres.
- `RESEND_API_KEY`: clave de [Resend](https://resend.com/api-keys).
- `RESEND_FROM_EMAIL`: remitente. El dominio `holasoyskai.com` está verificado en Resend. Por defecto, `masterclass@holasoyskai.com`.
- `RESEND_FROM_NAME`: nombre del remitente. Por defecto, `Circular Universe`.
- `RESEND_NOTIFY_EMAIL`: buzones que reciben el aviso de cada inscripción, separados por coma. Por defecto, `comercial@solverkey.es` y `david.olivan@solverkey.es`.

Cuando alguien reserva plaza, se guarda en Payload y Resend envía dos emails: la confirmación a quien se apunta y el aviso a comercial y a David Olivan. En Vercel hay que añadir las mismas variables de Resend.
