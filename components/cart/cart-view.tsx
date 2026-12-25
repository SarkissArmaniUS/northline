"use client";

import { useState } from "react";
import Link from "@/i18n/link";
import { useCart } from "./use-cart";
import { MAX_QTY, lineKey } from "./cart-store";
import { formatPrice } from "@/components/shop/format-price";
import { ProductImage } from "@/components/shop/product-image";
import { useDict, useLocale } from "@/i18n/locale-provider";
import { fmt } from "@/i18n/format";
import { ONE_SIZE } from "@/server/modules/products/attributes";

export function CartView() {
    const dict = useDict();
    const locale = useLocale();
    const { items, subtotalCents, setQty, removeItem } = useCart();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleCheckout() {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ items: items.map((i) => ({ sku: i.sku, qty: i.qty, options: i.options })), locale }),
            });
            const data = await res.json();
            if (!res.ok || !data.url) throw new Error(data.error ?? dict.cart.failed);
            window.location.href = data.url;
        } catch (e) {
            setError(e instanceof Error ? e.message : dict.cart.failed);
            setLoading(false);
        }
    }

    if (items.length === 0) {
        return (
            <div className="mt-12">
                <p className="text-muted">{dict.cart.empty}</p>
                <Link href="/products" className="mt-6 inline-block underline underline-offset-4">
                    {dict.cart.continue}
                </Link>
            </div>
        );
    }

    return (
        <div className="mt-12 grid gap-16 md:grid-cols-[1fr_320px]">
            <ul className="divide-y divide-line border-y border-line">
                {items.map((item) => (
                    <li key={lineKey(item)} className="flex gap-6 py-6">
                        <div className="w-24 shrink-0">
                            <ProductImage src={item.image} alt={item.name} slug={item.slug} sizes="96px" />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <Link href={`/products/${item.slug}`} className="font-display text-3xl leading-none hover:text-accent">
                                        {item.name}
                                    </Link>
                                    {item.size !== ONE_SIZE && (
                                        <p className="mt-1 text-sm text-muted">{fmt(dict.cart.size, { size: item.size })}</p>
                                    )}
                                    {item.options.length > 0 && (
                                        <p className="mt-1 text-sm text-muted">
                                            {item.options.map((o) => dict.options[o] ?? o).join(", ")}
                                        </p>
                                    )}
                                </div>
                                <p className="text-sm">{formatPrice(item.priceCents * item.qty, item.currency, locale)}</p>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center border border-line text-sm">
                                    <button
                                        type="button"
                                        aria-label={fmt(dict.cart.decrease, { name: item.name })}
                                        onClick={() => setQty(lineKey(item), item.qty - 1)}
                                        className="px-3 py-2 hover:bg-paper-2"
                                    >
                                        −
                                    </button>
                                    <span className="min-w-8 text-center" aria-live="polite">{item.qty}</span>
                                    <button
                                        type="button"
                                        aria-label={fmt(dict.cart.increase, { name: item.name })}
                                        disabled={item.qty >= MAX_QTY}
                                        onClick={() => setQty(lineKey(item), item.qty + 1)}
                                        className="px-3 py-2 hover:bg-paper-2 disabled:text-line"
                                    >
                                        +
                                    </button>
                                </div>
                                <button type="button" onClick={() => removeItem(lineKey(item))} className="text-sm text-muted underline underline-offset-4 hover:text-accent">
                                    {dict.cart.remove}
                                </button>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>

            <aside className="h-fit border border-line p-6">
                <p className="text-sm text-muted">{dict.cart.summary}</p>
                <div className="mt-6 flex justify-between text-sm">
                    <span>{dict.cart.subtotal}</span>
                    <span>{formatPrice(subtotalCents, items[0].currency, locale)}</span>
                </div>
                <p className="mt-2 text-xs text-muted">{dict.cart.shippingNote}</p>
                <button
                    type="button"
                    onClick={handleCheckout}
                    disabled={loading}
                    className="mt-6 w-full bg-ink py-4 text-sm text-paper transition-colors hover:bg-accent hover:text-ink disabled:cursor-wait disabled:bg-line disabled:text-muted"
                >
                    {loading ? dict.cart.redirecting : dict.cart.checkout}
                </button>
                <p className="mt-3 text-xs text-muted">
                    {dict.cart.testNote}
                </p>
                {error && <p role="alert" className="mt-3 text-sm text-accent">{error}</p>}
            </aside>
        </div>
    );
}