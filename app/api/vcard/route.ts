// app/api/vcard/route.ts — genera la tarjeta de contacto (.vcf).
// La dirección exacta vive SOLO aquí (no en la página ni en el JSON-LD público).
import { profile } from "@/lib/profile";

export const runtime = "nodejs";

export async function GET() {
  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");
  const dir = profile.ubicacion.direccion ?? "";

  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${last};${first};;;`,
    `FN:${profile.name}`,
    "ORG:Xentris LLC",
    "TITLE:Project Manager",
    `TEL;TYPE=CELL:${profile.phone.replace(/\s+/g, "")}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `ADR;TYPE=WORK:;;${dir};${profile.ubicacion.ciudad};;;${profile.ubicacion.pais}`,
    `URL:${profile.web}`,
    profile.linkedin ? `X-SOCIALPROFILE;TYPE=linkedin:${profile.linkedin}` : "",
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\r\n");

  return new Response(vcard, {
    status: 200,
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="maykol-osorio.vcf"',
      "Cache-Control": "no-store",
    },
  });
}
