import mongoose from "mongoose";
import { connectDB } from "../server/lib/db";
import { Product } from "../server/modules/products/product.model";
import { findProductImages } from "./product-images";

const sizes = [40, 41, 42, 43, 44];
const mk = (sku: string, color: string) =>
    sizes.map((size) => ({ sku: `${sku}-${size}`, color, size, stock: 10 }));

const products = [
    { slug: "ridge-runner", name: "Ridge Runner", category: "running", priceCents: 14000, description: "Lightweight trail runner with a responsive foam midsole.", variants: mk("RR-SND", "Sand") },
    { slug: "tempo-01", name: "Tempo 01", category: "running", priceCents: 16500, description: "Daily road trainer built for steady miles.", variants: mk("T01-INK", "Ink") },
    { slug: "harbor-low", name: "Harbor Low", category: "lifestyle", priceCents: 12000, description: "Clean leather low-top for everyday wear.", variants: mk("HL-BON", "Bone") },
    { slug: "meridian", name: "Meridian", category: "lifestyle", priceCents: 13500, description: "Suede sneaker with a stitched gum sole.", variants: mk("MR-CLY", "Clay") },
    { slug: "polar-mid", name: "Polar Mid", category: "lifestyle", priceCents: 15500, description: "Water-resistant mid-top for cold, wet days.", variants: mk("PM-SLT", "Slate") },
    { slug: "summit-race", name: "Summit Race", category: "running", priceCents: 19000, description: "Carbon-plated racer for personal bests.", variants: mk("SR-EMB", "Ember") },
    { slug: "aurum", name: "Aurum", category: "running", priceCents: 17500, description: "Cushioned daily runner with a visible heel unit and gold accents.", variants: mk("AU-GLD", "Gold") },
    { slug: "fjord", name: "Fjord", category: "running", priceCents: 14500, description: "Bold road trainer with a visible heel unit, built for long city miles.", variants: mk("FJ-CBL", "Cobalt") },
    { slug: "pine-court", name: "Pine Court", category: "lifestyle", priceCents: 13000, description: "Classic leather court sneaker in deep forest green.", variants: mk("PC-FOR", "Forest") },
    { slug: "powder", name: "Powder", category: "lifestyle", priceCents: 12500, description: "Soft powder-blue court sneaker with a chunky white midsole.", variants: mk("PW-PWD", "Powder") },
    { slug: "moss-low", name: "Moss Low", category: "lifestyle", priceCents: 12500, description: "Two-tone leather low-top in fresh moss green.", variants: mk("MS-MOS", "Moss") },
    { slug: "cinder", name: "Cinder", category: "lifestyle", priceCents: 14000, description: "Black leather court sneaker with crimson overlays.", variants: mk("CN-CRM", "Crimson") },
];

async function main() {
    await connectDB();
    await Product.deleteMany({});
    // Attach photos from public/products when they exist
    const withImages = products.map((p) => {
        const images = findProductImages(p.slug);
        return { ...p, images, hoverImage: images.length >= 2 };
    });
    await Product.insertMany(withImages);
    console.log(`Seeded ${products.length} products`);
    await mongoose.disconnect();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});