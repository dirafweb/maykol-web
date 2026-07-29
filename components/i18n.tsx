"use client";

import { createContext, useContext, type ReactNode } from "react";
import { getContent, type Content } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n";

// Provee a todo el árbol cliente el idioma activo y el diccionario de contenido.
// Se monta una vez en app/[lang]/layout.tsx envolviendo {children}.
type Ctx = { locale: Locale; c: Content };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const c = getContent(locale);
  return (
    <I18nContext.Provider value={{ locale, c }}>{children}</I18nContext.Provider>
  );
}

// Los componentes leen así: const { c, locale } = useI18n(); → c.hero.tagline, etc.
export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n debe usarse dentro de I18nProvider");
  return ctx;
}

// Ayuda: href consciente del idioma (es sin prefijo, en con /en).
export function useHref() {
  const { locale } = useI18n();
  return (path: string) => localizedHref(path, locale);
}
