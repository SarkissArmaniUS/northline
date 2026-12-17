import type { Metadata } from "next";
import { Footer } from "@/components/shop/footer";
import { Header } from "@/components/shop/header";
import Link from "@/i18n/link";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
    const { dict } = await getDict();
    return { title: dict.errors.notFoundTitle };
}

export default async function NotFound() {
    const { dict } = await getDict();

    return (
        <>
            <Header />
            <main className="flex-1">
                <section className="mx-auto max-w-7xl px-6 py-32">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">{dict.errors.notFoundLabel}</p>
                    <h1 className="mt-4 font-display text-6xl tracking-tight md:text-8xl">
                        {dict.errors.wrong} <em className="text-accent">{dict.errors.turn}</em>
                    </h1>
                    <p className="mt-6 max-w-md text-muted">{dict.errors.notFoundBody}</p>
                    <Link
                        href="/products"
                        className="mt-10 inline-block bg-ink px-8 py-4 text-sm text-paper transition-colors hover:bg-accent"
                    >
                        {dict.errors.backToShop}
                    </Link>
                </section>
            </main>
            <Footer />
        </>
    );
}
