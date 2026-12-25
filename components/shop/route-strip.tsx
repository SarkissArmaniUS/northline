"use client";

import { useRef } from "react";
import Link from "@/i18n/link";
import { useDict, useLocale } from "@/i18n/locale-provider";
import type { RouteItem } from "@/server/modules/products/product.service";
import { formatPrice } from "./format-price";
import { ProductImage } from "./product-image";
import { useProductOptions } from "./options-context";
import { OPTION_PRICES, type OptionKey } from "@/server/modules/products/options";

const arrow =
    "flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-paper";

export function RouteStrip({ items }: { items: RouteItem[] }) {
    const dict = useDict();
    const locale = useLocale();
    const track = useRef<HTMLUListElement>(null);
    const extras = useProductOptions();
    const available = extras?.available ?? [];

    const scroll = (dir: 1 | -1) => {
        const el = track.current;
        if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
    };

    if (items.length === 0 && available.length === 0) return null;

    return (
        <section aria-labelledby="route-strip-title" className="border-t border-line">
            <div className="mx-auto max-w-[1400px] px-6 py-10">
                <div className="flex items-center justify-between">
                    <h2 id="route-strip-title" className="text-sm font-semibold uppercase tracking-wide">
                        {dict.strip.title}
                    </h2>
                    <div className="flex gap-2">
                        <button type="button" onClick={() => scroll(-1)} aria-label={dict.strip.prev} className={arrow}>
                            <span aria-hidden>←</span>
                        </button>
                        <button type="button" onClick={() => scroll(1)} aria-label={dict.strip.next} className={arrow}>
                            <span aria-hidden>→</span>
                        </button>
                    </div>
                </div>

                <ul
                    ref={track}
                    className="mt-6 flex snap-x gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {extras &&
                        available.map((key) => {
                            const on = extras.selected.includes(key);
                            return (
                                <li key={key} className="w-64 shrink-0 snap-start">
                                    <button
                                        type="button"
                                        aria-pressed={on}
                                        onClick={() => extras.toggle(key)}
                                        className={`flex w-full items-center gap-4 rounded-xl border p-3 text-left transition-colors ${
                                            on ? "border-ink bg-glacier/60" : "border-line hover:border-ink"
                                        }`}
                                    >
                                        <span
                                            aria-hidden
                                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-lg ${
                                                on ? "border-ink bg-ink text-paper" : "border-line"
                                            }`}
                                        >
                                            {on ? "✓" : "+"}
                                        </span>
                                        <span>
                                            <span className="block text-sm font-medium">{dict.options[key] ?? key}</span>
                                            <span className="mt-1 block text-sm text-muted">
                                                +{formatPrice(OPTION_PRICES[key as OptionKey] ?? 0, "usd", locale)}
                                            </span>
                                            <span className="mt-1 block text-xs underline underline-offset-4">
                                                {on ? dict.strip.remove : dict.strip.add}
                                            </span>
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    {items.map((item) => (
                        <li key={item.slug} className="w-64 shrink-0 snap-start">
                            <Link
                                href={`/products/${item.slug}`}
                                className="flex items-center gap-4 rounded-xl p-2 transition-colors hover:bg-glacier/60"
                            >
                                <div className="w-16 shrink-0">
                                    <ProductImage
                                        src={item.image}
                                        alt={item.name}
                                        slug={item.slug}
                                        sizes="64px"
                                        gear={item.kind === "gear"}
                                    />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">{item.name}</p>
                                    <p className="mt-1 text-sm text-muted">
                                        {formatPrice(item.priceCents, item.currency, locale)}
                                    </p>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
