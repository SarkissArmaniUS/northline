import { describe, expect, it } from "vitest";
import { type GalleryNode, galleryLayout, MAX_TILES } from "@/components/shop/gallery-layout";

function tiles(nodes: GalleryNode[]): number[] {
    return nodes.flatMap((n) => ("children" in n ? tiles(n.children) : [n.tile]));
}

describe("galleryLayout", () => {
    it("draws exactly as many tiles as there are photos, up to the mosaic limit, in order", () => {
        for (let n = 1; n <= MAX_TILES; n++) {
            const layout = galleryLayout(n);
            expect(layout.shown).toBe(n);
            expect(tiles(layout.nodes)).toEqual(Array.from({ length: n }, (_, i) => i));
        }
        expect(galleryLayout(MAX_TILES + 3).shown).toBe(MAX_TILES);
    });

    it("reports photos that do not fit as hidden", () => {
        expect(galleryLayout(5).hidden).toBe(0);
        expect(galleryLayout(8).hidden).toBe(3);
    });

    it("handles no photos", () => {
        expect(galleryLayout(0)).toEqual({ container: "", nodes: [], shown: 0, hidden: 0 });
    });

    it("splits the right-hand column of the five-photo mosaic like the design mock", () => {
        const [, right] = galleryLayout(5).nodes;
        expect("children" in right).toBe(true);
        if (!("children" in right)) return;
        const [top, bottom] = right.children;
        expect("tile" in top && top.cls).toContain("lg:flex-[54]");
        expect("children" in bottom).toBe(true);
        if ("children" in bottom) expect(bottom.children.map((c) => c.cls.match(/lg:flex-\[(\d+)\]/)?.[1])).toEqual(["15", "13", "24"]);
    });
});
