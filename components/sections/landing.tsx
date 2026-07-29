"use client";

import { useState } from "react";
import Link from "next/link";
import QRCode from "react-qr-code";
import { useI18n, useHref } from "@/components/i18n";
import { profile, whatsappUrl } from "@/lib/profile";
import { KanbanBoard } from "@/components/sections/kanban-board";

export function Landing() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <KanbanBoard />
      <Certs />
      <Projects />
      <Contact />
    </main>
  );
}

/* ---------------- HERO con selector de audiencia ---------------- */
function Hero() {
  const { c, locale } = useI18n();
  const href = useHref();
  const [aud, setAud] = useState(0);
  const audience = c.audiences[aud];

  return (
    <section className="bg-grid relative overflow-hidden pt-32 pb-20">
      {/* Halo neutro muy sutil (luz cenital), coherente con el monocromo */}
      <div
        className="pointer-events-none absolute left-1/2 -top-32 h-[28rem] w-[52rem] -translate-x-1/2 rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "radial-gradient(circle, #ffffff 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <p className="mono-eyebrow">{c.hero.kicker}</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-[1.02] sm:text-6xl md:text-7xl">
          {c.hero.name}
          <span className="text-[var(--accent)]">.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-xl text-[var(--text)] sm:text-2xl">
          <span className="text-gradient font-semibold">{c.hero.tagline}</span>
        </p>
        <p className="mt-5 max-w-2xl text-[var(--text-dim)]">{c.hero.intro}</p>

        {/* Selector de audiencia */}
        <div className="mt-8 flex flex-wrap gap-2">
          {c.audiences.map((a, i) => (
            <button
              key={a.id}
              onClick={() => setAud(i)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                i === aud
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "border-[var(--border)] text-[var(--text-dim)] hover:text-[var(--text)]"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div className="card mt-4 max-w-2xl p-6">
          <p className="font-heading text-lg font-semibold text-[var(--text)]">{audience.title}</p>
          <p className="mt-2 text-[var(--text-dim)]">{audience.text}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={href("/#contact")} className="btn-accent">
              {audience.cta}
            </Link>
            <Link href={href("/#certs")} className="btn-ghost">
              {c.hero.ctaSecondary}
            </Link>
          </div>
        </div>

        <p className="mt-6 font-mono text-lg text-[var(--text-faint)]">{c.hero.voiceHint}</p>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  const { c } = useI18n();
  return (
    <section id="about" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mono-eyebrow">{c.about.title}</p>
          <h2 className="mt-3 max-w-xl text-4xl font-bold sm:text-5xl">{c.about.lead}</h2>
          <div className="mt-6 space-y-4 text-[var(--text-dim)]">
            {c.about.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="grid content-start gap-4">
          {c.about.stats.map((s, i) => (
            <div key={i} className="card p-6">
              <p className="font-heading text-4xl font-bold text-[var(--accent)]">{s.value}</p>
              <p className="mt-1 text-sm text-[var(--text-dim)]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
const SERVICE_ICON: Record<string, string> = {
  strategy: "◆",
  sprint: "↻",
  team: "⧉",
  tech: "✦",
};
function Services() {
  const { c } = useI18n();
  return (
    <section id="services" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="mono-eyebrow">{c.services.title}</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold sm:text-5xl">{c.services.subtitle}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {c.services.items.map((s, i) => (
            <div key={i} className="card p-7">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] text-2xl text-[var(--accent)]">
                {SERVICE_ICON[s.icon] ?? "◆"}
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-[var(--text)]">{s.title}</h3>
              <p className="mt-2 text-[var(--text-dim)]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CERTS (IBM / Credly) ---------------- */
function Certs() {
  const { c } = useI18n();
  return (
    <section id="certs" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="mono-eyebrow">{c.certs.title}</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold sm:text-5xl">{c.certs.subtitle}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {profile.certificaciones.map((cert, i) => (
            <a
              key={i}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex items-center gap-5 p-6"
            >
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[var(--surface)] text-3xl">
                🏅
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-wide text-[var(--text-faint)]">
                  {cert.emisor} · {cert.fechaLabel}
                </p>
                <h3 className="mt-1 truncate text-xl font-semibold text-[var(--text)]">
                  {cert.nombre}
                </h3>
                <span className="mt-2 inline-flex items-center gap-1 text-sm text-[var(--accent)]">
                  {c.certs.verifyLabel} →
                </span>
              </div>
            </a>
          ))}
        </div>
        <a
          href={profile.credly}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-sm text-[var(--text-dim)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
        >
          {c.certs.seeAll} →
        </a>
      </div>
    </section>
  );
}

/* ---------------- PROJECTS ---------------- */
function Projects() {
  const { c } = useI18n();
  return (
    <section id="projects" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="mono-eyebrow">{c.projects.title}</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold sm:text-5xl">{c.projects.subtitle}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {c.projects.items.map((p, i) => (
            <div key={i} className="card p-7">
              <span className="inline-block rounded-full border border-[var(--border)] px-3 py-1 font-mono text-sm text-[var(--accent)]">
                {p.tag}
              </span>
              <h3 className="mt-4 text-2xl font-semibold text-[var(--text)]">{p.title}</h3>
              <p className="mt-1 text-sm text-[var(--text-faint)]">{p.role}</p>
              <p className="mt-3 text-[var(--text-dim)]">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  const { c, locale } = useI18n();
  const msg =
    locale === "en"
      ? "Hi Maykol, I saw your site and I'd like to talk about a project."
      : "Hola Maykol, vi tu web y quiero conversar sobre un proyecto.";
  return (
    <section id="contact" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="card relative overflow-hidden p-10 sm:p-14">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-[0.06] blur-3xl"
            style={{ background: "radial-gradient(circle, #ffffff 0%, transparent 70%)" }}
            aria-hidden
          />
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <p className="mono-eyebrow">{c.nav.contact}</p>
              <h2 className="mt-3 max-w-2xl text-4xl font-bold sm:text-5xl">{c.contact.title}</h2>
              <p className="mt-4 max-w-xl text-[var(--text-dim)]">{c.contact.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className="btn-accent">
                  {c.contact.emailLabel}
                </a>
                <a
                  href={whatsappUrl(msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  {c.contact.whatsappLabel}
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  {c.contact.linkedinLabel}
                </a>
                <a href="/api/vcard" download className="btn-ghost">
                  ↓ {c.contact.vcardLabel}
                </a>
              </div>
            </div>

            {/* Código QR: escanear guarda el contacto en el celular */}
            <div className="mx-auto flex flex-col items-center gap-3">
              <div className="rounded-2xl bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
                <QRCode
                  value={`${profile.web}/api/vcard`}
                  size={148}
                  bgColor="#ffffff"
                  fgColor="#0a0a0b"
                  level="M"
                />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-[var(--text)]">{c.contact.qrTitle}</p>
                <p className="font-mono text-xs text-[var(--text-faint)]">{c.contact.qrHint}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
