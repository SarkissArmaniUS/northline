import { describe, expect, it } from "vitest";
import { COLLECTIONS } from "@/server/modules/collections/collections";
import { CATEGORIES } from "@/server/modules/products/product.model";

describe("collections config", () => {
    it("has a config for every category", () => {
        for (const c of CATEGORIES) expect(COLLECTIONS[c]).toBeDefined();
    });

    it("cross-links to a different, existing category", () => {
        for (const c of CATEGORIES) {
            const target = COLLECTIONS[c].crossLink.category;
            expect(target).not.toBe(c);
            expect(CATEGORIES).toContain(target);
        }
    });

    it("has a route that starts, ends and has at least three product stops", () => {
        for (const c of CATEGORIES) {
            const stops = COLLECTIONS[c].guide.stops;
            expect(stops[0].kind).toBe("start");
            expect(stops[stops.length - 1].kind).toBe("end");
            expect(stops.filter((s) => s.slug).length).toBeGreaterThanOrEqual(3);
        }
    });

    it("uses local hero image paths only", () => {
        for (const c of CATEGORIES) {
            const img = COLLECTIONS[c].heroImage;
            if (img) expect(img).toMatch(/^\/hero\/[\w.-]+$/);
        }
    });
});