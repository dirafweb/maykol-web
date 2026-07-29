"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n, useHref } from "@/components/i18n";
import { profile } from "@/lib/profile";
import { XentrisMark } from "@/components/xentris-mark";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteNav() {
  const { c, locale } = useI18n();
  const href = useHref();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: c.nav.about, to: "/#about" },
    { label: c.nav.services, to: "/#services" },
    { label: c.nav.agile, to: "/#agile" },
    { label: c.nav.certs, to: "/#certs" },
    { label: c.nav.projects, to: "/#projects" },
    { label: c.nav.blog, to: "/blog" },
  ];

  // Toggle de idioma: cambia el prefijo conservando la ruta y fija cookie.
  const stripped = pathname.replace(/^\/en/, "") || "/";
  const otherHref = locale === "en" ? stripped : `/en${stripped === "/" ? "" : stripped}`;

  function setLocaleCookie(next: "es" | "en") {
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--scrim)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href={href("/")} className="flex items-center gap-2.5 font-heading text-lg font-bold text-[var(--text)]">
          <XentrisMark className="h-9 w-9" />
          <span className="leading-none">
            {profile.shortName}
            <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--text-faint)]">
              Xentris
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              href={href(l.to)}
              className="text-sm text-[var(--text-dim)] transition-colors hover:text-[var(--text)]"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href={otherHref}
            onClick={() => setLocaleCookie(locale === "en" ? "es" : "en")}
            className="rounded-full border border-[var(--border)] px-3 py-1.5 font-mono text-sm text-[var(--text-dim)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
            aria-label="Change language"
          >
            {locale === "en" ? "ES" : "EN"}
          </Link>
          <Link href={href("/#contact")} className="hidden btn-accent !px-4 !py-2 text-sm sm:inline-flex">
            {c.nav.cta}
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--text)] md:hidden"
            aria-label="Menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--bg-elev)] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.to}
                href={href(l.to)}
                onClick={() => setOpen(false)}
                className="text-[var(--text-dim)]"
              >
                {l.label}
              </Link>
            ))}
            <Link href={href("/#contact")} onClick={() => setOpen(false)} className="btn-accent justify-center">
              {c.nav.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
