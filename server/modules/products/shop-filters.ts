import { z } from "zod";
import { SORTS, type ShopState } from "@/components/shop/shop-query";
import { TONES } from "./attributes";
import { CATEGORIES } from "./product.model";

const many = (v: string | string[] | undefined): string[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

const colorSchema = z.enum(TONES);
const sizeSchema = z.coerce.number().int().min(30).max(55);

export function parseShopState(sp: Record<string, string | string[] | undefined>): ShopState {
    const category = z.enum(CATEGORIES).safeParse(many(sp.category)[0]);
    const maxPrice = z.coerce.number().int().min(1).max(100000).safeParse(many(sp.maxPrice)[0]);
    const sort = z.enum(SORTS).safeParse(many(sp.sort)[0]);

    const colors = many(sp.color)
        .slice(0, 20)
        .flatMap((c) => {
            const r = colorSchema.safeParse(c);
            return r.success ? [r.data] : [];
        });
    const sizes = many(sp.size)
        .slice(0, 30)
        .flatMap((s) => {
            const r = sizeSchema.safeParse(s);
            return r.success ? [r.data] : [];
        });

    return {
        category: category.success ? category.data : undefined,
        colors: [...new Set(colors)],
        sizes: [...new Set(sizes)].sort((a, b) => a - b),
        maxPrice: maxPrice.success ? maxPrice.data : undefined,
        inStock: many(sp.inStock)[0] === "1",
        sort: sort.success ? sort.data : "new",
    };
}
