import { connectDB } from "@/server/lib/db";
import { Product, type Category } from "./product.model";
import { cache } from "react";
import { Order } from "../orders/order.model";
import type { ShopFacets } from "@/components/shop/shop-query";

export type ProductDTO = {
    id: string;
    slug: string;
    name: string;
    category: Category;
    description: string;
    priceCents: number;
    currency: string;
    images: string[];
    hoverImage: boolean;
};

export async function listPopularProducts(limit = 8): Promise<ProductDTO[]> {
    await connectDB();

    const top = await Order.aggregate<{ _id: string; sold: number }>([
        { $match: { status: { $in: ["paid", "shipped"] } } },
        { $unwind: "$items" },
        { $group: { _id: "$items.slug", sold: { $sum: "$items.qty" } } },
        { $sort: { sold: -1 } },
        { $limit: limit },
    ]);

    const all = await listProducts();
    const bySlug = new Map(all.map((p) => [p.slug, p]));
    const ranked = top.map((t) => bySlug.get(t._id)).filter((p): p is ProductDTO => Boolean(p));
    const rest = all.filter((p) => !ranked.includes(p));

    return [...ranked, ...rest].slice(0, limit);
}

export type ProductFilter = {
    category?: Category;
    colors?: string[];
    sizes?: number[];
    maxPriceCents?: number;
    inStock?: boolean;
    sort?: "new" | "price-asc" | "price-desc";
};

const SORT_ORDER = {
    new: { createdAt: -1 },
    "price-asc": { priceCents: 1, createdAt: -1 },
    "price-desc": { priceCents: -1, createdAt: -1 },
} as const;

async function queryProducts(filter: ProductFilter) {
    await connectDB();

    // One variant has to match all chosen options at once
    const variant = {
        ...(filter.colors?.length ? { color: { $in: filter.colors } } : {}),
        ...(filter.sizes?.length ? { size: { $in: filter.sizes } } : {}),
        ...(filter.inStock ? { stock: { $gte: 1 } } : {}),
    };

    return Product.find({
        isActive: true,
        ...(filter.category ? { category: filter.category } : {}),
        ...(filter.maxPriceCents !== undefined ? { priceCents: { $lte: filter.maxPriceCents } } : {}),
        ...(Object.keys(variant).length ? { variants: { $elemMatch: variant } } : {}),
    })
        .sort(SORT_ORDER[filter.sort ?? "new"])
        .lean();
}

type ProductQueryDoc = Awaited<ReturnType<typeof queryProducts>>[number];

const toDTO = (d: ProductQueryDoc): ProductDTO => ({
    id: String(d._id),
    slug: d.slug,
    name: d.name,
    category: d.category as Category,
    description: d.description,
    priceCents: d.priceCents,
    currency: d.currency,
    images: d.images,
    hoverImage: Boolean(d.hoverImage),
});

export async function listProducts(filter: ProductFilter = {}): Promise<ProductDTO[]> {
    return (await queryProducts(filter)).map(toDTO);
}

export type ProductVariantDTO = { sku: string; color: string; size: number; stock: number };

// Used by pages that filter in the browser
export async function listProductsWithVariants(filter: ProductFilter = {}): Promise<(ProductDTO & { variants: ProductVariantDTO[] })[]> {
    return (await queryProducts(filter)).map((d) => ({
        ...toDTO(d),
        variants: d.variants.map((v) => ({ sku: v.sku, color: v.color, size: v.size, stock: v.stock })),
    }));
}

export async function getShopFacets(category?: Category): Promise<ShopFacets> {
    await connectDB();
    const docs = await Product.find({ isActive: true, ...(category ? { category } : {}) })
        .select("priceCents variants.color variants.size")
        .lean();

    const colors = new Set<string>();
    const sizes = new Set<number>();
    for (const d of docs) {
        for (const v of d.variants) {
            colors.add(v.color);
            sizes.add(v.size);
        }
    }
    const prices = docs.map((d) => d.priceCents);

    return {
        colors: [...colors].sort(),
        sizes: [...sizes].sort((a, b) => a - b),
        minPrice: prices.length ? Math.floor(Math.min(...prices) / 100) : 0,
        maxPrice: prices.length ? Math.ceil(Math.max(...prices) / 100) : 0,
    };
}

export type ProductDetailDTO = ProductDTO & {
    variants: { sku: string; color: string; size: number; stock: number }[];
};

export const getProductBySlug = cache(async (slug: string): Promise<ProductDetailDTO | null> => {
    await connectDB();
    const d = await Product.findOne({ slug, isActive: true }).lean();
    if (!d) return null;

    return {
        id: String(d._id),
        slug: d.slug,
        name: d.name,
        category: d.category as Category,
        description: d.description,
        priceCents: d.priceCents,
        currency: d.currency,
        images: d.images,
        hoverImage: Boolean(d.hoverImage),
        variants: d.variants.map((v) => ({ sku: v.sku, color: v.color, size: v.size, stock: v.stock })),
    };
});

export async function findDemoSku(): Promise<string | null> {
    await connectDB();
    const p = await Product.findOne({ isActive: true, variants: { $elemMatch: { stock: { $gte: 1 } } } })
        .sort({ createdAt: 1 })
        .lean();
    if (!p) return null;

    const variant = p.variants.find((v) => v.size === 42 && v.stock >= 1) ?? p.variants.find((v) => v.stock >= 1);
    return variant?.sku ?? null;
}