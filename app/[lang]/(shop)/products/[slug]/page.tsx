import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, localizePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localeAlternates } from "@/i18n/metadata";
import { productDescription } from "@/server/modules/products/product-copy";
import { formatPrice } from "@/components/shop/format-price";
import { SizeSelector } from "@/components/shop/size-selector";
import { getProductBySlug } from "@/server/modules/products/product.service";
import { ProductGallery } from "@/components/shop/product-gallery";
import { ProductImage } from "@/components/shop/product-image";

const base = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[slug]">): Promise<Metadata> {
    const { lang, slug } = await params;
    if (!hasLocale(lang)) return {};
    const product = await getProductBySlug(slug);
    if (!product) return {};
    const description = productDescription(lang, product);

    return {
        title: product.name,
        description,
        alternates: localeAlternates(lang, `/products/${product.slug}`),
        openGraph: {
            title: product.name,
            description,
            ...(product.images.length > 0 ? { images: product.images } : {}),
        },
    };
}

export default async function ProductPage({ params }: PageProps<"/[lang]/products/[slug]">) {
    const { lang, slug } = await params;
    if (!hasLocale(lang)) notFound();
    const dict = dictionaries[lang];
    const product = await getProductBySlug(slug);
    if (!product) notFound();
    const description = productDescription(lang, product);

    const inStock = product.variants.some((v) => v.stock > 0);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description,
        url: `${base}${localizePath(lang, `/products/${product.slug}`)}`,
        inLanguage: lang,
        ...(product.images.length > 0 ? { image: product.images } : {}),
        sku: product.variants[0]?.sku,
        brand: { "@type": "Brand", name: "Northline" },
        offers: {
            "@type": "Offer",
            price: (product.priceCents / 100).toFixed(2),
            priceCurrency: product.currency.toUpperCase(),
            availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        },
    };

    return (
        <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />

            {product.images.length > 0 ? (
                <ProductGallery images={product.images} name={product.name} />
            ) : (
                <div className="w-full">
                    <ProductImage
                        alt={product.name}
                        slug={product.slug}
                        sizes="(min-width: 1024px) 45vw, 100vw"
                    />
                </div>
            )}

            <div className="lg:pt-4">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">{dict.categories[product.category]}</p>
                <h1 className="mt-3 font-display text-5xl tracking-tight md:text-6xl">{product.name}</h1>
                <p className="mt-4 text-lg">{formatPrice(product.priceCents, product.currency, lang)}</p>
                <p className="mt-6 max-w-md text-muted">{description}</p>

                <div className="mt-10">
                    <SizeSelector
                        product={{
                            slug: product.slug,
                            name: product.name,
                            priceCents: product.priceCents,
                            currency: product.currency,
                            image: product.images[0],
                        }}
                        variants={product.variants}
                    />
                </div>
            </div>
        </section>
    );
}