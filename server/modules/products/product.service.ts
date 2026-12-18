import { connectDB } from "@/server/lib/db";
import { Product, type Category } from "./product.model";
import { cache } from "react";
import { Order } from "../orders/order.model";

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

export async function listProducts(filter: { category?: Category } = {}): Promise<ProductDTO[]> {
    await connectDB();
    const docs = await Product.find({
        isActive: true,
        ...(filter.category ? { category: filter.category } : {}),
    })
        .sort({ createdAt: -1 })
        .lean();

    return docs.map((d) => ({
        id: String(d._id),
        slug: d.slug,
        name: d.name,
        category: d.category as Category,
        description: d.description,
        priceCents: d.priceCents,
        currency: d.currency,
        images: d.images,
        hoverImage: Boolean(d.hoverImage),
    }));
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