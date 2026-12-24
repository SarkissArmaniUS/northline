"use client";

import { useState, type ReactNode } from "react";
import { fmt } from "@/i18n/format";
import { useDict } from "@/i18n/locale-provider";
import { FilterPanel } from "./shop-filters";
import { EMPTY_STATE, matchesShopState, type FilterableProduct, type ShopFacets, type ShopState } from "./shop-query";

export type BrowserItem = FilterableProduct & { id: string; node: ReactNode };

type Props = {
    items: BrowserItem[];
    facets: ShopFacets;
    title: string;
    guide: ReactNode;
    footer: ReactNode;
};

// Filters and the route guide share the left column; cards are rendered on the server and only toggled here
export function CollectionBrowser({ items, facets, title, guide, footer }: Props) {
    const dict = useDict();
    const [state, setState] = useState<ShopState>(EMPTY_STATE);
    const visible = items.filter((item) => matchesShopState(item, state));
    const count = visible.length === 1 ? dict.filters.resultsOne : fmt(dict.filters.results, { n: visible.length });

    return (
        <div
            id="essentials"
            className="mx-auto grid max-w-[1600px] scroll-mt-20 gap-8 px-6 py-12 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-12 lg:px-20 lg:py-16"
        >
            <div className="flex flex-col gap-6">
                <FilterPanel
                    state={state}
                    facets={facets}
                    onChange={setState}
                    className="rounded-xl border border-line px-6 py-5"
                />
                {guide}
            </div>

            <section aria-labelledby="essentials-title">
                <h2 id="essentials-title" className="text-center font-display text-3xl uppercase md:text-4xl">
                    {title}
                </h2>
                <p className="mt-2 text-center text-sm text-muted" aria-live="polite">
                    {count}
                </p>

                {items.length === 0 ? (
                    <p className="mt-10 text-center text-muted">{dict.collection.empty}</p>
                ) : visible.length === 0 ? (
                    <p className="mt-10 text-center text-muted">{dict.filters.empty}</p>
                ) : (
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {visible.map((item) => (
                            <div key={item.id} className="contents">
                                {item.node}
                            </div>
                        ))}
                    </div>
                )}

                {footer}
            </section>
        </div>
    );
}
