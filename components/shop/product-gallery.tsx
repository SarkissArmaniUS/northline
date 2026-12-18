"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { fmt } from "@/i18n/format";
import { useDict } from "@/i18n/locale-provider";
import { galleryLayout } from "./gallery-layout";

type Props = { images: string[]; name: string };

export function ProductGallery({ images, name }: Props) {
    const dict = useDict();
    const layout = galleryLayout(images.length);
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const opener = useRef<HTMLElement | null>(null);

    function show(i: number) {
        opener.current = document.activeElement as HTMLElement | null;
        setIndex(i);
        setOpen(true);
    }

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const html = document.documentElement;
        const previous = html.style.overflow;
        html.style.overflow = "hidden";
        return () => {
            html.style.overflow = previous;
        };
    }, [open]);

    function close() {
        setOpen(false);
        opener.current?.focus();
    }

    function step(dir: 1 | -1) {
        setIndex((i) => (i + dir + images.length) % images.length);
    }

    const alt = (i: number) => fmt(dict.gallery.photo, { name, n: i + 1 });

    return (
        <>
            <div className={layout.container}>
                {layout.tiles.map((classes, i) => {
                    const isLastTile = i === layout.tiles.length - 1;
                    return (
                        <button
                            key={images[i]}
                            type="button"
                            onClick={() => show(i)}
                            aria-label={fmt(dict.gallery.enlarge, { n: i + 1 })}
                            aria-haspopup="dialog"
                            className={`group relative cursor-zoom-in overflow-hidden rounded-lg bg-glacier ${classes}`}
                        >
                            <Image
                                src={images[i]}
                                alt={alt(i)}
                                fill
                                sizes={i === 0 ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                                preload={i === 0}
                                loading={i === 0 ? "eager" : undefined}
                                fetchPriority={i === 0 ? "high" : undefined}
                                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            {isLastTile && layout.hidden > 0 && (
                                <span className="absolute inset-0 flex items-center justify-center bg-ink/50 font-display text-3xl text-paper">
                                    {fmt(dict.gallery.more, { n: layout.hidden })}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            <Lightbox
                dialogRef={dialogRef}
                images={images}
                index={index}
                alt={alt}
                onClose={close}
                onStep={step}
                onSelect={setIndex}
            />
        </>
    );
}

type LightboxProps = {
    dialogRef: React.RefObject<HTMLDialogElement | null>;
    images: string[];
    index: number;
    alt: (i: number) => string;
    onClose: () => void;
    onStep: (dir: 1 | -1) => void;
    onSelect: (i: number) => void;
};

function Lightbox({ dialogRef, images, index, alt, onClose, onStep, onSelect }: LightboxProps) {
    const dict = useDict();
    const [zoomed, setZoomed] = useState(false);
    const [origin, setOrigin] = useState("50% 50%");

    // A new photo always starts un-zoomed.
    const [prevIndex, setPrevIndex] = useState(index);
    if (prevIndex !== index) {
        setPrevIndex(index);
        setZoomed(false);
    }

    function moveOrigin(e: React.MouseEvent<HTMLDivElement>) {
        const r = e.currentTarget.getBoundingClientRect();
        setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
    }

    function onKeyDown(e: React.KeyboardEvent) {
        if (images.length < 2) return;
        if (e.key === "ArrowRight") onStep(1);
        if (e.key === "ArrowLeft") onStep(-1);
    }

    const buttonClass =
        "absolute z-10 flex h-12 w-12 items-center justify-center rounded-full bg-paper/90 text-ink shadow-md transition-colors hover:bg-accent focus-visible:bg-accent";

    return (
        <dialog
            ref={dialogRef}
            aria-label={dict.gallery.dialog}
            onClose={onClose}
            onKeyDown={onKeyDown}
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
            className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-ink/90"
        >
            <div className="relative flex h-full w-full flex-col items-center justify-center">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label={dict.gallery.close}
                    className={`${buttonClass} right-4 top-4`}
                >
                    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>

                {images.length > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={() => onStep(-1)}
                            aria-label={dict.gallery.previous}
                            className={`${buttonClass} left-4 top-1/2 -translate-y-1/2`}
                        >
                            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M19 12H5M11 6l-6 6 6 6" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            onClick={() => onStep(1)}
                            aria-label={dict.gallery.next}
                            className={`${buttonClass} right-4 top-1/2 -translate-y-1/2`}
                        >
                            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </button>
                    </>
                )}

                <div
                    className={`relative h-[82dvh] w-[92vw] max-w-[1400px] overflow-hidden ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
                    onClick={(e) => {
                        moveOrigin(e);
                        setZoomed((z) => !z);
                    }}
                    onPointerMove={zoomed ? moveOrigin : undefined}
                >
                    <Image
                        key={images[index]}
                        src={images[index]}
                        alt={alt(index)}
                        fill
                        sizes="92vw"
                        className="select-none object-contain transition-transform duration-200"
                        style={{ transform: zoomed ? "scale(2.2)" : "none", transformOrigin: origin }}
                        draggable={false}
                    />
                </div>

                <div className="mt-4 flex items-center gap-3 text-sm text-paper">
                    <span aria-live="polite">{fmt(dict.gallery.counter, { n: index + 1, total: images.length })}</span>
                    {images.length > 1 && (
                        <ul className="flex gap-2">
                            {images.map((src, i) => (
                                <li key={src}>
                                    <button
                                        type="button"
                                        onClick={() => onSelect(i)}
                                        aria-label={fmt(dict.gallery.enlarge, { n: i + 1 })}
                                        aria-current={i === index ? "true" : undefined}
                                        className={`relative block h-12 w-10 overflow-hidden rounded border-2 ${i === index ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"}`}
                                    >
                                        <Image src={src} alt="" fill sizes="40px" className="object-cover" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </dialog>
    );
}
