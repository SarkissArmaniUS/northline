import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Category } from "../products/product.model";

const EXTS = ["webp", "avif", "jpg", "jpeg", "png"];

// Returns /collections/<category>.<ext> if the file exists in public, otherwise undefined
export function collectionBackground(category: Category): string | undefined {
    const ext = EXTS.find((e) => existsSync(join(process.cwd(), "public", "collections", `${category}.${e}`)));
    return ext ? `/collections/${category}.${ext}` : undefined;
}
