import Image from "next/image";
import Link from "@/i18n/link";
import { getDict } from "@/i18n/server";

export async function AlpineHero() {
    const { dict } = await getDict();

    return (
        <section className="border-b border-line">
            <div className="mx-auto grid max-w-[1600px] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                <div className="relative flex flex-col justify-center px-6 py-14 md:py-24 lg:pl-20">
                    <span
                        aria-hidden
                        className="absolute left-6 top-1/2 hidden -translate-y-1/2 rotate-180 text-xs text-muted [writing-mode:vertical-rl] lg:block"
                    >
                        01 / 04
                    </span>

                    <h1 className="font-display text-[clamp(2.25rem,4.6vw,4.75rem)] uppercase leading-[0.95]">
                        {dict.hero.lines.map((line, i) => (
                            <span key={line} className="rise block" style={{ animationDelay: `${i * 90}ms` }}>
                                {line}
                            </span>
                        ))}
                    </h1>

                    <p className="mt-8 max-w-md text-base text-muted">
                        {dict.hero.body}
                    </p>

                    <Link
                        href="/products"
                        className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-xs uppercase tracking-wide text-paper transition-colors hover:bg-accent hover:text-ink"
                    >
                        {dict.hero.cta} <span aria-hidden>→</span>
                    </Link>
                </div>

                <div className="relative min-h-[320px] bg-glacier md:min-h-[560px]">
                    <Image
                        src="/hero/high-altitude.jpg"
                        alt={dict.hero.alt}
                        fill
                        sizes="(min-width: 768px) 55vw, 100vw"
                        preload
                        loading="eager"
                        fetchPriority="high"
                        className="object-cover"
                    />
                    <span className="absolute left-4 top-4 bg-paper/80 px-2 py-1 text-[11px] uppercase tracking-wide backdrop-blur">
                        {dict.hero.labelAltitude}
                    </span>
                    <span className="absolute right-4 top-4 bg-paper/80 px-2 py-1 text-[11px] uppercase tracking-wide backdrop-blur">
                        {dict.hero.labelGrip}
                    </span>
                </div>
            </div>
        </section>
    );
}