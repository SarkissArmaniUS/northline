import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import mongoose from "mongoose";
import { connectDB } from "../server/lib/db";
import { Product } from "../server/modules/products/product.model";
import { findProductImages } from "./product-images";

// Attaches photos from public/products to existing products (slug.jpg, slug-2.jpg ... slug-8.jpg).
// Add --hover to show the second photo on card hover (only for products with 2+ photos).
const slugs = [
    "ridge-runner",
    "tempo-01",
    "harbor-low",
    "meridian",
    "polar-mid",
    "summit-race",
    "aurum",
    "fjord",
    "pine-court",
    "powder",
    "moss-low",
    "cinder",
    "waterproof-spray",
    "merino-socks",
    "spare-laces",
    "snow-gaiters",
];
const wantHover = process.argv.includes("--hover");

async function main() {
    const dir = join(process.cwd(), "public", "products");
    console.log(existsSync(dir) ? `Files: ${readdirSync(dir).join(", ") || "(empty)"}` : "Folder does not exist");

    await connectDB();
    for (const slug of slugs) {
        const images = findProductImages(slug);
        if (images.length === 0) {
            console.log(`${slug}: no file found`);
            continue;
        }
        const update: Record<string, unknown> = { images };
        if (wantHover) update.hoverImage = images.length >= 2;

        const res = await Product.updateOne({ slug }, update);
        console.log(`${slug}: ${images.length} photo(s) ${res.matchedCount ? "updated" : "product not found"}`);
    }
    await mongoose.disconnect();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
