import Link from "@/i18n/link";
import { getDict } from "@/i18n/server";

export default async function NotFound() {
    const { dict } = await getDict();

    return (
        <section className="mx-auto max-w-7xl px-6 py-32">
            <h1 className="font-display text-5xl tracking-tight">{dict.product.notFound}</h1>
            <Link href="/products" className="mt-6 inline-block underline underline-offset-4">
                {dict.product.back}
            </Link>
        </section>
    );
}
