import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/i18n/link";
import { hasLocale, localizePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localeAlternates } from "@/i18n/metadata";
import { z } from "zod";
import { CollectionCard } from "@/components/shop/collection-card";
import { CollectionHero } from "@/components/shop/collection-hero";
import { DistanceGuide } from "@/components/shop/distance-guide";
import { ShoeArt } from "@/components/shop/shoe-art";
import { collectionBackground } from "@/server/modules/collections/backgrounds";
import { getCollection } from "@/server/modules/collections/collections";
import { CATEGORIES } from "@/server/modules/products/product.model";
import { listProducts } from "@/server/modules/products/product.service";

export const revalidate = 60;
export const dynamicParams = false;

const categorySchema = z.enum(CATEGORIES);
const base = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
const linkClass =
    "inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-xs uppercase tracking-wide text-paper transition-colors hover:bg-accent hover:text-ink";

export function generateStaticParams() {
    return CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/collections/[category]">): Promise<Metadata> {
    const { lang, category } = await params;
    const parsed = categorySchema.safeParse(category);
    if (!hasLocale(lang) || !parsed.success) return {};
    const cfg = getCollection(lang, parsed.data);

    return {
        title: cfg.title,
        description: cfg.description,
        alternates: localeAlternates(lang, `/collections/${parsed.data}`),
        openGraph: {
            title: cfg.title,
            description: cfg.description,
            ...(cfg.heroImage ? { images: [cfg.heroImage] } : {}),
        },
    };
}

export default async function CollectionPage({ params }: PageProps<"/[lang]/collections/[category]">) {
    const { lang, category: rawCategory } = await params;
    const parsed = categorySchema.safeParse(rawCategory);
    if (!hasLocale(lang) || !parsed.success) notFound();
    const dict = dictionaries[lang];

    const category = parsed.data;
    const cfg = getCollection(lang, category);
    const other = cfg.crossLink.category;
    const products = await listProducts({ category });
    const names = new Map(products.map((p) => [p.slug, p.name]));

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: cfg.title,
        description: cfg.description,
        url: `${base}${localizePath(lang, `/collections/${category}`)}`,
        inLanguage: lang,
        mainEntity: {
            "@type": "ItemList",
            itemListElement: products.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: p.name,
                url: `${base}${localizePath(lang, `/products/${p.slug}`)}`,
            })),
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />
            <CollectionHero config={{ ...cfg, heroImage: collectionBackground(category) ?? cfg.heroImage }} />

            <div
                id="essentials"
                className="mx-auto grid max-w-[1600px] scroll-mt-20 gap-8 px-6 py-12 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-12 lg:px-20 lg:py-16"
            >
                <DistanceGuide guide={cfg.guide} names={names} />

                <section aria-labelledby="essentials-title">
                    <h2 id="essentials-title" className="text-center font-display text-3xl uppercase md:text-4xl">
                        {cfg.essentialsTitle}
                    </h2>

                    {products.length === 0 ? (
                        <p className="mt-10 text-center text-muted">{dict.collection.empty}</p>
                    ) : (
                        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {products.map((p) => (
                                <CollectionCard key={p.id} product={p} />
                            ))}
                        </div>
                    )}

                    <div className="mt-5 grid overflow-hidden rounded-xl bg-glacier md:grid-cols-[1.4fr_1fr]">
                        <div className="p-8 md:p-10">
                            <h3 className="font-display text-3xl uppercase md:text-4xl">{cfg.crossLink.title}</h3>
                            <p className="mt-3 max-w-sm text-muted">{cfg.crossLink.body}</p>
                            <Link href={`/collections/${other}`} className={`mt-6 ${linkClass}`}>
                                {getCollection(lang, other).ctaLabel} <span aria-hidden>→</span>
                            </Link>
                        </div>
                        <div className="relative hidden min-h-[200px] md:block">
                            <ShoeArt seed={other} svgClassName="w-3/4" />
                        </div>
                    </div>
                </section>
            </div>

            <section className="border-t border-line">
                <div className="mx-auto max-w-3xl px-6 py-20 text-center">
                    <h2 className="font-display text-3xl uppercase md:text-5xl">{cfg.story.title}</h2>
                    <p className="mx-auto mt-4 max-w-md text-muted">{cfg.story.body}</p>
                    <Link
                        href={cfg.story.cta.href}
                        className="mt-6 inline-block underline decoration-accent decoration-2 underline-offset-8 hover:text-accent"
                    >
                        {cfg.story.cta.label}
                    </Link>
                </div>
            </section>
        </>
    );
}