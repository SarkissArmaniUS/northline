import type { Category } from "../products/product.model";
import type { CollectionConfig } from "./collections";

const ROUTE_CTA = { label: "Prendi la lunga strada di casa", href: "/#route" };

export const COLLECTIONS_IT: Record<Category, CollectionConfig> = {
    running: {
        title: "Running",
        ctaLabel: "Scopri il running",
        subtitle: "Pensate per creste gelide e lunghi avvicinamenti.",
        description:
            "Scarpe da trail, da strada e un modello da gara, pensati per creste gelide e lunghi avvicinamenti.",
        heroAlt: "Un corridore su una cresta innevata",
        guide: {
            title: "Scegli la tua distanza",
            subtitle: "Tre modi di correre, una sola strada di casa",
            stops: [
                { label: "Inizio sentiero", note: "0 km", caption: "Partenza", kind: "start" },
                { label: "Chilometri quotidiani", note: "5 km", slug: "tempo-01" },
                { label: "Fuori strada", note: "12 km", slug: "ridge-runner" },
                { label: "Giorno di gara", note: "21 km", slug: "summit-race" },
                { label: "Casa", note: "24 km", caption: "Arrivo", kind: "end" },
            ],
        },
        essentialsTitle: "Gli essenziali del running",
        crossLink: {
            category: "lifestyle",
            title: "Cerchi scarpe per tutti i giorni?",
            body: "Low-top in pelle, sneaker in camoscio e mid idrorepellenti per la città.",
        },
        story: {
            title: "Oltre il sentiero",
            body: "Ogni paio viene indossato dall'inizio del sentiero fino all'ultimo chilometro prima di essere spedito.",
            cta: ROUTE_CTA,
        },
    },
    lifestyle: {
        title: "Lifestyle",
        ctaLabel: "Scopri il lifestyle",
        subtitle: "Scarpe di tutti i giorni per le mattine fredde e il ritorno a casa.",
        description:
            "Low-top in pelle, sneaker in camoscio e mid idrorepellenti per le mattine fredde e il ritorno a casa.",
        heroAlt: "Un paio di sneaker su una strada gelata",
        guide: {
            title: "Scegli la tua giornata",
            subtitle: "Tre modi di indossarle, una sola strada di casa",
            stops: [
                { label: "Porta di casa", note: "Mattina", caption: "Partenza", kind: "start" },
                { label: "Tragitto", note: "8:00", slug: "harbor-low" },
                { label: "Weekend", note: "Sabato", slug: "meridian" },
                { label: "Ondata di freddo", note: "Gennaio", slug: "polar-mid" },
                { label: "Casa", note: "Sera", caption: "Arrivo", kind: "end" },
            ],
        },
        essentialsTitle: "Gli essenziali di tutti i giorni",
        crossLink: {
            category: "running",
            title: "Cerchi il sentiero?",
            body: "Scarpe da trail, da strada e un racer con piastra in carbonio per il giorno di gara.",
        },
        story: {
            title: "Fatte per il ritorno a piedi",
            body: "Linee pulite, materiali per il freddo e una vestibilità che funziona dal primo caffè all'ultimo treno.",
            cta: ROUTE_CTA,
        },
    },
};
