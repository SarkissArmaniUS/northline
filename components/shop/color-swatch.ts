const SWATCHES: Record<string, string> = {
    white: "#ffffff",
    black: "#111111",
    grey: "#9aa1a9",
    beige: "#d8c3a0",
    brown: "#7a5236",
    red: "#c62828",
    orange: "#e8801c",
    gold: "#c9a24a",
    green: "#5b8a5b",
    blue: "#2f6fb5",
    navy: "#1f2f4d",
};

export function swatchColor(tone: string): string {
    return SWATCHES[tone.trim().toLowerCase()] ?? "#c8ced4";
}
