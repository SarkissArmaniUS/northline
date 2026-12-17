import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, hasLocale } from "@/i18n/config";

/**
 * English is served from "/" and every other language from its own prefix (/fr, /de, /it).
 * Internally every page lives under app/[lang], so unprefixed URLs are rewritten to /en.
 */
export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const first = pathname.split("/")[1];

    if (first && first !== DEFAULT_LOCALE && hasLocale(first)) return NextResponse.next();

    const url = request.nextUrl.clone();

    if (first === DEFAULT_LOCALE) {
        // "/en/..." is not a public URL: send visitors to the canonical, unprefixed one
        url.pathname = pathname.slice(3) || "/";
        return NextResponse.redirect(url, 308);
    }

    url.pathname = `/en${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
}

export const config = {
    matcher: ["/((?!api|_next|opengraph-image|.*\\..*).*)"],
};
