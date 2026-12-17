import type { Category } from "../products/product.model";
import type { CollectionConfig } from "./collections";

const ROUTE_CTA = { label: "Prendre le long chemin du retour", href: "/#route" };

export const COLLECTIONS_FR: Record<Category, CollectionConfig> = {
    running: {
        title: "Running",
        ctaLabel: "Voir le running",
        subtitle: "Conçues pour les crêtes glacées et les longues approches.",
        description:
            "Chaussures de trail, de route et un modèle de compétition, conçus pour les crêtes glacées et les longues approches.",
        heroAlt: "Un coureur sur une crête enneigée",
        guide: {
            title: "Choisissez votre distance",
            subtitle: "Trois façons de courir, un seul chemin du retour",
            stops: [
                { label: "Départ du sentier", note: "0 km", caption: "Départ", kind: "start" },
                { label: "Kilomètres du quotidien", note: "5 km", slug: "tempo-01" },
                { label: "Hors-piste", note: "12 km", slug: "ridge-runner" },
                { label: "Jour de course", note: "21 km", slug: "summit-race" },
                { label: "Maison", note: "24 km", caption: "Arrivée", kind: "end" },
            ],
        },
        essentialsTitle: "L'essentiel du running",
        crossLink: {
            category: "lifestyle",
            title: "Vous cherchez des paires pour tous les jours ?",
            body: "Basses en cuir, sneakers en daim et montantes déperlantes pour la ville.",
        },
        story: {
            title: "Au-delà du sentier",
            body: "Chaque paire est portée du départ du sentier jusqu'au dernier kilomètre avant d'être expédiée.",
            cta: ROUTE_CTA,
        },
    },
    lifestyle: {
        title: "Lifestyle",
        ctaLabel: "Voir le lifestyle",
        subtitle: "Des paires du quotidien pour les matins froids et le retour à pied.",
        description:
            "Basses en cuir, sneakers en daim et montantes déperlantes pour les matins froids et le retour à pied.",
        heroAlt: "Une paire de sneakers dans une rue givrée",
        guide: {
            title: "Choisissez votre journée",
            subtitle: "Trois façons de les porter, un seul chemin du retour",
            stops: [
                { label: "Pas de la porte", note: "Matin", caption: "Départ", kind: "start" },
                { label: "Trajet", note: "8 h", slug: "harbor-low" },
                { label: "Week-end", note: "Samedi", slug: "meridian" },
                { label: "Coup de froid", note: "Janvier", slug: "polar-mid" },
                { label: "Maison", note: "Soir", caption: "Arrivée", kind: "end" },
            ],
        },
        essentialsTitle: "L'essentiel du quotidien",
        crossLink: {
            category: "running",
            title: "Vous cherchez le sentier ?",
            body: "Chaussures de trail, de route et un modèle à plaque carbone pour le jour de la course.",
        },
        story: {
            title: "Faites pour le retour à pied",
            body: "Des lignes épurées, des matières adaptées au froid et une coupe qui convient du premier café au dernier train.",
            cta: ROUTE_CTA,
        },
    },
};
