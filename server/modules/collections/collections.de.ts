import type { Category } from "../products/product.model";
import type { CollectionConfig } from "./collections";

const ROUTE_CTA = { label: "Den langen Weg nach Hause nehmen", href: "/#route" };

export const COLLECTIONS_DE: Record<Category, CollectionConfig> = {
    running: {
        title: "Running",
        ctaLabel: "Running entdecken",
        subtitle: "Gebaut für eisige Grate und lange Anstiege.",
        description:
            "Trailrunner, Straßentrainer und ein Wettkampfschuh, gebaut für eisige Grate und lange Anstiege.",
        heroAlt: "Ein Läufer auf einem verschneiten Grat",
        guide: {
            title: "Wähle deine Distanz",
            subtitle: "Drei Arten zu laufen, ein Weg nach Hause",
            stops: [
                { label: "Startpunkt", note: "0 km", caption: "Start", kind: "start" },
                { label: "Alltagskilometer", note: "5 km", slug: "tempo-01" },
                { label: "Abseits der Wege", note: "12 km", slug: "ridge-runner" },
                { label: "Wettkampftag", note: "21 km", slug: "summit-race" },
                { label: "Zuhause", note: "24 km", caption: "Ziel", kind: "end" },
            ],
        },
        essentialsTitle: "Running-Essentials",
        crossLink: {
            category: "lifestyle",
            title: "Auf der Suche nach Alltagsschuhen?",
            body: "Leder-Low-Tops, Wildleder-Sneaker und wasserabweisende Mid-Tops für die Stadt.",
        },
        story: {
            title: "Jenseits des Trails",
            body: "Jedes Paar wird vom Startpunkt bis zum letzten Kilometer getragen, bevor es versendet wird.",
            cta: ROUTE_CTA,
        },
    },
    lifestyle: {
        title: "Lifestyle",
        ctaLabel: "Lifestyle entdecken",
        subtitle: "Alltagsschuhe für kalte Morgen und den Heimweg.",
        description:
            "Leder-Low-Tops, Wildleder-Sneaker und wasserabweisende Mid-Tops für kalte Morgen und den Heimweg.",
        heroAlt: "Ein Paar Sneaker auf einer frostigen Straße",
        guide: {
            title: "Wähle deinen Tag",
            subtitle: "Drei Arten, sie zu tragen, ein Weg nach Hause",
            stops: [
                { label: "Haustür", note: "Morgen", caption: "Start", kind: "start" },
                { label: "Pendeln", note: "8 Uhr", slug: "harbor-low" },
                { label: "Wochenende", note: "Samstag", slug: "meridian" },
                { label: "Kälteeinbruch", note: "Januar", slug: "polar-mid" },
                { label: "Zuhause", note: "Abend", caption: "Ziel", kind: "end" },
            ],
        },
        essentialsTitle: "Alltags-Essentials",
        crossLink: {
            category: "running",
            title: "Auf der Suche nach dem Trail?",
            body: "Trailrunner, Straßentrainer und ein Carbon-Racer für den Wettkampftag.",
        },
        story: {
            title: "Gemacht für den Heimweg",
            body: "Klare Linien, Materialien für kaltes Wetter und eine Passform, die vom ersten Kaffee bis zum letzten Zug funktioniert.",
            cta: ROUTE_CTA,
        },
    },
};
