import { z } from "zod";
import { dollarsToCents } from "@/server/lib/money";
import { parseTones } from "./attributes";
import { CATEGORIES } from "./product.model";

export function slugify(input: string) {
    return input
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40)
        .replace(/-+$/g, "");
}

export function parseSizes(input: string): number[] {
    const sizes = input.split(/[\s,]+/).filter(Boolean).map(Number);
    if (sizes.length === 0 || !sizes.every((n) => Number.isInteger(n) && n >= 30 && n <= 55)) return [];
    return [...new Set(sizes)].sort((a, b) => a - b);
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const IMAGE_RE = /^\/products\/[\w.-]+$/;
export const MAX_IMAGES = 8;

/** One path per line (commas also work). Returns null when anything is invalid. */
export function parseImages(input: string): string[] | null {
    const paths = input
        .split(/[\r\n,]+/)
        .map((p) => p.trim())
        .filter(Boolean);
    if (paths.length > MAX_IMAGES || !paths.every((p) => IMAGE_RE.test(p))) return null;
    return [...new Set(paths)];
}

const imagesField = z
    .string()
    .default("")
    .refine(
        (v) => parseImages(v) !== null,
        `Images must be paths like /products/name.jpg, one per line, up to ${MAX_IMAGES}`,
    );
const hoverField = z.string().optional();
const tonesField = z
    .string()
    .default("")
    .refine((v) => parseTones(v) !== null, "Choose up to 4 colors from the list");

/** The hover swap needs a second image, so the flag is ignored for single-image products. */
function imageData(raw: string, hover: string | undefined) {
    const images = parseImages(raw) ?? [];
    return { images, hoverImage: hover === "on" && images.length >= 2 };
}


export const productFormSchema = z
    .object({
        name: z.string().trim().min(2, "Name is too short").max(80, "Name is too long"),
        slug: z.string().trim().toLowerCase(),
        category: z.enum(CATEGORIES, "Choose a category"),
        price: z
            .string()
            .trim()
            .refine((v) => dollarsToCents(v) !== null, "Price must look like 149.90"),
        description: z.string().trim().min(10, "Description is too short").max(500, "Description is too long"),
        color: z.string().trim().min(1, "Color is required").max(30, "Color is too long"),
        sizes: z.string().refine((v) => parseSizes(v).length > 0, "Enter EU sizes from 30 to 55, e.g. 40, 41, 42"),
        stock: z.coerce
            .number()
            .int("Stock must be a whole number")
            .min(0, "Stock cannot be negative")
            .max(1000, "Stock is too large"),
        images: imagesField,
        hoverImage: hoverField,
        tones: tonesField,
    })
    .transform((v) => ({
        name: v.name,
        slug: v.slug || slugify(v.name),
        category: v.category,
        description: v.description,
        priceCents: dollarsToCents(v.price) ?? 0,
        color: v.color,
        sizes: parseSizes(v.sizes),
        stock: v.stock,
        tones: parseTones(v.tones) ?? [],
        ...imageData(v.images, v.hoverImage),
    }))
    .refine((v) => SLUG_RE.test(v.slug) && v.slug.length <= 40, {
        message: "Slug: lowercase letters, digits and hyphens only, up to 40 characters",
        path: ["slug"],
    });

export type ProductFormData = z.output<typeof productFormSchema>;

export const productEditSchema = z
    .object({
        name: z.string().trim().min(2, "Name is too short").max(80, "Name is too long"),
        category: z.enum(CATEGORIES, "Choose a category"),
        price: z
            .string()
            .trim()
            .refine((v) => dollarsToCents(v) !== null, "Price must look like 149.90"),
        description: z.string().trim().min(10, "Description is too short").max(500, "Description is too long"),
        color: z.string().trim().min(1, "Color is required").max(30, "Color is too long"),
        images: imagesField,
        hoverImage: hoverField,
        tones: tonesField,
    })
    .transform((v) => ({
        name: v.name,
        category: v.category,
        description: v.description,
        priceCents: dollarsToCents(v.price) ?? 0,
        color: v.color,
        tones: parseTones(v.tones) ?? [],
        ...imageData(v.images, v.hoverImage),
    }));

export type ProductEditData = z.output<typeof productEditSchema>;

export function parseStockChanges(values: Record<string, string>): { sku: string; delta: number }[] | null {
    const changes: { sku: string; delta: number }[] = [];
    for (const [key, raw] of Object.entries(values)) {
        if (!key.startsWith("stock:")) continue;
        const sku = key.slice("stock:".length);
        const origRaw = values[`orig:${sku}`];
        if (raw.trim() === "" || origRaw === undefined || origRaw.trim() === "") return null;

        const next = Number(raw);
        const prev = Number(origRaw);
        if (!Number.isInteger(next) || next < 0 || next > 1000 || !Number.isInteger(prev) || prev < 0) return null;
        if (next !== prev) changes.push({ sku, delta: next - prev });
    }
    return changes;
}