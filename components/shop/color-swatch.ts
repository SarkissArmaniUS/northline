const SWATCHES: Record<string, string> = {
    sand: "#d8c3a0",
    ink: "#1a2a3d",
    bone: "#e8e2d4",
    clay: "#b86f4b",
    slate: "#5f6d7a",
    ember: "#d9532b",
    white: "#ffffff",
    black: "#111111",
    grey: "#9aa1a9",
    gray: "#9aa1a9",
    red: "#c62828",
    blue: "#2f6fb5",
    green: "#5b8a5b",
    navy: "#1f2f4d",
    brown: "#7a5236",
    orange: "#e8801c",
    gold: "#c9a24a",
    cobalt: "#1f64c2",
    forest: "#1f6b3a",
    powder: "#9cc3d6",
    moss: "#7aa83e",
    crimson: "#b3182b",
};

export function swatchColor(name: string): string {
    return SWATCHES[name.trim().toLowerCase()] ?? "#c8ced4";
}
