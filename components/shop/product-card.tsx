import Link from "next/link";
import type { ProductDTO } from "@/server/modules/products/product.service";
import { ProductImage } from "./product-image";

export function formatPrice(cents: number, currency = "usd") {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}

export function ProductCard({ product }: { product: ProductDTO }) {
    return (
        <Link href={`/products/${product.slug}`} className="group block">
            <ProductImage
                src={product.images[0]}
                alt={product.name}
                slug={product.slug}
                sizes="(min-width: 768px) 33vw, 50vw"
            />
            <div className="mt-3 flex items-baseline justify-between gap-3">
                <h3 className="text-sm font-semibold underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-accent">
                    {product.name}
                </h3>
                <p className="text-sm">{formatPrice(product.priceCents, product.currency)}</p>
            </div>
            <p className="mt-1 text-xs capitalize text-muted">{product.category}</p>
            {/*<div className="mt-4 flex items-baseline justify-between gap-4">*/}
            {/*    <h3 className="font-display text-3xl leading-none underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-accent">*/}
            {/*        {product.name}*/}
            {/*    </h3>*/}
            {/*    <p className="text-sm">{formatPrice(product.priceCents, product.currency)}</p>*/}
            {/*</div>*/}
        </Link>
    );
}