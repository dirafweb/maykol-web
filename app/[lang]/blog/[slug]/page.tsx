import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPost, postPlainText } from "@/lib/blog";
import { seedGradient } from "@/lib/gradient";
import { getContent } from "@/lib/content";
import { isLocale, localizedHref, type Locale } from "@/lib/i18n";
import { profile } from "@/lib/profile";
import { ArticleBody } from "@/components/blog/article-body";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ArticleTools } from "@/components/blog/article-tools";
import { ArticleAi } from "@/components/blog/article-ai";

export const revalidate = 3600;

// Los slugs son iguales en ambos idiomas; basta con recorrer una lista.
export function generateStaticParams() {
  return getAllPosts("es").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/[lang]/blog/[slug]">
): Promise<Metadata> {
  const { lang, slug } = await props.params;
  const locale: Locale = isLocale(lang) ? lang : "es";
  const post = getPost(slug, locale);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: localizedHref(path, locale),
      languages: {
        es: localizedHref(path, "es"),
        en: localizedHref(path, "en"),
        "x-default": localizedHref(path, "es"),
      },
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
      url: localizedHref(path, locale),
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt },
  };
}

function BlogPostingJsonLd({ post, locale }: { post: NonNullable<ReturnType<typeof getPost>>; locale: Locale }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: locale === "en" ? "en" : "es",
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: post.author, url: profile.web },
    publisher: { "@type": "Person", name: profile.name, url: profile.web },
    mainEntityOfPage: `${profile.web}${localizedHref(`/blog/${post.slug}`, locale)}`,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  );
}

export default async function ArticlePage(props: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await props.params;
  const locale: Locale = isLocale(lang) ? lang : "es";
  const post = getPost(slug, locale);
  if (!post) notFound();

  const c = getContent(locale);
  const plain = postPlainText(post);
  const href = (p: string) => localizedHref(p, locale);

  return (
    <>
      <ReadingProgress />
      <BlogPostingJsonLd post={post} locale={locale} />

      <main className="mx-auto max-w-6xl px-5 pt-28 pb-20">
        <Link href={href("/blog")} className="text-sm text-[var(--text-dim)] hover:text-[var(--accent)]">
          ← {c.blog.back}
        </Link>

        {/* Portada por semilla */}
        <div
          className="mt-6 flex aspect-[21/9] items-end rounded-3xl border border-[var(--border)] p-6"
          style={{ backgroundImage: seedGradient(post.seed) }}
          aria-hidden
        />

        <header className="mt-8">
          <p className="mono-eyebrow">{post.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold sm:text-5xl">{post.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--text-dim)]">{post.excerpt}</p>
          <p className="mt-5 text-sm text-[var(--text-faint)]">
            {post.author} · {post.dateLabel} · {post.readTime} {c.blog.readTime}
          </p>
          <div className="mt-5">
            <ArticleTools plainText={plain} title={post.title} />
          </div>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_240px]">
          <article>
            <ArticleBody blocks={post.blocks} />
            <ArticleAi slug={post.slug} />
          </article>

          {/* TOC sticky (oculto en móvil) */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="mono-eyebrow text-sm">{c.blog.toc}</p>
              <nav className="mt-3 flex flex-col gap-2 border-l border-[var(--border)] pl-4">
                {post.toc.map((t) => (
                  <a
                    key={t.id}
                    href={`#${t.id}`}
                    className="text-sm text-[var(--text-dim)] transition hover:text-[var(--accent)]"
                  >
                    {t.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
