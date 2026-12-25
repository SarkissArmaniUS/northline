import { describe, expect, it } from "vitest";
import { normalizeOptions, optionsSuffix, optionsTotal } from "@/server/modules/products/options";

describe("options", () => {
    it("keeps only known options once, in a stable order", () => {
        expect(normalizeOptions(["grip", "waterproof", "waterproof", "nope"])).toEqual(["waterproof", "grip"]);
    });

    it("sums prices in cents", () => {
        expect(optionsTotal(["waterproof", "reflective"])).toBe(500);
        expect(optionsTotal([])).toBe(0);
    });

    it("builds a readable suffix", () => {
        expect(optionsSuffix(["waterproof"])).toBe(" (Waterproof membrane)");
        expect(optionsSuffix([])).toBe("");
    });
});
