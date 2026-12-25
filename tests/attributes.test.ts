import { describe, expect, it } from "vitest";
import { ONE_SIZE, parseTones, sizeSuffix } from "@/server/modules/products/attributes";

describe("parseTones", () => {
    it("parses a list and removes duplicates", () => {
        expect(parseTones("white, beige,white")).toEqual(["white", "beige"]);
    });

    it("accepts an empty value", () => {
        expect(parseTones("")).toEqual([]);
    });

    it("rejects unknown colors and long lists", () => {
        expect(parseTones("teal")).toBeNull();
        expect(parseTones("white,black,grey,red,blue")).toBeNull();
    });
});

describe("sizeSuffix", () => {
    it("hides the size for one-size items", () => {
        expect(sizeSuffix(ONE_SIZE)).toBe("");
        expect(sizeSuffix(42)).toBe(" / EU 42");
    });
});
