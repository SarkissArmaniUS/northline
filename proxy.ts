import { NextResponse, type NextRequest } from "next/server";

/**
 * English is served from "/" and French from "/fr".
 * Internally every page lives under app/[lang], so unprefixed URLs are rewritten to /en.
 */
export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const first = pathname.split("/")[1];

    if (first === "fr") return NextResponse.next();

    const url = request.nextUrl.clone();

    if (first === "en") {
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
