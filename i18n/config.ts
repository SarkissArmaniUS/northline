export const LOCALES = ["en", "fr", "de", "it"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const INTL_LOCALE: Record<Locale, string> = { en: "en-US", fr: "fr-FR", de: "de-DE", it: "it-IT" };
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", fr: "fr_FR", de: "de_DE", it: "it_IT" };

export function hasLocale(value: string): value is Locale {
    return (LOCALES as readonly string[]).includes(value);
}

/** Splits "/fr/products?x=1" into the locale and the unprefixed path. */
export function stripLocale(pathname: string): { locale: Locale; path: string } {
    const [, first, ...rest] = pathname.split("/");
    if (first && hasLocale(first)) return { locale: first, path: `/${rest.join("/")}` };
    return { locale: DEFAULT_LOCALE, path: pathname || "/" };
}

/**
 * English lives at the site root, every other locale under its own prefix:
 * localizePath("fr", "/products") -> "/fr/products", localizePath("fr", "/#route") -> "/fr#route"
 */
export function localizePath(locale: Locale, path: string): string {
    if (!path.startsWith("/") || path.startsWith("//")) return path;
    const idx = path.search(/[?#]/);
    const base = idx === -1 ? path : path.slice(0, idx);
    const tail = idx === -1 ? "" : path.slice(idx);

    if (base.startsWith("/api")) return path;
    const first = base.split("/")[1];
    if (first && hasLocale(first)) return path;
    if (locale === DEFAULT_LOCALE) return path;

    return `/${locale}${base === "/" ? "" : base}${tail}`;
}
