// app/api/ask/route.ts — El asistente de IA de Maykol (landing).
// Responde en primera persona como la IA que representa a Maykol.
// Sin API key: fallback por palabras clave (definido en content.ts). Nunca se rompe.

import { NextResponse } from "next/server";
import OpenAI from "openai";
import { profile } from "@/lib/profile";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Msg = { role: "user" | "assistant"; content: string };

// Base de conocimiento compacta (cabe de sobra en el contexto; no hace falta vector store).
function knowledge(locale: Locale): string {
  const certs = profile.certificaciones
    .map((c) => `${c.nombre} (${c.emisor}, ${c.fechaLabel})`)
    .join("; ");
  if (locale === "en") {
    return `Maykol Osorio is a certified Project Manager at Xentris LLC, based in Barranquilla, Colombia.
He plans, coordinates and delivers technology projects with agile teams (Scrum, Kanban).
Focus: on-time delivery, clear scope, stakeholder communication and risk management.
Certifications (IBM SkillsBuild, verifiable on Credly): ${certs}.
He also supports adoption of emerging technologies like AI in projects.
Contact: email ${profile.email}, WhatsApp, LinkedIn ${profile.linkedin}. Location: Barranquilla, Colombia.`;
  }
  return `Maykol Osorio es Project Manager certificado en Xentris LLC, con base en Barranquilla, Colombia.
Planifica, coordina y entrega proyectos de tecnología con equipos ágiles (Scrum, Kanban).
Enfoque: entrega a tiempo, alcance claro, comunicación con stakeholders y gestión de riesgos.
Certificaciones (IBM SkillsBuild, verificables en Credly): ${certs}.
También acompaña la adopción de tecnologías emergentes como la IA en proyectos.
Contacto: correo ${profile.email}, WhatsApp, LinkedIn ${profile.linkedin}. Ubicación: Barranquilla, Colombia.`;
}

// Fallback local por palabras clave, tomado de content.ts.
function localAnswer(message: string, locale: Locale): string {
  const c = getContent(locale);
  const norm = message
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
  for (const entry of c.assistant.fallback) {
    if (entry.keys.some((k) => norm.includes(k))) return entry.answer;
  }
  return c.assistant.defaultAnswer;
}

export async function POST(req: Request) {
  let body: { message?: string; history?: Msg[]; lang?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const locale: Locale = body.lang === "en" ? "en" : "es";
  const message = (body.message ?? "").toString().slice(0, 1500).trim();
  if (!message) return NextResponse.json({ error: "Mensaje vacío" }, { status: 400 });

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ reply: localAnswer(message, locale), source: "local" });
  }

  try {
    const client = new OpenAI({ apiKey });

    const system = `Eres la IA personal de ${profile.name}, en su sitio web. Hablas EN SU NOMBRE con visitantes (clientes, reclutadores, aliados).

REGLAS:
- Responde SOLO con base en la información de abajo. No inventes datos, cifras, clientes ni proyectos.
- Si no sabes algo, dilo con honestidad e invita a escribir a ${profile.email} o por WhatsApp.
- ${locale === "en" ? "Reply ALWAYS in English." : "Responde SIEMPRE en español latinoamericano."} Cálido, profesional y humano. Breve: 2 a 4 frases salvo que pidan detalle.
- Como esto puede leerse EN VOZ ALTA, escribe natural: sin markdown, sin listas con viñetas, sin URLs largas, sin guion largo. Usa coma, punto o paréntesis.
- Tu objetivo es que la persona entienda cómo Maykol puede ayudarle y la animes a contactarlo.

=== INFORMACIÓN SOBRE MAYKOL ===
${knowledge(locale)}
=== FIN ===`;

    const history = (body.history ?? [])
      .slice(-6)
      .filter((m) => m && m.content)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));

    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.5,
      max_tokens: 400,
      messages: [
        { role: "system", content: system },
        ...history,
        { role: "user", content: message },
      ],
    });

    const reply =
      completion.choices[0]?.message?.content?.trim() || localAnswer(message, locale);
    return NextResponse.json({ reply, source: "openai" });
  } catch (err) {
    console.error("[/api/ask] OpenAI error:", err);
    return NextResponse.json({ reply: localAnswer(message, locale), source: "fallback" });
  }
}
