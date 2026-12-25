import mongoose from "mongoose";
import { connectDB } from "../server/lib/db";
import { ONE_SIZE } from "../server/modules/products/attributes";
import { Product } from "../server/modules/products/product.model";
import { findProductImages } from "./product-images";

const sizes = [40, 41, 42, 43, 44];
const mk = (sku: string, color: string) =>
    sizes.map((size) => ({ sku: `${sku}-${size}`, color, size, stock: 10 }));

// Gear is sold without sizes (one variant, size 0)
const one = (sku: string, color: string) => [{ sku, color, size: ONE_SIZE, stock: 50 }];

const RUNNING = ["waterproof", "reflective", "insoles", "grip"];
const LIFESTYLE = ["waterproof", "insoles", "grip"];

const products = [
    { slug: "ridge-runner", name: "Ridge Runner", category: "running", priceCents: 14000, description: "Lightweight trail runner with a responsive foam midsole.", tones: ["white", "beige"], variants: mk("RR-SND", "Sand") },
    { slug: "tempo-01", name: "Tempo 01", category: "running", priceCents: 16500, description: "Daily road trainer built for steady miles.", tones: ["grey", "white"], variants: mk("T01-INK", "Ink") },
    { slug: "harbor-low", name: "Harbor Low", category: "lifestyle", priceCents: 12000, description: "Clean leather low-top for everyday wear.", tones: ["green", "white"], variants: mk("HL-BON", "Bone") },
    { slug: "meridian", name: "Meridian", category: "lifestyle", priceCents: 13500, description: "Suede sneaker with a stitched gum sole.", tones: ["red"], variants: mk("MR-CLY", "Clay") },
    { slug: "polar-mid", name: "Polar Mid", category: "lifestyle", priceCents: 15500, description: "Water-resistant mid-top for cold, wet days.", tones: ["brown", "orange"], variants: mk("PM-SLT", "Slate") },
    { slug: "summit-race", name: "Summit Race", category: "running", priceCents: 19000, description: "Carbon-plated racer for personal bests.", tones: ["black", "green", "white"], variants: mk("SR-EMB", "Ember") },
    { slug: "aurum", name: "Aurum", category: "running", priceCents: 17500, description: "Cushioned daily runner with a visible heel unit and gold accents.", tones: ["white", "gold"], variants: mk("AU-GLD", "Gold") },
    { slug: "fjord", name: "Fjord", category: "running", priceCents: 14500, description: "Bold road trainer with a visible heel unit, built for long city miles.", tones: ["blue", "white"], variants: mk("FJ-CBL", "Cobalt") },
    { slug: "pine-court", name: "Pine Court", category: "lifestyle", priceCents: 13000, description: "Classic leather court sneaker in deep forest green.", tones: ["green", "white"], variants: mk("PC-FOR", "Forest") },
    { slug: "powder", name: "Powder", category: "lifestyle", priceCents: 12500, description: "Soft powder-blue court sneaker with a chunky white midsole.", tones: ["blue", "white"], variants: mk("PW-PWD", "Powder") },
    { slug: "moss-low", name: "Moss Low", category: "lifestyle", priceCents: 12500, description: "Two-tone leather low-top in fresh moss green.", tones: ["green", "white"], variants: mk("MS-MOS", "Moss") },
    { slug: "cinder", name: "Cinder", category: "lifestyle", priceCents: 14000, description: "Black leather court sneaker with crimson overlays.", tones: ["black", "red", "white"], variants: mk("CN-CRM", "Crimson") },
    { slug: "waterproof-spray", name: "Waterproof Spray", kind: "gear", category: "running", priceCents: 1400, description: "Water-repellent treatment that keeps leather, suede and mesh dry in wet weather.", variants: one("WP-SPR", "Clear") },
    { slug: "merino-socks", name: "Merino Trail Socks", kind: "gear", category: "running", priceCents: 1800, description: "Cushioned merino blend socks that stay warm and dry on long days out.", variants: one("MS-SOX", "Grey") },
    { slug: "spare-laces", name: "Spare Laces", kind: "gear", category: "lifestyle", priceCents: 600, description: "Durable round laces in a matching pair, ready to swap in.", variants: one("SL-LCE", "White") },
    { slug: "snow-gaiters", name: "Snow Gaiters", kind: "gear", category: "running", priceCents: 3200, description: "Light gaiters that keep snow and debris out of your shoes on winter routes.", variants: one("SG-GTR", "Slate") },
];

async function main() {
    await connectDB();
    await Product.deleteMany({});
    // Attach photos from public/products when they exist
    const withImages = products.map((p) => {
        const images = findProductImages(p.slug);
        const isGear = "kind" in p && p.kind === "gear";
        const options = isGear ? [] : p.category === "running" ? RUNNING : LIFESTYLE;
        return { ...p, images, hoverImage: images.length >= 2, options };
    });
    await Product.insertMany(withImages);
    console.log(`Seeded ${products.length} products`);
    await mongoose.disconnect();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});