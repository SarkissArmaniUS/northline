import Image from "next/image";
import Link from "@/i18n/link";
import { getDict } from "@/i18n/server";
import { Contours } from "@/components/ui/contours";
import type { CollectionConfig } from "@/server/modules/collections/collections";

export async function CollectionHero({ config }: { config: CollectionConfig }) {
    const { dict } = await getDict();

    return (
        <section className="relative overflow-hidden border-b border-line bg-paper-2">
            <div className="relative z-10 mx-auto max-w-[1600px] px-6 pb-10 pt-14 md:pb-24 md:pt-24 lg:px-20">
                <p className="text-sm text-muted">
                    <Link href="/products" className="hover:text-ink">
                        {dict.collection.collections}
                    </Link>{" "}
                    / {config.title}
                </p>
                <h1 className="rise mt-4 font-display text-[clamp(3.5rem,13vw,9.5rem)] uppercase leading-[0.9]">
                    {config.title}
                </h1>
                <p className="rise mt-6 max-w-md text-lg text-muted" style={{ animationDelay: "90ms" }}>
                    {config.subtitle}
                </p>
                <Link
                    href="#essentials"
                    className="rise mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-xs uppercase tracking-wide text-paper transition-colors hover:bg-accent hover:text-ink"
                    style={{ animationDelay: "180ms" }}
                >
                    {config.ctaLabel} <span aria-hidden>↓</span>
                </Link>
            </div>

            <div className="relative h-56 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[58%] md:[mask-image:linear-gradient(to_right,transparent,#000_35%)]">
                {config.heroImage ? (
                    <Image
                        src={config.heroImage}
                        alt={config.heroAlt}
                        fill
                        sizes="(min-width: 768px) 58vw, 100vw"
                        preload
                        loading="eager"
                        fetchPriority="high"
                        className="object-cover"
                    />
                ) : (
                    <Contours className="h-full w-full text-ink opacity-[0.12]" />
                )}
            </div>
        </section>
    );
}