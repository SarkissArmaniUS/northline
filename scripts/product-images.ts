import { existsSync } from "node:fs";
import { join } from "node:path";
import { MAX_IMAGES } from "../server/modules/products/product.schema";

const EXTS = ["webp", "avif", "jpg", "jpeg", "png"];
const dir = join(process.cwd(), "public", "products");

function find(name: string): string | undefined {
    const ext = EXTS.find((e) => existsSync(join(dir, `${name}.${e}`)));
    return ext ? `/products/${name}.${ext}` : undefined;
}

// slug.ext is the main photo, slug-2.ext ... slug-8.ext are the extra ones
export function findProductImages(slug: string): string[] {
    const main = find(slug);
    if (!main) return [];
    const extra = Array.from({ length: MAX_IMAGES - 1 }, (_, i) => find(`${slug}-${i + 2}`)).filter(
        (p): p is string => Boolean(p),
    );
    return [main, ...extra];
}
