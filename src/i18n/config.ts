export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Text direction for a locale. */
export function dirFor(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/** Build a path for a locale. English lives at the root, Arabic under /ar/. */
export function localizedPath(locale: Locale, path = "/"): string {
  const clean = "/" + path.replace(/^\/+|\/+$/g, "");
  if (locale === defaultLocale) return clean;
  return clean === "/" ? "/ar/" : `/ar${clean}`;
}

/** The same page in the other language (used by the language switcher). */
export function alternatePath(pathname: string): { locale: Locale; path: string } {
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const base = isArabic ? pathname.replace(/^\/ar/, "") || "/" : pathname;
  const target: Locale = isArabic ? "en" : "ar";
  return { locale: target, path: localizedPath(target, base) };
}
