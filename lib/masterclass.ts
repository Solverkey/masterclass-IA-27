import { BENEFICIOS, EVENTO, PROGRAMA } from "@/lib/evento";
import { getPayloadClient } from "@/lib/payload";

export type MasterclassContent = {
  cuando: string;
  hora: string;
  duracion: string;
  lugar: string;
  direccion: string;
  ponenteNombre: string;
  ponenteDescripcion: string;
  beneficios: { titulo: string; texto: string }[];
  programaIntro: string;
  programa: { hora: string; titulo: string; texto: string }[];
};

type BeneficioItem = { titulo?: string | null; texto?: string | null };
type ProgramaItem = {
  hora?: string | null;
  titulo?: string | null;
  texto?: string | null;
};

const FALLBACK: MasterclassContent = {
  cuando: EVENTO.cuando,
  hora: EVENTO.hora,
  duracion: EVENTO.duracion,
  lugar: EVENTO.lugar,
  direccion: EVENTO.direccion,
  ponenteNombre: EVENTO.ponente.nombre,
  ponenteDescripcion: EVENTO.ponente.descripcion,
  beneficios: BENEFICIOS,
  programaIntro:
    "Una sesión pensada para que salgas con algo que puedes probar el mismo lunes. Programa por confirmar.",
  programa: PROGRAMA,
};

export async function getMasterclass(): Promise<MasterclassContent> {
  try {
    const payload = await getPayloadClient();
    const data = await payload.findGlobal({
      slug: "masterclass",
      depth: 0,
    });

    if (!data?.cuando) return FALLBACK;

    return {
      cuando: data.cuando || FALLBACK.cuando,
      hora: data.hora || FALLBACK.hora,
      duracion: data.duracion || FALLBACK.duracion,
      lugar: data.lugar || FALLBACK.lugar,
      direccion: data.direccion || FALLBACK.direccion,
      ponenteNombre: data.ponenteNombre || FALLBACK.ponenteNombre,
      ponenteDescripcion: data.ponenteDescripcion || FALLBACK.ponenteDescripcion,
      beneficios:
        data.beneficios?.map((item: BeneficioItem) => ({
          titulo: item.titulo || "",
          texto: item.texto || "",
        })) || FALLBACK.beneficios,
      programaIntro: data.programaIntro || FALLBACK.programaIntro,
      programa:
        data.programa?.map((item: ProgramaItem) => ({
          hora: item.hora || "",
          titulo: item.titulo || "",
          texto: item.texto || "",
        })) || FALLBACK.programa,
    };
  } catch (error) {
    console.error("No se pudo leer la masterclass desde Payload:", error);
    return FALLBACK;
  }
}
