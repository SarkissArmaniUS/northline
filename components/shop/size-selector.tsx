"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/use-cart";
import { useDict } from "@/i18n/locale-provider";
import { useProductOptions } from "./options-context";
import { ONE_SIZE } from "@/server/modules/products/attributes";

type Variant = { sku: string; size: number; stock: number };
type Props = {
    product: { slug: string; name: string; priceCents: number; currency: string; image?: string };
    variants: Variant[];
};

export function SizeSelector({ product, variants }: Props) {
    const dict = useDict();
    // Gear has a single variant without a size, so there is nothing to pick
    const oneSize = variants.length === 1 && variants[0].size === ONE_SIZE && variants[0].stock > 0;
    const [picked, setSelected] = useState<string | null>(null);
    const selected = oneSize ? variants[0].sku : picked;
    const [added, setAdded] = useState(false);
    const { addItem } = useCart();
    const extras = useProductOptions();

    const variant = variants.find((v) => v.sku === selected);

    function handleAdd() {
        if (!variant) return;
        addItem({
            sku: variant.sku,
            slug: product.slug,
            name: product.name,
            size: variant.size,
            priceCents: extras?.unitCents ?? product.priceCents,
            options: extras?.selected ?? [],
            currency: product.currency,
            image: product.image,
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    }

    return (
        <div>
            {!oneSize && (
                <>
                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">{dict.product.selectSize}</p>
                    <div className="grid grid-cols-5 gap-2">
                        {variants.map((v) => (
                            <button
                                key={v.sku}
                                type="button"
                                disabled={v.stock === 0}
                                onClick={() => setSelected(v.sku)}
                                aria-pressed={selected === v.sku}
                                className={`border py-3 text-sm transition-colors disabled:cursor-not-allowed disabled:text-line disabled:line-through ${
                                    selected === v.sku ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
                                }`}
                            >
                                {v.size}
                            </button>
                        ))}
                    </div>
                </>
            )}

            <button
                type="button"
                disabled={!variant}
                onClick={handleAdd}
                className={`${oneSize ? "" : "mt-8 "}w-full bg-ink py-4 text-sm text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:bg-line disabled:text-muted`}
            >
                {added ? dict.product.added : variant ? dict.product.add : dict.product.pickSize}
            </button>
        </div>
    );
}
