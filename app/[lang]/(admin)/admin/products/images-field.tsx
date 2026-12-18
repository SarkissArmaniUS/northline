"use client";

import { useState } from "react";

const inputClass =
    "mt-2 w-full border border-line bg-transparent px-4 py-3 text-sm normal-case tracking-normal text-ink outline-none transition-colors focus:border-ink";
const labelClass = "block text-xs uppercase tracking-[0.2em] text-muted";

function countPaths(text: string) {
    return text.split(/[\r\n,]+/).filter((p) => p.trim() !== "").length;
}

type Props = { defaultImages: string; defaultHover: boolean };

/** Image paths (one per line) and the "show the second photo on hover" switch. */
export function ImagesField({ defaultImages, defaultHover }: Props) {
    const [count, setCount] = useState(() => countPaths(defaultImages));
    const canHover = count >= 2;

    return (
        <div className="md:col-span-2">
            <label className={labelClass}>
                Images (optional)
                <textarea
                    name="images"
                    rows={4}
                    placeholder={"/products/tempo-02.jpg\n/products/tempo-02-2.jpg"}
                    defaultValue={defaultImages}
                    onChange={(e) => setCount(countPaths(e.target.value))}
                    className={`${inputClass} font-mono`}
                />
                <span className="mt-1 block text-xs normal-case tracking-normal">
                    One path per line, up to 8. The first one is the main photo. Files must exist in public/products.
                    Leave empty to use the styled placeholder.
                </span>
            </label>

            <label
                className={`mt-4 flex items-start gap-3 text-sm ${canHover ? "" : "cursor-not-allowed text-muted"}`}
            >
                <input
                    type="checkbox"
                    name="hoverImage"
                    disabled={!canHover}
                    defaultChecked={defaultHover}
                    className="mt-1 h-4 w-4 accent-[var(--accent)]"
                />
                <span>
                    Show the second photo when hovering the product card
                    <span className="block text-xs text-muted">
                        {canHover
                            ? "If unchecked, the card always shows only the main photo."
                            : "Add a second image path to enable this."}
                    </span>
                </span>
            </label>
        </div>
    );
}
