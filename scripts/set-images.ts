import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import mongoose from "mongoose";
import { connectDB } from "../server/lib/db";
import { MAX_IMAGES } from "../server/modules/products/product.schema";
import { Product } from "../server/modules/products/product.model";

/**
 * Attaches photos from public/products to the seeded products.
 *
 *   ridge-runner.jpg      main photo
 *   ridge-runner-2.jpg    second photo (and -3, -4 ... up to 8)
 *
 * Add --hover to show the second photo when a product card is hovered (only applied to products with 2+ photos).
 * Without the flag the existing hover setting is left untouched.
 */
const EXTS = ["webp", "avif", "jpg", "jpeg", "png"];
const slugs = ["ridge-runner", "tempo-01", "harbor-low", "meridian", "polar-mid", "summit-race"];
const dir = join(process.cwd(), "public", "products");
const wantHover = process.argv.includes("--hover");

function find(name: string): string | undefined {
    const ext = EXTS.find((e) => existsSync(join(dir, `${name}.${e}`)));
    return ext ? `/products/${name}.${ext}` : undefined;
}

async function main() {
    console.log(`Looking in ${dir}`);
    console.log(existsSync(dir) ? `Files: ${readdirSync(dir).join(", ") || "(empty)"}` : "Folder does not exist");

    await connectDB();
    for (const slug of slugs) {
        const main = find(slug);
        if (!main) {
            console.log(`${slug}: no file found (tried ${EXTS.join(", ")})`);
            continue;
        }
        const extra = Array.from({ length: MAX_IMAGES - 1 }, (_, i) => find(`${slug}-${i + 2}`)).filter(
            (p): p is string => Boolean(p),
        );
        const images = [main, ...extra];

        const update: Record<string, unknown> = { images };
        if (wantHover) update.hoverImage = images.length >= 2;

        const res = await Product.updateOne({ slug }, update);
        const hover = wantHover ? `, hover ${images.length >= 2 ? "on" : "off"}` : "";
        console.log(`${slug}: ${images.length} photo(s)${hover} ${res.matchedCount ? "updated" : "product not found"}`);
    }
    await mongoose.disconnect();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
