import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/i18n/link";
import { hasLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { localeAlternates } from "@/i18n/metadata";
import { ProductCard } from "@/components/shop/product-card";
import { ShopFilters, SortSelect } from "@/components/shop/shop-filters";
import { buildShopQuery, type ShopState } from "@/components/shop/shop-query";
import { CATEGORIES, type Category } from "@/server/modules/products/product.model";
import { getShopFacets, listProducts } from "@/server/modules/products/product.service";
import { parseShopState } from "@/server/modules/products/shop-filters";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    return { title: dictionaries[lang].shop.title, alternates: localeAlternates(lang, "/products") };
}

export default async function ProductsPage({ params, searchParams }: PageProps<"/[lang]/products">) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const dict = dictionaries[lang];

    const state = parseShopState(await searchParams);
    const [products, facets, gear] = await Promise.all([
        listProducts({
            category: state.category,
            colors: state.colors,
            sizes: state.sizes,
            maxPriceCents: state.maxPrice !== undefined ? state.maxPrice * 100 : undefined,
            inStock: state.inStock,
            sort: state.sort,
        }),
        getShopFacets(state.category),
        listProducts({ kind: "gear" }),
    ]);

    const tabs = [
        { label: dict.categories.all, value: undefined },
        ...CATEGORIES.map((c) => ({ label: dict.categories[c], value: c })),
    ];
    const tabHref = (category?: Category): string => {
        const next: ShopState = { ...state, category };
        return `/products${buildShopQuery(next)}`;
    };
    const countLabel = products.length === 1 ? dict.filters.resultsOne : fmt(dict.filters.results, { n: products.length });

    return (
        <section className="mx-auto max-w-7xl px-6 py-16">
            <h1 className="font-display text-6xl md:text-8xl">{dict.shop.title}</h1>

            <nav className="mt-8 flex gap-6 border-b border-line pb-4 text-sm">
                {tabs.map((t) => (
                    <Link
                        key={t.label}
                        href={tabHref(t.value)}
                        className={
                            t.value === state.category
                                ? "text-ink underline decoration-accent decoration-2 underline-offset-8"
                                : "text-muted hover:text-ink"
                        }
                    >
                        {t.label}
                    </Link>
                ))}
                {gear.length > 0 && (
                    <a href="#gear" className="ml-auto text-muted hover:text-ink">
                        {dict.shop.gear} ↓
                    </a>
                )}
            </nav>

            <div className="mt-10 grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
                <ShopFilters state={state} facets={facets} />

                <div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <p className="text-sm text-muted" aria-live="polite">
                            {countLabel}
                        </p>
                        <SortSelect state={state} />
                    </div>

                    {products.length === 0 ? (
                        <p className="mt-16 text-muted">{dict.filters.empty}</p>
                    ) : (
                        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 xl:grid-cols-3">
                            {products.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {gear.length > 0 && (
                <div id="gear" className="mt-24 scroll-mt-24 border-t border-line pt-12">
                    <h2 className="font-display text-4xl md:text-5xl">{dict.shop.gear}</h2>
                    <p className="mt-3 max-w-xl text-sm text-muted">{dict.shop.gearIntro}</p>
                    <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
                        {gear.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
