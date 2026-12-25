"use client";

import { useLocale } from "@/i18n/locale-provider";
import { formatPrice } from "./format-price";
import { useProductOptions } from "./options-context";

export function PriceTag({ cents, currency }: { cents: number; currency: string }) {
    const locale = useLocale();
    const options = useProductOptions();
    return <>{formatPrice(options?.unitCents ?? cents, currency, locale)}</>;
}
