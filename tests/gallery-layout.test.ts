import { describe, expect, it } from "vitest";
import { galleryLayout, MAX_TILES } from "@/components/shop/gallery-layout";

describe("galleryLayout", () => {
    it("shows exactly as many tiles as there are photos, up to the mosaic limit", () => {
        for (let n = 1; n <= MAX_TILES; n++) expect(galleryLayout(n).tiles).toHaveLength(n);
        expect(galleryLayout(MAX_TILES + 3).tiles).toHaveLength(MAX_TILES);
    });

    it("reports photos that do not fit as hidden", () => {
        expect(galleryLayout(5).hidden).toBe(0);
        expect(galleryLayout(8).hidden).toBe(3);
    });

    it("handles no photos", () => {
        expect(galleryLayout(0)).toEqual({ container: "", tiles: [], hidden: 0 });
    });

    it("places every desktop tile inside the 12 x 6 grid without overlaps", () => {
        for (let n = 2; n <= MAX_TILES; n++) {
            const used = new Set<string>();
            for (const classes of galleryLayout(n).tiles) {
                const col = /lg:col-\[(\d+)\/(\d+)\]/.exec(classes);
                const row = /lg:row-\[(\d+)\/(\d+)\]/.exec(classes);
                expect(col && row).toBeTruthy();
                const [c1, c2, r1, r2] = [col![1], col![2], row![1], row![2]].map(Number);
                expect(c1).toBeGreaterThanOrEqual(1);
                expect(c2).toBeLessThanOrEqual(13);
                expect(r1).toBeGreaterThanOrEqual(1);
                expect(r2).toBeLessThanOrEqual(7);
                for (let c = c1; c < c2; c++) {
                    for (let r = r1; r < r2; r++) {
                        const cell = `${c}:${r}`;
                        expect(used.has(cell), `${n} photos: cell ${cell} used twice`).toBe(false);
                        used.add(cell);
                    }
                }
            }
            expect(used.size, `${n} photos should fill the whole grid`).toBe(72);
        }
    });
});
