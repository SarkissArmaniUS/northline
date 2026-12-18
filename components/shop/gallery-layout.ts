/** How many tiles the product mosaic shows before collapsing the rest into "+N". */
export const MAX_TILES = 5;

export type GalleryNode =
    | { tile: number; cls: string }
    | { cls: string; children: GalleryNode[] };

export type GalleryLayout = {
    /** Classes for the grid container. */
    container: string;
    /** Tiles and the flex wrappers around them, in render order. */
    nodes: GalleryNode[];
    /** Number of tiles actually drawn. */
    shown: number;
    /** Number of photos that do not fit into the mosaic (shown as "+N" on the last tile). */
    hidden: number;
};

// Mobile: two columns, the first photo spans both, a lone last photo spans both too.
// Desktop (lg): nested flex boxes that reproduce the design mock (945 x 585): a big photo on the left (48%),
// a wide photo top right (54% of the height) and up to three narrow photos under it (15 : 13 : 24).
const GAP = "gap-1";
const MOBILE_TILE = "aspect-[4/5] lg:aspect-auto lg:min-h-0 lg:min-w-0";

function tile(i: number, shown: number, desktop: string): GalleryNode {
    const span = i === 0 || (i === shown - 1 && shown % 2 === 0) ? "col-span-2 " : "";
    return { tile: i, cls: `${span}${MOBILE_TILE} ${desktop}` };
}

const COLUMN = `contents lg:flex lg:min-h-0 lg:min-w-0 lg:flex-col ${"lg:gap-1"}`;
const ROW = `contents lg:flex lg:min-h-0 lg:min-w-0 ${"lg:gap-1"}`;

/**
 * Picks a layout for however many photos a product has, so one, two or eight photos all look intentional.
 *  1: one photo, filling the whole column
 *  2: two photos side by side
 *  3: big left, two stacked on the right
 *  4: big left, wide top right, two below it
 *  5+: big left, wide top right, three below it (as in the design mock)
 */
export function galleryLayout(count: number): GalleryLayout {
    const shown = Math.min(count, MAX_TILES);
    const hidden = Math.max(0, count - MAX_TILES);
    const container = `grid grid-cols-2 ${GAP} lg:flex lg:aspect-[945/585]`;

    switch (shown) {
        case 0:
            return { container: "", nodes: [], shown, hidden: 0 };
        case 1:
            return {
                container: "grid grid-cols-1",
                nodes: [{ tile: 0, cls: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[945/585]" }],
                shown,
                hidden,
            };
        case 2:
            return {
                container,
                nodes: [tile(0, shown, "lg:flex-[48]"), tile(1, shown, "lg:flex-[52]")],
                shown,
                hidden,
            };
        case 3:
            return {
                container,
                nodes: [
                    tile(0, shown, "lg:flex-[48]"),
                    { cls: `${COLUMN} lg:flex-[52]`, children: [tile(1, shown, "lg:flex-1"), tile(2, shown, "lg:flex-1")] },
                ],
                shown,
                hidden,
            };
        case 4:
            return {
                container,
                nodes: [
                    tile(0, shown, "lg:flex-[48]"),
                    {
                        cls: `${COLUMN} lg:flex-[52]`,
                        children: [
                            tile(1, shown, "lg:flex-[54]"),
                            { cls: `${ROW} lg:flex-[46]`, children: [tile(2, shown, "lg:flex-1"), tile(3, shown, "lg:flex-1")] },
                        ],
                    },
                ],
                shown,
                hidden,
            };
        default:
            return {
                container,
                nodes: [
                    tile(0, shown, "lg:flex-[48]"),
                    {
                        cls: `${COLUMN} lg:flex-[52]`,
                        children: [
                            tile(1, shown, "lg:flex-[54]"),
                            {
                                cls: `${ROW} lg:flex-[46]`,
                                children: [
                                    tile(2, shown, "lg:flex-[15]"),
                                    tile(3, shown, "lg:flex-[13]"),
                                    tile(4, shown, "lg:flex-[24]"),
                                ],
                            },
                        ],
                    },
                ],
                shown,
                hidden,
            };
    }
}
