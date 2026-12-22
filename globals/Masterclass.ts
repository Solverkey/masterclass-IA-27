import type { GlobalConfig } from "payload";

export const Masterclass: GlobalConfig = {
  slug: "masterclass",
  label: "Landing de la masterclass",
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Evento",
          fields: [
            { name: "cuando", label: "Cuándo", type: "text", required: true },
            { name: "hora", label: "Hora", type: "text", required: true },
            { name: "duracion", label: "Duración", type: "text", required: true },
            { name: "lugar", label: "Dónde", type: "text", required: true },
            { name: "direccion", label: "Dirección", type: "text", required: true },
          ],
        },
        {
          label: "Ponente",
          fields: [
            { name: "ponenteNombre", label: "Nombre", type: "text", required: true },
            {
              name: "ponenteDescripcion",
              label: "Cargo y frase",
              type: "textarea",
              required: true,
            },
          ],
        },
        {
          label: "Beneficios",
          fields: [
            {
              name: "beneficios",
              label: "Qué se lleva",
              type: "array",
              minRows: 1,
              fields: [
                { name: "titulo", label: "Título", type: "text", required: true },
                { name: "texto", label: "Texto", type: "textarea", required: true },
              ],
            },
          ],
        },
        {
          label: "Programa",
          fields: [
            {
              name: "programaIntro",
              label: "Texto de introducción",
              type: "textarea",
            },
            {
              name: "programa",
              label: "Bloques",
              type: "array",
              minRows: 1,
              fields: [
                { name: "hora", label: "Hora", type: "text", required: true },
                { name: "titulo", label: "Título", type: "text", required: true },
                { name: "texto", label: "Texto", type: "textarea", required: true },
              ],
            },
          ],
        },
      ],
    },
  ],
};
