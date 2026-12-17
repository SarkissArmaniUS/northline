import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { hasLocale, localizePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { safeNext } from "@/server/lib/safe-next";

export async function generateMetadata({ params }: PageProps<"/[lang]/register">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    return { title: dictionaries[lang].auth.createTitle };
}

export default async function RegisterPage({ params, searchParams }: PageProps<"/[lang]/register">) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();

    const sp = await searchParams;
    return (
        <section className="mx-auto max-w-7xl px-6 py-16">
            <h1 className="font-display text-5xl tracking-tight md:text-7xl">{dictionaries[lang].auth.createTitle}</h1>
            <AuthForm mode="register" next={safeNext(sp.next, localizePath(lang, "/account"))} />
        </section>
    );
}
