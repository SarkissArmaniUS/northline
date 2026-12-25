import { describe, expect, it } from "vitest";
import { buildShopQuery, EMPTY_STATE, matchesShopState, toggle } from "@/components/shop/shop-query";

const product = {
    priceCents: 14000,
    tones: ["white", "beige"],
    variants: [
        { size: 41, stock: 0 },
        { size: 42, stock: 5 },
        { size: 43, stock: 3 },
    ],
};

describe("matchesShopState", () => {
    it("matches everything with no filters", () => {
        expect(matchesShopState(product, EMPTY_STATE)).toBe(true);
    });

    it("filters by price", () => {
        expect(matchesShopState(product, { ...EMPTY_STATE, maxPrice: 140 })).toBe(true);
        expect(matchesShopState(product, { ...EMPTY_STATE, maxPrice: 139 })).toBe(false);
    });

    it("matches any of the product colors", () => {
        expect(matchesShopState(product, { ...EMPTY_STATE, colors: ["beige"] })).toBe(true);
        expect(matchesShopState(product, { ...EMPTY_STATE, colors: ["red", "white"] })).toBe(true);
        expect(matchesShopState(product, { ...EMPTY_STATE, colors: ["red"] })).toBe(false);
    });

    it("combines color with size", () => {
        expect(matchesShopState(product, { ...EMPTY_STATE, colors: ["white"], sizes: [42] })).toBe(true);
        expect(matchesShopState(product, { ...EMPTY_STATE, colors: ["red"], sizes: [42] })).toBe(false);
        expect(matchesShopState(product, { ...EMPTY_STATE, colors: ["white"], sizes: [50] })).toBe(false);
    });

    it("respects the in-stock option per variant", () => {
        expect(matchesShopState(product, { ...EMPTY_STATE, sizes: [41], inStock: true })).toBe(false);
        expect(matchesShopState(product, { ...EMPTY_STATE, sizes: [42], inStock: true })).toBe(true);
    });
});

describe("shop query helpers", () => {
    it("builds a query string only from active filters", () => {
        expect(buildShopQuery(EMPTY_STATE)).toBe("");
        const q = buildShopQuery({ ...EMPTY_STATE, category: "running", colors: ["beige"], sizes: [42], maxPrice: 150, sort: "price-asc" });
        expect(q).toBe("?category=running&color=beige&size=42&maxPrice=150&sort=price-asc");
    });

    it("toggles a value in a list", () => {
        expect(toggle([1, 2], 2)).toEqual([1]);
        expect(toggle([1], 2)).toEqual([1, 2]);
    });
});
