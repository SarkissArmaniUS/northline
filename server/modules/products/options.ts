// Paid extras a customer can add to a shoe. Prices live on the server only.
export const OPTION_KEYS = ["waterproof", "reflective", "insoles", "grip"] as const;
export type OptionKey = (typeof OPTION_KEYS)[number];

export const OPTION_PRICES: Record<OptionKey, number> = {
    waterproof: 300,
    reflective: 200,
    insoles: 400,
    grip: 500,
};

// English labels for Stripe and admin screens
export const OPTION_LABELS: Record<OptionKey, string> = {
    waterproof: "Waterproof membrane",
    reflective: "Reflective trim",
    insoles: "Comfort insoles",
    grip: "Ice grip outsole",
};

const isOption = (v: string): v is OptionKey => (OPTION_KEYS as readonly string[]).includes(v);

/** Valid keys only, without duplicates, in a stable order */
export function normalizeOptions(keys: readonly string[] | undefined): OptionKey[] {
    return OPTION_KEYS.filter((k) => keys?.includes(k) && isOption(k));
}

export function optionsTotal(keys: readonly string[] | undefined): number {
    return normalizeOptions(keys).reduce((sum, k) => sum + OPTION_PRICES[k], 0);
}

/** " (Waterproof membrane, Reflective trim)" or an empty string */
export function optionsSuffix(keys: readonly string[] | undefined): string {
    const list = normalizeOptions(keys);
    return list.length ? ` (${list.map((k) => OPTION_LABELS[k]).join(", ")})` : "";
}
