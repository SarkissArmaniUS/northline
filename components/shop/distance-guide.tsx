import Link from "@/i18n/link";
import type { CollectionConfig } from "@/server/modules/collections/collections";

const FROST = Array.from({ length: 46 }, (_, i) => {
    const x = (i * 83) % 352;
    const y = (i * 151) % 700;
    const a = (i * 0.7) % Math.PI;
    const l = 40 + ((i * 37) % 90);
    return {
        x1: x,
        y1: y,
        x2: Number((x + Math.cos(a) * l).toFixed(1)),
        y2: Number((y + Math.sin(a) * l).toFixed(1)),
    };
});

type Props = { guide: CollectionConfig["guide"]; names: Map<string, string> };

export function DistanceGuide({ guide, names }: Props) {
    return (
        <aside
            aria-labelledby="guide-title"
            className="relative overflow-hidden rounded-xl bg-glacier/60 px-6 py-8 lg:sticky lg:top-24 lg:self-start"
        >
            <svg
                aria-hidden
                viewBox="0 0 352 700"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 h-full w-full text-paper opacity-60"
                fill="none"
                stroke="currentColor"
            >
                {FROST.map((l, i) => (
                    <line key={i} {...l} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
                ))}
            </svg>

            <div className="relative">
                <h2 id="guide-title" className="text-center font-display text-2xl uppercase">
                    {guide.title}
                </h2>
                <p className="mt-1 text-center text-sm text-muted">{guide.subtitle}</p>

                <ol className="relative mt-10 space-y-12 before:absolute before:bottom-3 before:left-1/2 before:top-3 before:w-px before:-translate-x-1/2 before:bg-ink/40">
                    {guide.stops.map((s) => {
                        const name = s.slug ? names.get(s.slug) : undefined;
                        const sub = name ?? s.caption;
                        return (
                            <li key={s.label} className="relative grid grid-cols-[1fr_1.25rem_1fr] items-center gap-3">
                                <div className="text-right">
                                    <p className="text-sm font-semibold uppercase">{s.label}</p>
                                    {sub &&
                                        (name && s.slug ? (
                                            <Link
                                                href={`/products/${s.slug}`}
                                                className="text-xs text-muted underline-offset-4 hover:text-ink hover:underline"
                                            >
                                                {name}
                                            </Link>
                                        ) : (
                                            <p className="text-xs text-muted">{sub}</p>
                                        ))}
                                </div>
                                <span
                                    aria-hidden
                                    className={
                                        s.kind
                                            ? "z-10 mx-auto block h-[18px] w-[18px] rounded-full border-2 border-ink bg-paper"
                                            : "z-10 mx-auto block h-3 w-3 rounded-full bg-ink"
                                    }
                                />
                                <p className="font-display text-xl">{s.note}</p>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </aside>
    );
}