import { postgresAdapter } from "@payloadcms/db-postgres";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { resendAdapter } from "@payloadcms/email-resend";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import sharp from "sharp";

import { Reservas } from "./collections/Reservas";
import { Users } from "./collections/Users";
import { Masterclass } from "./globals/Masterclass";
import { BENEFICIOS, EVENTO, PROGRAMA } from "./lib/evento";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const databaseUrl = process.env.DATABASE_URL || "file:./payload.db";
const usesPostgres = /^postgres(ql)?:\/\//.test(databaseUrl);

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: " · Masterclass IA",
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Reservas, Users],
  globals: [Masterclass],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  ...(process.env.RESEND_API_KEY
    ? {
        email: resendAdapter({
          defaultFromAddress:
            process.env.RESEND_FROM_EMAIL || "masterclass@holasoyskai.com",
          defaultFromName: process.env.RESEND_FROM_NAME || "Circular Universe",
          apiKey: process.env.RESEND_API_KEY,
        }),
      }
    : {}),
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: usesPostgres
    ? postgresAdapter({
        pool: {
          connectionString: databaseUrl,
        },
      })
    : sqliteAdapter({
        client: {
          url: databaseUrl,
        },
      }),
  sharp,
  onInit: async (payload) => {
    const current = await payload.findGlobal({
      slug: "masterclass",
      depth: 0,
    });

    if (current?.cuando) return;

    await payload.updateGlobal({
      slug: "masterclass",
      data: {
        cuando: EVENTO.cuando,
        hora: EVENTO.hora,
        duracion: EVENTO.duracion,
        lugar: EVENTO.lugar,
        direccion: EVENTO.direccion,
        ponenteNombre: EVENTO.ponente.nombre,
        ponenteDescripcion: EVENTO.ponente.descripcion,
        beneficios: BENEFICIOS,
        programaIntro:
          "Una sesión pensada para que salgas con algo que puedes probar el mismo lunes.",
        programa: PROGRAMA,
      },
    });
  },
});
