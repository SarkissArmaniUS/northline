import mongoose from "mongoose";
import { connectDB } from "../server/lib/db";
import { Order } from "../server/modules/orders/order.model";
import type { OrderStatus } from "../server/modules/orders/status";
import { OPTION_PRICES, normalizeOptions } from "../server/modules/products/options";
import { Product } from "../server/modules/products/product.model";

// Sample orders for the admin panel. Run with --clear to remove them again.
const PREFIX = "demo_";
const DAY = 24 * 60 * 60 * 1000;

const CUSTOMERS = [
    "anna.keller@example.com",
    "luca.rossi@example.com",
    "marie.dubois@example.com",
    "jonas.weber@example.com",
    "sofia.martin@example.com",
    "tomas.novak@example.com",
    "elena.petrova@example.com",
];

// Mostly paid and shipped orders, a few of the other states
const STATUSES: OrderStatus[] = [
    "shipped", "shipped", "shipped", "shipped", "shipped", "shipped",
    "paid", "paid", "paid", "paid",
    "pending", "pending",
    "cancelled", "cancelled", "cancelled",
    "refunded", "refunded",
    "paid", "shipped",
];

// Fixed seed, so every run produces the same data
function rng(seed: number) {
    return () => {
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function guard() {
    const dbName = mongoose.connection.name;
    if (process.env.FORCE === "1") return;
    if (process.env.NODE_ENV === "production") throw new Error("Refusing to run in production (FORCE=1 overrides)");
    if (!/dev|test/i.test(dbName)) {
        throw new Error(`Database "${dbName}" does not contain "dev" or "test" (FORCE=1 overrides)`);
    }
}

async function clear() {
    const res = await Order.deleteMany({ stripeSessionId: { $regex: `^${PREFIX}` } });
    console.log(`Removed ${res.deletedCount} sample orders`);
}

async function create() {
    const products = await Product.find({ isActive: true }).lean();
    if (products.length === 0) throw new Error("No products found. Run `npm run seed` first.");

    await clear();
    const rand = rng(42);
    const pick = <T>(list: T[]): T => list[Math.floor(rand() * list.length)];
    const shoes = products.filter((p) => p.kind !== "gear");
    const gear = products.filter((p) => p.kind === "gear");

    const docs = STATUSES.map((status, n) => {
        const lineCount = 1 + Math.floor(rand() * 2);
        const items = Array.from({ length: lineCount }, () => {
            const useGear = gear.length > 0 && rand() < 0.2;
            const product = pick(useGear ? gear : shoes);
            const variant = pick(product.variants);
            const options = useGear ? [] : normalizeOptions((product.options ?? []).filter(() => rand() < 0.3));
            return {
                sku: variant.sku,
                slug: product.slug,
                name: product.name,
                size: variant.size,
                unitPriceCents: product.priceCents + options.reduce((s, o) => s + OPTION_PRICES[o], 0),
                qty: 1 + Math.floor(rand() * 2),
                options,
            };
        });
        const createdAt = new Date(Date.now() - Math.floor(rand() * 28 * DAY) - 60 * 60 * 1000);
        const paidLike = status !== "pending" && status !== "cancelled";
        // The admin list shows the date of the ObjectId, so the id carries the past date
        const _id = mongoose.Types.ObjectId.createFromTime(Math.floor(createdAt.getTime() / 1000) + n);
        return {
            _id,
            items,
            totalCents: items.reduce((s, i) => s + i.unitPriceCents * i.qty, 0),
            currency: "usd",
            status,
            stripeSessionId: `${PREFIX}${String(n + 1).padStart(3, "0")}`,
            ...(paidLike ? { stripePaymentIntentId: `${PREFIX}pi_${String(n + 1).padStart(3, "0")}` } : {}),
            email: pick(CUSTOMERS),
            createdAt,
            updatedAt: createdAt,
        };
    });

    // Inserted without the model so the past dates are kept. Stock is not changed.
    await Order.collection.insertMany(docs);
    console.log(`Added ${docs.length} sample orders`);
}

async function main() {
    await connectDB();
    guard();
    if (process.argv.includes("--clear")) await clear();
    else await create();
    await mongoose.disconnect();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
