import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, localizePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localeAlternates } from "@/i18n/metadata";
import { AlpineHero } from "@/components/shop/alpine-hero";
import { PopularCarousel } from "@/components/shop/popular-carousel";
import { RouteMap } from "@/components/shop/route-map";

export const revalidate = 300;

const base = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    return { alternates: localeAlternates(lang, "/") };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const dict = dictionaries[lang];

    const url = `${base}${localizePath(lang, "/")}`;
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            { "@type": "Organization", name: "Northline", url },
            { "@type": "WebSite", name: "Northline", url, inLanguage: lang },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />
            <AlpineHero />
            <PopularCarousel />
            <section id="route" className="mx-auto max-w-7xl scroll-mt-20 px-6 pb-24 pt-16">
                <h2 className="font-display text-3xl uppercase md:text-5xl">{dict.route.title}</h2>
                <p className="mt-3 max-w-md text-muted">{dict.route.body}</p>
                <RouteMap />
            </section>
        </>
    );
}
