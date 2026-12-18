import Image from "next/image";
import { ShoeArt } from "./shoe-art";

type Props = {
    src?: string;
    alt: string;
    slug: string;
    sizes: string;
    priority?: boolean;
    /** Second photo faded in while the parent (a `group`) is hovered or focused. */
    hoverSrc?: string;
};

export function ProductImage({ src, alt, slug, sizes, priority, hoverSrc }: Props) {
    return (
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-glacier">
            {src ? (
                <>
                    <Image
                        src={src}
                        alt={alt}
                        fill
                        sizes={sizes}
                        preload={priority}
                        loading={priority ? "eager" : undefined}
                        fetchPriority={priority ? "high" : undefined}
                        className="object-cover"
                    />
                    {hoverSrc && (
                        <Image
                            src={hoverSrc}
                            alt=""
                            fill
                            sizes={sizes}
                            className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                        />
                    )}
                </>
            ) : (
                <ShoeArt seed={slug} />
            )}
        </div>
    );
}
