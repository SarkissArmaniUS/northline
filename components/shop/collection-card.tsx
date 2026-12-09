import Link from "next/link";
import type { ProductDTO } from "@/server/modules/products/product.service";
import { formatPrice } from "./product-card";
import { ProductImage } from "./product-image";

export function CollectionCard({ product }: { product: ProductDTO }) {
    return (
        <Link
            href={`/products/${product.slug}`}
            className="group flex h-full flex-col rounded-xl border border-line bg-paper p-2.5 transition-colors hover:border-ink"
        >
            <ProductImage
                src={product.images[0]}
                alt={product.name}
                slug={product.slug}
                sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw"
            />
            <div className="flex flex-1 flex-col items-center px-2 pb-3 pt-4 text-center">
                <h3 className="font-semibold">{product.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{product.description}</p>
                <div className="mt-auto flex flex-col items-center pt-3">
                    <p className="text-sm">{formatPrice(product.priceCents, product.currency)}</p>
                    <span className="mt-3 rounded-full bg-ink px-5 py-2 text-[11px] uppercase tracking-wide text-paper transition-colors group-hover:bg-accent group-hover:text-ink">
                        Shop now
                    </span>
                </div>
            </div>
        </Link>
    );
}