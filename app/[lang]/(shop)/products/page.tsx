import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import Link from "@/i18n/link";
import { hasLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localeAlternates } from "@/i18n/metadata";
import { ProductCard } from "@/components/shop/product-card";
import { CATEGORIES } from "@/server/modules/products/product.model";
import { listProducts } from "@/server/modules/products/product.service";

const categorySchema = z.enum(CATEGORIES).optional().catch(undefined);

export async function generateMetadata({ params }: PageProps<"/[lang]/products">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    return { title: dictionaries[lang].shop.title, alternates: localeAlternates(lang, "/products") };
}

export default async function ProductsPage({ params, searchParams }: PageProps<"/[lang]/products">) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const dict = dictionaries[lang];

    const sp = await searchParams;
    const category = categorySchema.parse(sp.category);
    const products = await listProducts({ category });

    const tabs = [
        { label: dict.categories.all, value: undefined },
        ...CATEGORIES.map((c) => ({ label: dict.categories[c], value: c })),
    ];

    return (
        <section className="mx-auto max-w-7xl px-6 py-16">
            <h1 className="font-display text-6xl md:text-8xl">{dict.shop.title}</h1>

            <nav className="mt-8 flex gap-6 border-b border-line pb-4 text-sm">
                {tabs.map((t) => (
                    <Link
                        key={t.label}
                        href={t.value ? `/products?category=${t.value}` : "/products"}
                        className={
                            t.value === category
                                ? "text-ink underline decoration-accent decoration-2 underline-offset-8"
                                : "text-muted hover:text-ink"
                        }
                    >
                        {t.label}
                    </Link>
                ))}
            </nav>

            {products.length === 0 ? (
                <p className="mt-16 text-muted">{dict.shop.empty}</p>
            ) : (
                <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3">
                    {products.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            )}
        </section>
    );
}
