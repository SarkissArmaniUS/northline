import type { Metadata } from "next";
import { localizePath, type Locale } from "./config";

/** Canonical URL for this language plus hreflang links to every translation. */
export function localeAlternates(locale: Locale, path: string): NonNullable<Metadata["alternates"]> {
    return {
        canonical: localizePath(locale, path),
        languages: {
            en: localizePath("en", path),
            fr: localizePath("fr", path),
            "x-default": localizePath("en", path),
        },
    };
}
