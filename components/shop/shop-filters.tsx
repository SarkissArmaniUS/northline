"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { localizePath } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { useDict, useLocale } from "@/i18n/locale-provider";
import { swatchColor } from "./color-swatch";
import { formatPrice } from "./format-price";
import {
    activeFilterCount,
    buildShopQuery,
    SORTS,
    toggle,
    type ShopFacets,
    type ShopState,
    type Sort,
} from "./shop-query";

function useShopNavigation() {
    const router = useRouter();
    const locale = useLocale();
    const [pending, start] = useTransition();
    const go = (next: ShopState) =>
        start(() => router.push(localizePath(locale, `/products${buildShopQuery(next)}`), { scroll: false }));
    return { go, pending };
}

type Props = { state: ShopState; facets: ShopFacets };

// Shop page: the filter state lives in the URL
export function ShopFilters({ state, facets }: Props) {
    const { go, pending } = useShopNavigation();
    return <FilterPanel state={state} facets={facets} onChange={go} pending={pending} />;
}

type PanelProps = Props & { onChange: (next: ShopState) => void; pending?: boolean; className?: string };

export function FilterPanel({ state, facets, onChange: go, pending = false, className = "" }: PanelProps) {
    const dict = useDict();
    const locale = useLocale();
    const [open, setOpen] = useState(false);
    const count = activeFilterCount(state);
    const colorName = (c: string) => dict.filters.colors[c.toLowerCase()] ?? c;

    return (
        <aside
            aria-label={dict.filters.title}
            className={`${pending ? "opacity-60" : ""} transition-opacity ${className}`}
        >
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="shop-filter-panel"
                className="flex w-full items-center justify-between rounded-full border border-line px-5 py-3 text-sm uppercase tracking-wide lg:hidden"
            >
                <span>
                    {dict.filters.title}
                    {count > 0 && ` (${count})`}
                </span>
                <span aria-hidden>{open ? "−" : "+"}</span>
            </button>

            <div id="shop-filter-panel" className={`${open ? "mt-6 block" : "hidden"} space-y-8 lg:mt-0 lg:block`}>
                <div className="hidden items-center justify-between lg:flex">
                    <h2 className="text-sm uppercase tracking-wide">{dict.filters.title}</h2>
                    {count > 0 && (
                        <button
                            type="button"
                            onClick={() => go({ ...state, colors: [], sizes: [], maxPrice: undefined, inStock: false })}
                            className="text-xs text-muted underline underline-offset-4 hover:text-ink"
                        >
                            {dict.filters.clear}
                        </button>
                    )}
                </div>

                {facets.colors.length > 0 && (
                    <fieldset>
                        <legend className="mb-3 text-xs uppercase tracking-wide text-muted">{dict.filters.color}</legend>
                        <ul className="space-y-2">
                            {facets.colors.map((c) => (
                                <li key={c}>
                                    <label className="flex cursor-pointer items-center gap-3 text-sm">
                                        <input
                                            type="checkbox"
                                            checked={state.colors.includes(c)}
                                            onChange={() => go({ ...state, colors: toggle(state.colors, c) })}
                                            className="peer sr-only"
                                        />
                                        <span
                                            aria-hidden
                                            className="h-5 w-5 rounded-full border border-line ring-offset-2 peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:ring-2 peer-focus-visible:ring-accent"
                                            style={{ backgroundColor: swatchColor(c) }}
                                        />
                                        <span className="peer-checked:font-medium">{colorName(c)}</span>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </fieldset>
                )}

                {facets.sizes.length > 0 && (
                    <fieldset>
                        <legend className="mb-3 text-xs uppercase tracking-wide text-muted">{dict.filters.size}</legend>
                        <ul className="grid grid-cols-4 gap-2">
                            {facets.sizes.map((s) => (
                                <li key={s}>
                                    <label className="block cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={state.sizes.includes(s)}
                                            onChange={() => go({ ...state, sizes: toggle(state.sizes, s) })}
                                            className="peer sr-only"
                                        />
                                        <span className="block rounded border border-line py-2 text-center text-sm transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                                            {s}
                                        </span>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </fieldset>
                )}

                {facets.maxPrice > facets.minPrice && (
                    <fieldset>
                        <legend className="mb-3 text-xs uppercase tracking-wide text-muted">{dict.filters.price}</legend>
                        <PriceSlider key={state.maxPrice ?? "all"} state={state} facets={facets} go={go} locale={locale} />
                    </fieldset>
                )}

                <label className="flex cursor-pointer items-center gap-3 text-sm">
                    <input
                        type="checkbox"
                        checked={state.inStock}
                        onChange={() => go({ ...state, inStock: !state.inStock })}
                        className="h-4 w-4 accent-ink"
                    />
                    {dict.filters.inStock}
                </label>

                {count > 0 && (
                    <button
                        type="button"
                        onClick={() => go({ ...state, colors: [], sizes: [], maxPrice: undefined, inStock: false })}
                        className="text-xs text-muted underline underline-offset-4 hover:text-ink lg:hidden"
                    >
                        {dict.filters.clear}
                    </button>
                )}
            </div>
        </aside>
    );
}

type SliderProps = Props & { go: (s: ShopState) => void; locale: ReturnType<typeof useLocale> };

function PriceSlider({ state, facets, go, locale }: SliderProps) {
    const dict = useDict();
    const [value, setValue] = useState(state.maxPrice ?? facets.maxPrice);

    // Applies the value once the user lets go of the slider
    const commit = () => go({ ...state, maxPrice: value >= facets.maxPrice ? undefined : value });

    return (
        <div>
            <input
                type="range"
                min={facets.minPrice}
                max={facets.maxPrice}
                step={1}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                onPointerUp={commit}
                onKeyUp={commit}
                aria-label={dict.filters.price}
                className="w-full accent-ink"
            />
            <p className="mt-1 text-sm text-muted">
                {fmt(dict.filters.upTo, { price: formatPrice(value * 100, "usd", locale) })}
            </p>
        </div>
    );
}

export function SortSelect({ state }: { state: ShopState }) {
    const dict = useDict();
    const { go, pending } = useShopNavigation();
    const labels: Record<Sort, string> = {
        new: dict.filters.sortNew,
        "price-asc": dict.filters.sortAsc,
        "price-desc": dict.filters.sortDesc,
    };

    return (
        <label className="flex items-center gap-2 text-sm text-muted">
            {dict.filters.sort}
            <select
                value={state.sort}
                disabled={pending}
                onChange={(e) => go({ ...state, sort: e.target.value as Sort })}
                className="rounded border border-line bg-paper px-3 py-2 text-ink"
            >
                {SORTS.map((s) => (
                    <option key={s} value={s}>
                        {labels[s]}
                    </option>
                ))}
            </select>
        </label>
    );
}
