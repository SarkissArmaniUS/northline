import type { MetadataRoute } from "next";
import { LOCALES, localizePath } from "@/i18n/config";
import { CATEGORIES } from "@/server/modules/products/product.model";
import { listProducts } from "@/server/modules/products/product.service";

export const revalidate = 3600;

const base = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");

type Entry = MetadataRoute.Sitemap[number];

/** One sitemap entry per language, each pointing at every translation via hreflang. */
function entries(path: string, changeFrequency: Entry["changeFrequency"], priority: number): Entry[] {
    const languages = Object.fromEntries(LOCALES.map((l) => [l, `${base}${localizePath(l, path)}`]));
    return LOCALES.map((l) => ({
        url: languages[l],
        changeFrequency,
        priority,
        alternates: { languages },
    }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const pages: MetadataRoute.Sitemap = [
        ...entries("/", "weekly", 1),
        ...entries("/products", "daily", 0.9),
        ...CATEGORIES.flatMap((c) => entries(`/collections/${c}`, "weekly", 0.9)),
    ];

    try {
        const products = await listProducts({ kind: "all" });
        return [...pages, ...products.flatMap((p) => entries(`/products/${p.slug}`, "weekly", 0.8))];
    } catch (e) {
        console.error("Sitemap: could not load products", e);
        return pages;
    }
}
