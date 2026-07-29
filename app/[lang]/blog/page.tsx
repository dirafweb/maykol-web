import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { seedGradient } from "@/lib/gradient";
import { getContent } from "@/lib/content";
import { isLocale, localizedHref, type Locale } from "@/lib/i18n";
import { profile } from "@/lib/profile";

export const revalidate = 3600;

export async function generateMetadata(
  props: PageProps<"/[lang]/blog">
): Promise<Metadata> {
  const { lang } = await props.params;
  const locale: Locale = isLocale(lang) ? lang : "es";
  const c = getContent(locale);
  return {
    title: c.blog.title,
    description: c.blog.subtitle,
    alternates: {
      canonical: localizedHref("/blog", locale),
      languages: {
        es: localizedHref("/blog", "es"),
        en: localizedHref("/blog", "en"),
        "x-default": localizedHref("/blog", "es"),
      },
    },
  };
}

export default async function BlogIndex(props: PageProps<"/[lang]/blog">) {
  const { lang } = await props.params;
  const locale: Locale = isLocale(lang) ? lang : "es";
  const c = getContent(locale);
  const posts = getAllPosts(locale);
  const href = (p: string) => localizedHref(p, locale);

  return (
    <main className="mx-auto max-w-6xl px-5 pt-32 pb-20">
      <p className="mono-eyebrow">{c.blog.title}</p>
      <h1 className="mt-3 max-w-2xl text-5xl font-bold sm:text-6xl">{c.blog.subtitle}</h1>

      {posts.length === 0 ? (
        <p className="mt-10 text-[var(--text-dim)]">{c.blog.empty}</p>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {posts.map((p) => (
            <Link key={p.slug} href={href(`/blog/${p.slug}`)} className="card group overflow-hidden">
              <div
                className="relative flex aspect-[16/9] items-end p-5"
                style={{ backgroundImage: seedGradient(p.seed) }}
                aria-hidden
              >
                <span className="rounded-full bg-[rgba(0,0,0,0.4)] px-3 py-1 font-mono text-sm text-white backdrop-blur">
                  {p.category}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-wide text-[var(--text-faint)]">
                  {p.eyebrow} · {p.dateLabel} · {p.readTime}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-[var(--text)] transition group-hover:text-[var(--accent)]">
                  {p.title}
                </h2>
                <p className="mt-2 text-[var(--text-dim)]">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      <p className="mt-12 text-sm text-[var(--text-faint)]">
        {profile.name} · {c.contact.ubicacion}
      </p>
    </main>
  );
}
