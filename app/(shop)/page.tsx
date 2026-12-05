import { AlpineHero } from "@/components/shop/alpine-hero";
import { PopularCarousel } from "@/components/shop/popular-carousel";
import { RouteMap } from "@/components/shop/route-map";

export const revalidate = 300;

const base = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        { "@type": "Organization", name: "Northline", url: base },
        { "@type": "WebSite", name: "Northline", url: base },
    ],
};

export default function HomePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />
            <AlpineHero />
            <PopularCarousel />
            <section id="route" className="mx-auto max-w-7xl scroll-mt-20 px-6 pb-24 pt-16">
                <h2 className="font-display text-3xl uppercase md:text-5xl">The long way home</h2>
                <p className="mt-3 max-w-md text-muted">
                    Every pair is tested on real approaches, from the trailhead to the last kilometre.
                </p>
                <RouteMap />
            </section>
        </>
    );
}

// import { RouteHero } from "@/components/shop/route-hero";
//
// const base = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
//
// const jsonLd = {
//     "@context": "https://schema.org",
//     "@graph": [
//         { "@type": "Organization", name: "Northline", url: base },
//         { "@type": "WebSite", name: "Northline", url: base },
//     ],
// };
//
// export default function HomePage() {
//     return (
//         <>
//             <script
//                 type="application/ld+json"
//                 dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
//             />
//             <RouteHero />
//         </>
//     );
// }