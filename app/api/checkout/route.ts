import { NextResponse } from "next/server";
import { z } from "zod";
import { CheckoutError } from "@/server/modules/orders/order.service";
import { createCheckoutSession } from "@/server/modules/payments/checkout.service";
import { auth } from "@/server/lib/auth";
import { rateLimit } from "@/server/lib/rate-limit";
import { LOCALES } from "@/i18n/config";
import { OPTION_KEYS, normalizeOptions } from "@/server/modules/products/options";

export const runtime = "nodejs";

const bodySchema = z.object({
    items: z
        .array(
            z.object({
                sku: z.string().min(1).max(64),
                qty: z.number().int().min(1).max(10),
                options: z.array(z.enum(OPTION_KEYS)).max(OPTION_KEYS.length).default([]),
            }),
        )
        .min(1)
        .max(20),
    locale: z.enum(LOCALES).default("en"),
});

export async function POST(req: Request) {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const limit = await rateLimit(`checkout:${ip}`, 10, 60_000);
    if (!limit.ok) {
        return NextResponse.json(
            { error: "Too many requests. Please try again shortly." },
            { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } },
        );
    }

    const json = await req.json().catch(() => null);
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
        return NextResponse.json({ error: "Invalid cart" }, { status: 400 });
    }

    // Same shoe with the same extras is one line
    const merged = new Map<string, { sku: string; options: string[]; qty: number }>();
    for (const { sku, qty, options } of parsed.data.items) {
        const normalized = normalizeOptions(options);
        const key = `${sku}|${normalized.join(",")}`;
        const line = merged.get(key) ?? { sku, options: normalized, qty: 0 };
        line.qty += qty;
        merged.set(key, line);
    }
    const lines = [...merged.values()].map((l) => ({ ...l, qty: Math.min(l.qty, 10) }));

    try {
        const session = await auth.api.getSession({ headers: req.headers });
        const url = await createCheckoutSession(lines, session?.user.id, session?.user.email, parsed.data.locale);
        return NextResponse.json({ url });
    } catch (e) {
        if (e instanceof CheckoutError) {
            return NextResponse.json({ error: e.message }, { status: e.status });
        }
        console.error("Checkout failed", e);
        return NextResponse.json({ error: "Could not start checkout" }, { status: 500 });
    }
}