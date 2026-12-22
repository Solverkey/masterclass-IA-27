import type { CollectionConfig } from "payload";

export const Reservas: CollectionConfig = {
  slug: "reservas",
  labels: { singular: "Reserva", plural: "Reservas" },
  admin: {
    useAsTitle: "nombre",
    defaultColumns: ["nombre", "empresa", "email", "personas", "createdAt"],
  },
  access: {
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "nombre", label: "Nombre y apellidos", type: "text", required: true },
    { name: "empresa", label: "Empresa", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "telefono", label: "Teléfono", type: "text" },
    {
      name: "personas",
      label: "Personas",
      type: "select",
      defaultValue: "1",
      options: [
        { label: "1 persona", value: "1" },
        { label: "2 personas", value: "2" },
        { label: "3 personas", value: "3" },
        { label: "4 personas", value: "4" },
      ],
    },
    { name: "tarea", label: "Tarea que le gustaría dejar de hacer", type: "textarea" },
    {
      name: "privacidad",
      label: "Acepta la política de privacidad",
      type: "checkbox",
      required: true,
    },
  ],
};
