export const TONES = ["white", "black", "grey", "beige", "brown", "red", "orange", "gold", "green", "blue", "navy"] as const;
export type Tone = (typeof TONES)[number];

export const KINDS = ["shoe", "gear"] as const;
export type Kind = (typeof KINDS)[number];

// Variants of gear without sizes use this value
export const ONE_SIZE = 0;

export function sizeSuffix(size: number): string {
    return size === ONE_SIZE ? "" : ` / EU ${size}`;
}

const isTone = (v: string): v is Tone => (TONES as readonly string[]).includes(v);

/** Comma separated list of color families. Returns null when anything is unknown or there are too many. */
export function parseTones(input: string): Tone[] | null {
    const parts = input
        .split(",")
        .map((p) => p.trim().toLowerCase())
        .filter(Boolean);
    if (parts.length > 4 || !parts.every(isTone)) return null;
    return [...new Set(parts)] as Tone[];
}
