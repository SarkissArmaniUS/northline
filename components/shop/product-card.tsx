import Link from "@/i18n/link";
import { formatPrice } from "./format-price";
import { getDict } from "@/i18n/server";
import type { ProductDTO } from "@/server/modules/products/product.service";
import { ProductImage } from "./product-image";

export async function ProductCard({ product }: { product: ProductDTO }) {
    const { locale, dict } = await getDict();
    return (
        <Link href={`/products/${product.slug}`} className="group block">
            <ProductImage
                src={product.images[0]}
                alt={product.name}
                slug={product.slug}
                sizes="(min-width: 768px) 33vw, 50vw"
                hoverSrc={product.hoverImage ? product.images[1] : undefined}
                gear={product.kind === "gear"}
            />
            <div className="mt-3 flex items-baseline justify-between gap-3">
                <h3 className="text-sm font-semibold underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-accent">
                    {product.name}
                </h3>
                <p className="text-sm">{formatPrice(product.priceCents, product.currency, locale)}</p>
            </div>
            <p className="mt-1 text-xs text-muted">
                {product.kind === "gear" ? dict.product.gear : dict.categories[product.category]}
            </p>
        </Link>
    );
}