import type { Locale } from "@/i18n/config";

/** Translated descriptions for the seeded catalogue. Other products fall back to the stored English text. */
const DESCRIPTIONS: Partial<Record<Locale, Record<string, string>>> = {
    fr: {
        "ridge-runner": "Chaussure de trail légère avec une semelle intermédiaire en mousse réactive.",
        "tempo-01": "Chaussure de route du quotidien, conçue pour les kilomètres réguliers.",
        "harbor-low": "Basket basse en cuir au style épuré, pour tous les jours.",
        meridian: "Sneaker en daim avec semelle en gomme cousue.",
        "polar-mid": "Montante déperlante pour les journées froides et humides.",
        "summit-race": "Chaussure de course à plaque carbone pour battre vos records.",
        "aurum": "Chaussure de running amortie avec une unité visible au talon et des touches dorées.",
        "fjord": "Chaussure de route audacieuse avec une unité visible au talon, pour les longs kilomètres en ville.",
        "pine-court": "Basket de court en cuir, classique, vert forêt profond.",
        "powder": "Basket de court bleu poudre avec une semelle intermédiaire blanche épaisse.",
        "moss-low": "Basse en cuir bicolore, vert mousse éclatant.",
        "cinder": "Basket de court en cuir noir avec des surpiqûres cramoisies.",
    },
    de: {
        "ridge-runner": "Leichter Trailrunner mit reaktiver Schaumzwischensohle.",
        "tempo-01": "Alltagstrainer für die Straße, gebaut für gleichmäßige Kilometer.",
        "harbor-low": "Schlichter Leder-Low-Top für jeden Tag.",
        meridian: "Wildleder-Sneaker mit genähter Gummisohle.",
        "polar-mid": "Wasserabweisender Mid-Top für kalte, nasse Tage.",
        "summit-race": "Carbon-Racer für persönliche Bestzeiten.",
        "aurum": "Gedämpfter Alltagsläufer mit sichtbarer Ferseneinheit und goldenen Akzenten.",
        "fjord": "Markanter Straßentrainer mit sichtbarer Ferseneinheit für lange Stadtkilometer.",
        "pine-court": "Klassischer Leder-Court-Sneaker in tiefem Waldgrün.",
        "powder": "Weicher pudrblauer Court-Sneaker mit klobiger weißer Zwischensohle.",
        "moss-low": "Zweifarbiger Leder-Low-Top in frischem Moosgrün.",
        "cinder": "Schwarzer Leder-Court-Sneaker mit purpurroten Overlays.",
    },
    it: {
        "ridge-runner": "Scarpa da trail leggera con intersuola in schiuma reattiva.",
        "tempo-01": "Scarpa da strada di tutti i giorni, pensata per chilometri costanti.",
        "harbor-low": "Low-top in pelle dalle linee pulite, per ogni giorno.",
        meridian: "Sneaker in camoscio con suola in gomma cucita.",
        "polar-mid": "Mid idrorepellente per giornate fredde e bagnate.",
        "summit-race": "Racer con piastra in carbonio per i record personali.",
        "aurum": "Scarpa da running ammortizzata con unità visibile al tallone e dettagli dorati.",
        "fjord": "Scarpa da strada audace con unità visibile al tallone, per lunghi chilometri in città.",
        "pine-court": "Sneaker da court in pelle, classica, verde foresta intenso.",
        "powder": "Sneaker da court azzurro polvere con intersuola bianca spessa.",
        "moss-low": "Low-top in pelle bicolore, verde muschio fresco.",
        "cinder": "Sneaker da court in pelle nera con inserti cremisi.",
    },
};

export function productDescription(locale: Locale, product: { slug: string; description: string }): string {
    return DESCRIPTIONS[locale]?.[product.slug] ?? product.description;
}
