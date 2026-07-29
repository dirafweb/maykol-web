import type { Metadata } from "next";
import { Montserrat, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { profile } from "@/lib/profile";
import { getContent } from "@/lib/content";
import { isLocale, localizedHref, locales, type Locale } from "@/lib/i18n";
import { I18nProvider } from "@/components/i18n";
import { SiteNav } from "@/components/sections/site-nav";
import { SiteFooter } from "@/components/sections/site-footer";
import { AskAi } from "@/components/ask-ai";
import { WhatsAppFab } from "@/components/whatsapp-fab";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Pre-renderiza ambos idiomas como estáticos (SSG). La IA nunca corre en el render.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const ROLE = { es: "Project Manager", en: "Project Manager" };

export async function generateMetadata(
  props: LayoutProps<"/[lang]">
): Promise<Metadata> {
  const { lang } = await props.params;
  const locale: Locale = isLocale(lang) ? lang : "es";
  const c = getContent(locale);
  const desc = c.hero.intro;

  return {
    metadataBase: new URL(profile.web),
    title: {
      default: `${profile.name} — ${ROLE[locale]}`,
      template: `%s — ${profile.shortName}`,
    },
    description: desc,
    alternates: {
      canonical: localizedHref("/", locale),
      languages: {
        es: localizedHref("/", "es"),
        en: localizedHref("/", "en"),
        "x-default": localizedHref("/", "es"),
      },
    },
    openGraph: {
      type: "profile",
      locale: locale === "en" ? "en_US" : "es_CO",
      url: localizedHref("/", locale),
      siteName: profile.name,
      title: `${profile.name} — ${ROLE[locale]}`,
      description: desc,
    },
    twitter: { card: "summary_large_image", title: profile.name, description: desc },
    robots: { index: true, follow: true },
    authors: [{ name: profile.name }],
    keywords:
      locale === "en"
        ? ["Project Manager", "Agile", "Scrum", "Barranquilla", "IBM SkillsBuild"]
        : ["Project Manager", "Gestión de proyectos", "Agile", "Scrum", "Barranquilla"],
  };
}

function PersonJsonLd({ lang }: { lang: Locale }) {
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.shortName,
    url: lang === "en" ? `${profile.web}/en` : profile.web,
    jobTitle: lang === "en" ? "Project Manager" : "Project Manager (Gerente de Proyectos)",
    worksFor: { "@type": "Organization", name: "Xentris LLC" },
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.ubicacion.ciudad,
      addressCountry: profile.ubicacion.paisISO,
    },
    sameAs: [profile.linkedin, profile.github, profile.credly].filter(Boolean),
    knowsAbout: [
      "Project Management",
      "Agile",
      "Scrum",
      "Kanban",
      "Emerging Technologies",
      "Artificial Intelligence",
      "Team Leadership",
    ],
    hasCredential: profile.certificaciones.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.nombre,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: cert.emisor },
      url: cert.url,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
    />
  );
}

export default async function LangLayout(props: LayoutProps<"/[lang]">) {
  const { lang } = await props.params;
  const locale: Locale = isLocale(lang) ? lang : "es";

  return (
    <html
      lang={locale}
      className={`${montserrat.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Anti-flash: fija el tema (data-theme) antes de pintar. Sigue la
            elección guardada o la preferencia del sistema. Base = oscuro. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();",
          }}
        />
        <PersonJsonLd lang={locale} />
        <I18nProvider locale={locale}>
          <SiteNav />
          {props.children}
          <SiteFooter />
          <AskAi />
          <WhatsAppFab locale={locale} />
        </I18nProvider>
      </body>
    </html>
  );
}
