"use client";

import Link from "next/link";
import { useI18n, useHref } from "@/components/i18n";
import { profile } from "@/lib/profile";
import { XentrisMark } from "@/components/xentris-mark";

export function SiteFooter() {
  const { c } = useI18n();
  const href = useHref();
  const year = 2026; // el sitio es SSG; evitamos Date() en render

  const socials = [
    { label: "LinkedIn", url: profile.linkedin },
    { label: "GitHub", url: profile.github },
    { label: "Credly", url: profile.credly },
  ].filter((s) => s.url);

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elev)]">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 text-[var(--text)]">
              <XentrisMark className="h-9 w-9" />
              <p className="font-heading text-xl font-bold text-[var(--text)]">
                {profile.name}
              </p>
            </div>
            <p className="mt-3 text-sm text-[var(--text-faint)]">{c.hero.tagline}</p>
            <p className="mt-4 text-sm text-[var(--text-dim)]">{c.contact.ubicacion}</p>
            <a
              href="https://xentris.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--text-faint)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Parte de Xentris
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="mono-eyebrow text-sm">{c.nav.contact}</span>
            <a href={`mailto:${profile.email}`} className="text-sm text-[var(--text-dim)] hover:text-[var(--accent)]">
              {profile.email}
            </a>
            <div className="flex gap-4 pt-1">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--text-dim)] transition hover:text-[var(--text)]"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-faint)] sm:flex-row">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
            <span>© {year} {profile.name}. {c.footer.rights}</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span>
              {c.footer.brand}{" "}
              <a
                href="https://xentris.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--text-dim)] transition hover:text-[var(--accent)]"
              >
                Xentris LLC ↗
              </a>
            </span>
          </p>
          <p className="font-mono text-sm">{c.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
