import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClearCart } from "@/components/cart/clear-cart";
import { hasLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import Link from "@/i18n/link";

export async function generateMetadata({ params }: PageProps<"/[lang]/checkout/success">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    return { title: dictionaries[lang].success.metaTitle };
}

export default async function SuccessPage({ params }: PageProps<"/[lang]/checkout/success">) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const dict = dictionaries[lang];

    return (
        <section className="mx-auto max-w-7xl px-6 py-32">
            <ClearCart />
            <p className="text-xs uppercase tracking-[0.2em] text-muted">{dict.success.thanks}</p>
            <h1 className="mt-4 font-display text-5xl tracking-tight md:text-7xl">{dict.success.title}</h1>
            <p className="mt-6 max-w-md text-muted">{dict.success.body}</p>
            <Link href="/products" className="mt-10 inline-block underline underline-offset-4">
                {dict.success.continue}
            </Link>
        </section>
    );
}
