"use client";

import { useState } from "react";
import { useDict } from "@/i18n/locale-provider";

export function CopyCardButton() {
    const dict = useDict();
    const [copied, setCopied] = useState(false);

    async function copy() {
        try {
            await navigator.clipboard.writeText("4242424242424242");
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {

        }
    }

    return (
        <button type="button" onClick={copy} aria-live="polite" className="underline underline-offset-4 hover:text-accent">
            {copied ? dict.banner.copied : dict.banner.copyCard}
        </button>
    );
}