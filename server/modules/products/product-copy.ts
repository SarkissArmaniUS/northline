import type { Locale } from "@/i18n/config";

/** French descriptions for the seeded catalogue. Other products fall back to the stored English text. */
const FR_DESCRIPTIONS: Record<string, string> = {
    "ridge-runner": "Chaussure de trail légère avec une semelle intermédiaire en mousse réactive.",
    "tempo-01": "Chaussure de route du quotidien, conçue pour les kilomètres réguliers.",
    "harbor-low": "Basket basse en cuir au style épuré, pour tous les jours.",
    meridian: "Sneaker en daim avec semelle en gomme cousue.",
    "polar-mid": "Montante déperlante pour les journées froides et humides.",
    "summit-race": "Chaussure de course à plaque carbone pour battre vos records.",
};

export function productDescription(locale: Locale, product: { slug: string; description: string }): string {
    if (locale === "fr") return FR_DESCRIPTIONS[product.slug] ?? product.description;
    return product.description;
}
