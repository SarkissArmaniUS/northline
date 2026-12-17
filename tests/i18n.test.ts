import { describe, expect, it } from "vitest";
import { hasLocale, localizePath, stripLocale, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { COLLECTIONS, getCollection } from "@/server/modules/collections/collections";
import { productDescription } from "@/server/modules/products/product-copy";
import { CATEGORIES } from "@/server/modules/products/product.model";

const TRANSLATED: Locale[] = ["fr", "de", "it"];

describe("localizePath", () => {
    it("keeps English at the site root", () => {
        expect(localizePath("en", "/")).toBe("/");
        expect(localizePath("en", "/products?category=running")).toBe("/products?category=running");
    });

    it("prefixes other languages and keeps query and hash", () => {
        expect(localizePath("fr", "/")).toBe("/fr");
        expect(localizePath("fr", "/products")).toBe("/fr/products");
        expect(localizePath("fr", "/products?category=running")).toBe("/fr/products?category=running");
        expect(localizePath("fr", "/#route")).toBe("/fr#route");
        expect(localizePath("de", "/products")).toBe("/de/products");
        expect(localizePath("it", "/products")).toBe("/it/products");
    });

    it("does not double-prefix and leaves API, anchors and external URLs alone", () => {
        expect(localizePath("fr", "/fr/cart")).toBe("/fr/cart");
        expect(localizePath("fr", "/api/checkout")).toBe("/api/checkout");
        expect(localizePath("fr", "#essentials")).toBe("#essentials");
        expect(localizePath("fr", "https://example.com")).toBe("https://example.com");
        expect(localizePath("fr", "//evil.example")).toBe("//evil.example");
    });
});

describe("stripLocale", () => {
    it("separates the locale from the path", () => {
        expect(stripLocale("/fr/products")).toEqual({ locale: "fr", path: "/products" });
        expect(stripLocale("/de")).toEqual({ locale: "de", path: "/" });
        expect(stripLocale("/products")).toEqual({ locale: "en", path: "/products" });
        expect(stripLocale("/")).toEqual({ locale: "en", path: "/" });
    });

    it("does not mistake a path that merely starts with a locale code", () => {
        expect(stripLocale("/frost").locale).toBe("en");
        expect(stripLocale("/design").locale).toBe("en");
        expect(hasLocale("fr")).toBe(true);
        expect(hasLocale("de")).toBe(true);
        expect(hasLocale("it")).toBe(true);
        expect(hasLocale("es")).toBe(false);
    });
});

function leaves(obj: unknown, prefix = ""): [string, string][] {
    if (typeof obj === "string") return [[prefix, obj]];
    if (Array.isArray(obj)) return obj.flatMap((v, i) => leaves(v, `${prefix}[${i}]`));
    return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) => leaves(v, prefix ? `${prefix}.${k}` : k));
}

describe.each(TRANSLATED)("dictionary: %s", (locale) => {
    const en = leaves(dictionaries.en);
    const tr = leaves(dictionaries[locale]);

    it("has exactly the same keys as English", () => {
        expect(tr.map(([k]) => k)).toEqual(en.map(([k]) => k));
    });

    it("has no empty strings", () => {
        for (const [key, value] of tr) expect(value.trim(), key).not.toBe("");
    });

    it("uses the same {placeholders} as English", () => {
        const names = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
        en.forEach(([key, value], i) => expect(names(tr[i][1]), key).toEqual(names(value)));
    });
});

describe("fmt", () => {
    it("fills placeholders", () => {
        expect(fmt(dictionaries.fr.cart.size, { size: 42 })).toBe("Taille EU 42");
        expect(fmt(dictionaries.de.cart.size, { size: 42 })).toBe("Größe EU 42");
        expect(fmt(dictionaries.it.cart.size, { size: 42 })).toBe("Taglia EU 42");
    });
});

describe.each(TRANSLATED)("translated content: %s", (locale) => {
    it("has collections that mirror the English structure", () => {
        for (const c of CATEGORIES) {
            const en = COLLECTIONS[c];
            const tr = getCollection(locale, c);
            expect(tr.crossLink.category).toBe(en.crossLink.category);
            expect(tr.heroImage).toBe(en.heroImage);
            expect(tr.guide.stops.map((s) => [s.slug, s.kind])).toEqual(en.guide.stops.map((s) => [s.slug, s.kind]));
            expect(tr.title).not.toBe("");
        }
    });

    it("translates seeded product descriptions and falls back to English otherwise", () => {
        expect(productDescription(locale, { slug: "tempo-01", description: "x" })).not.toBe("x");
        expect(productDescription(locale, { slug: "new-admin-product", description: "Custom text" })).toBe("Custom text");
    });
});

describe("product descriptions", () => {
    it("keep the stored text in English", () => {
        expect(productDescription("en", { slug: "tempo-01", description: "Original" })).toBe("Original");
    });
});
