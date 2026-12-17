import type { MetadataRoute } from "next";
import { LOCALES, localizePath } from "@/i18n/config";

const base = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [{ userAgent: "*", allow: "/", disallow: [
                "/api/",
                "/admin",
                ...LOCALES.flatMap((l) => [localizePath(l, "/cart"), localizePath(l, "/checkout/"), localizePath(l, "/account")]),
            ] }],
        sitemap: `${base}/sitemap.xml`,
    };
}