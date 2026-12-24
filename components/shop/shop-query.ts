import type { Category } from "@/server/modules/products/product.model";

export const SORTS = ["new", "price-asc", "price-desc"] as const;
export type Sort = (typeof SORTS)[number];

export type ShopState = {
    category?: Category;
    colors: string[];
    sizes: number[];
    maxPrice?: number;
    inStock: boolean;
    sort: Sort;
};

export type ShopFacets = {
    colors: string[];
    sizes: number[];
    minPrice: number;
    maxPrice: number;
};

export function buildShopQuery(state: ShopState): string {
    const q = new URLSearchParams();
    if (state.category) q.set("category", state.category);
    for (const c of state.colors) q.append("color", c);
    for (const s of state.sizes) q.append("size", String(s));
    if (state.maxPrice !== undefined) q.set("maxPrice", String(state.maxPrice));
    if (state.inStock) q.set("inStock", "1");
    if (state.sort !== "new") q.set("sort", state.sort);
    const text = q.toString();
    return text ? `?${text}` : "";
}

export function activeFilterCount(state: ShopState): number {
    return state.colors.length + state.sizes.length + (state.maxPrice !== undefined ? 1 : 0) + (state.inStock ? 1 : 0);
}

export function toggle<T>(list: T[], value: T): T[] {
    return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}
