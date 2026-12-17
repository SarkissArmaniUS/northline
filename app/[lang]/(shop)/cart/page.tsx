import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CartView } from "@/components/cart/cart-view";
import { hasLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/cart">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    return { title: dictionaries[lang].cart.title };
}

export default async function CartPage({ params }: PageProps<"/[lang]/cart">) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();

    return (
        <section className="mx-auto max-w-7xl px-6 py-16">
            <h1 className="font-display text-5xl tracking-tight md:text-7xl">{dictionaries[lang].cart.title}</h1>
            <CartView />
        </section>
    );
}
