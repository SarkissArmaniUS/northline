import { INTL_LOCALE, type Locale } from "@/i18n/config";

export function formatPrice(cents: number, currency = "usd", locale: Locale = "en") {
    return new Intl.NumberFormat(INTL_LOCALE[locale], { style: "currency", currency }).format(cents / 100);
}
