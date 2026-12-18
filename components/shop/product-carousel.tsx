"use client";

import Link from "@/i18n/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProductDTO } from "@/server/modules/products/product.service";
import { formatPrice } from "./format-price";
import { ProductImage } from "./product-image";
import { useDict, useLocale } from "@/i18n/locale-provider";

export function ProductCarousel({ products }: { products: ProductDTO[] }) {
    const dict = useDict();
    const locale = useLocale();
    const scroller = useRef<HTMLUListElement>(null);
    const [active, setActive] = useState(0);

    const updateActive = useCallback(() => {
        const el = scroller.current;
        if (!el) return;
        const center = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let bestDistance = Infinity;
        Array.from(el.children).forEach((child, i) => {
            const c = child as HTMLElement;
            const distance = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
            if (distance < bestDistance) {
                best = i;
                bestDistance = distance;
            }
        });
        setActive(best);
    }, []);

    useEffect(() => {
        const el = scroller.current;
        if (!el) return;
        const mid = el.children[Math.floor(el.children.length / 2)] as HTMLElement | undefined;
        if (mid) el.scrollLeft = mid.offsetLeft + mid.offsetWidth / 2 - el.clientWidth / 2;
        updateActive();
    }, [updateActive]);

    function scrollByCard(direction: 1 | -1) {
        const el = scroller.current;
        if (!el) return;
        const card = el.children[0] as HTMLElement | undefined;
        const step = (card?.offsetWidth ?? 260) + 16;
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollBy({ left: direction * step, behavior: smooth ? "smooth" : "auto" });
    }

    return (
        <div>
            <ul
                ref={scroller}
                onScroll={updateActive}
                className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50%-110px)] py-6 md:px-[calc(50%-130px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {products.map((p, i) => (
                    <li key={p.id} className="w-[220px] shrink-0 snap-center md:w-[260px]">
                        <Link
                            href={`/products/${p.slug}`}
                            className={`group block rounded-xl bg-glacier p-3 ring-1 ring-ink/5 transition-transform duration-300 ${
                                i === active ? "md:scale-[1.06]" : ""
                            }`}
                        >
                            <div className="flex items-start justify-between gap-2 px-1 pb-2 text-sm font-semibold uppercase">
                                <span>{p.name}</span>
                                <span aria-hidden>→</span>
                            </div>
                            <ProductImage
                                src={p.images[0]}
                                alt={p.name}
                                slug={p.slug}
                                sizes="260px"
                                hoverSrc={p.hoverImage ? p.images[1] : undefined}
                            />
                            <div className="flex items-baseline justify-between px-1 pt-3 text-sm">
                                <span className="text-muted">{dict.categories[p.category]}</span>
                                <span>{formatPrice(p.priceCents, p.currency, locale)}</span>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6">
                <p className="text-sm text-muted">{dict.popular.mostPopular}</p>
                <div className="flex gap-3">
                    <button
                        type="button"
                        aria-label={dict.popular.previous}
                        onClick={() => scrollByCard(-1)}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper shadow-md transition-colors hover:bg-accent focus-visible:bg-accent"
                    >
                        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                    </button>
                    <button
                        type="button"
                        aria-label={dict.popular.next}
                        onClick={() => scrollByCard(1)}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper shadow-md transition-colors hover:bg-accent focus-visible:bg-accent"
                    >
                        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
}