// ============================================================
//  PERFIL — datos ESTRUCTURALES que NO cambian por idioma.
//  (El texto visible, que sí cambia, vive en lib/content.ts)
//
//  Confirmado desde Credly:
//    Maykol Osorio · Project Manager en Xentris LLC · Barranquilla, CO
//    Certificaciones IBM SkillsBuild: Agile Explorer, Explore Emerging Tech.
//
//  ⚠️ TODO: reemplaza los valores marcados con datos reales de Maykol.
// ============================================================

export const profile = {
  name: "Maykol Osorio",
  shortName: "Maykol",

  // Contacto
  email: "maykol@xentris.com", // TODO: confirmar correo real
  phone: "+57 318 389 6696",
  whatsapp: "573183896696", // solo dígitos, con código de país (57 = Colombia)

  ubicacion: {
    ciudad: "Barranquilla",
    pais: "Colombia",
    paisISO: "CO",
    direccion: "Carrera 52B #94-229", // dato provisto por Maykol
  },

  // Dominio final del sitio (canonical, OG, sitemap, JSON-LD)
  web: "https://maykol.xentris.tech",

  // Redes — TODO: confirmar usuarios reales
  linkedin: "https://www.linkedin.com/in/maykol-osorio-de-le%C3%B3n-8a6909344/",
  github: "https://github.com/modl3527",
  credly: "https://www.credly.com/users/maykol-osorio/badges",
  instagram: "", // opcional

  // Foto de perfil — TODO: colocar el archivo en public/ y ajustar la ruta
  foto: "/maykol.jpg",

  // Certificaciones verificables (Credly). Estas SÍ son datos reales.
  certificaciones: [
    {
      nombre: "Agile Explorer",
      emisor: "IBM SkillsBuild",
      fecha: "2025-05-04",
      fechaLabel: "May 2025",
      url: "https://www.credly.com/badges/5e3567ca-50db-4fb9-bb48-66745476e0da",
    },
    {
      nombre: "Explore Emerging Tech",
      emisor: "IBM SkillsBuild",
      fecha: "2024-11-12",
      fechaLabel: "Nov 2024",
      url: "https://www.credly.com/badges/8d18e88e-9840-4490-ae75-7cc1c6b8571f",
    },
  ],
} as const;

// URL de WhatsApp con mensaje prellenado.
export function whatsappUrl(message: string): string {
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`;
}
