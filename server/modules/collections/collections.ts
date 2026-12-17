import type { Locale } from "@/i18n/config";
import type { Category } from "../products/product.model";
import { COLLECTIONS_DE } from "./collections.de";
import { COLLECTIONS_FR } from "./collections.fr";
import { COLLECTIONS_IT } from "./collections.it";

export type Stop = {
    label: string;
    note: string;
    slug?: string;
    caption?: string;
    kind?: "start" | "end";
};

export type CollectionConfig = {
    title: string;
    ctaLabel: string;
    subtitle: string;
    description: string;
    heroImage?: string;
    heroAlt: string;
    guide: { title: string; subtitle: string; stops: Stop[] };
    essentialsTitle: string;
    crossLink: { category: Category; title: string; body: string };
    story: { title: string; body: string; cta: { label: string; href: string } };
};

const ROUTE_CTA = { label: "Take the long way home", href: "/#route" };

export const COLLECTIONS: Record<Category, CollectionConfig> = {
    running: {
        title: "Running",
        ctaLabel: "Shop running",
        subtitle: "Built for cold ridgelines and long approaches.",
        description: "Trail runners, road trainers and a race-day racer built for cold ridgelines and long approaches.",
        heroAlt: "A runner on a snow-covered ridge",
        guide: {
            title: "Pick your distance",
            subtitle: "Three ways to run, one route home",
            stops: [
                { label: "Trailhead", note: "0 km", caption: "Start", kind: "start" },
                { label: "Daily miles", note: "5 km", slug: "tempo-01" },
                { label: "Off-road", note: "12 km", slug: "ridge-runner" },
                { label: "Race day", note: "21 km", slug: "summit-race" },
                { label: "Home", note: "24 km", caption: "Finish", kind: "end" },
            ],
        },
        essentialsTitle: "Running essentials",
        crossLink: {
            category: "lifestyle",
            title: "Looking for everyday pairs?",
            body: "Leather low-tops, suede sneakers and water-resistant mids for town.",
        },
        story: {
            title: "Beyond the trail",
            body: "Every pair is worn from the trailhead to the last kilometre before it ships.",
            cta: ROUTE_CTA,
        },
    },
    lifestyle: {
        title: "Lifestyle",
        ctaLabel: "Shop lifestyle",
        subtitle: "Everyday pairs for cold mornings and the walk home.",
        description: "Leather low-tops, suede sneakers and water-resistant mids for cold mornings and the walk home.",
        heroAlt: "A pair of sneakers on a frosty street",
        guide: {
            title: "Pick your day",
            subtitle: "Three ways to wear them, one way home",
            stops: [
                { label: "Doorstep", note: "Morning", caption: "Start", kind: "start" },
                { label: "Commute", note: "8 am", slug: "harbor-low" },
                { label: "Weekend", note: "Saturday", slug: "meridian" },
                { label: "Cold snap", note: "January", slug: "polar-mid" },
                { label: "Home", note: "Evening", caption: "Finish", kind: "end" },
            ],
        },
        essentialsTitle: "Everyday essentials",
        crossLink: {
            category: "running",
            title: "Looking for the trail?",
            body: "Trail runners, road trainers and a carbon-plated racer for race day.",
        },
        story: {
            title: "Made for the walk home",
            body: "Clean lines, cold-weather materials and a fit that works from the first coffee to the last train.",
            cta: ROUTE_CTA,
        },
    },
};
export function getCollection(locale: Locale, category: Category): CollectionConfig {
    const byLocale: Record<Locale, Record<Category, CollectionConfig>> = {
        en: COLLECTIONS,
        fr: COLLECTIONS_FR,
        de: COLLECTIONS_DE,
        it: COLLECTIONS_IT,
    };
    return byLocale[locale][category];
}
