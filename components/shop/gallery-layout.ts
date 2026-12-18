/** How many tiles the product mosaic shows before collapsing the rest into "+N". */
export const MAX_TILES = 5;

export type GalleryLayout = {
    /** Classes for the grid container. */
    container: string;
    /** Classes for each visible tile, in order. */
    tiles: string[];
    /** Number of photos that do not fit into the mosaic (shown as "+N" on the last tile). */
    hidden: number;
};

const MOBILE_FIRST = "col-span-2 aspect-[4/5]";
const MOBILE_REST = "aspect-[4/5]";
const DESKTOP_RESET = "lg:aspect-auto";

// Desktop mosaic: a 12 x 6 grid. The first photo is the big tile on the left (as in the design mock).
const BIG = `${MOBILE_FIRST} ${DESKTOP_RESET} lg:col-[1/7] lg:row-[1/7]`;
const tile = (cols: string, rows: string) => `${MOBILE_REST} ${DESKTOP_RESET} lg:col-[${cols}] lg:row-[${rows}]`;

const GRID = "grid grid-cols-2 gap-2 lg:aspect-[1000/590] lg:grid-cols-12 lg:grid-rows-6";

/**
 * Picks a layout for however many photos a product has, so one, two or eight photos all look intentional.
 *  1: one photo, filling the whole column (same height as the mosaic)
 *  2: two halves
 *  3: big left, two stacked on the right
 *  4: big left, wide top right, two below it
 *  5+: big left, wide top right, three below it
 */
export function galleryLayout(count: number): GalleryLayout {
    const shown = Math.min(count, MAX_TILES);
    const hidden = Math.max(0, count - MAX_TILES);

    switch (shown) {
        case 0:
            return { container: "", tiles: [], hidden: 0 };
        case 1:
            return { container: "grid grid-cols-1", tiles: ["aspect-[4/5] sm:aspect-[4/3] lg:aspect-[1000/590]"], hidden };
        case 2:
            return {
                container: GRID,
                tiles: [`${MOBILE_FIRST} ${DESKTOP_RESET} lg:col-[1/7] lg:row-[1/7]`, tile("7/13", "1/7")],
                hidden,
            };
        case 3:
            return { container: GRID, tiles: [BIG, tile("7/13", "1/4"), tile("7/13", "4/7")], hidden };
        case 4:
            return {
                container: GRID,
                tiles: [BIG, tile("7/13", "1/5"), tile("7/10", "5/7"), tile("10/13", "5/7")],
                hidden,
            };
        default:
            return {
                container: GRID,
                tiles: [BIG, tile("7/13", "1/5"), tile("7/9", "5/7"), tile("9/11", "5/7"), tile("11/13", "5/7")],
                hidden,
            };
    }
}
