import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import Link from "@/i18n/link";
import { hasLocale, INTL_LOCALE, localizePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { formatPrice } from "@/components/shop/format-price";
import { auth } from "@/server/lib/auth";
import { listOrdersForUser } from "@/server/modules/orders/order.service";
import { sizeSuffix } from "@/server/modules/products/attributes";

export async function generateMetadata({ params }: PageProps<"/[lang]/account">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    return { title: dictionaries[lang].account.title };
}

export default async function AccountPage({ params }: PageProps<"/[lang]/account">) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const dict = dictionaries[lang];
    const dateFmt = new Intl.DateTimeFormat(INTL_LOCALE[lang], { dateStyle: "medium" });

    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) redirect(`${localizePath(lang, "/login")}?next=${localizePath(lang, "/account")}`);

    const orders = await listOrdersForUser(session.user.id);

    return (
        <section className="mx-auto max-w-7xl px-6 py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">{dict.account.title}</p>
                    <h1 className="mt-3 font-display text-5xl tracking-tight md:text-7xl">{session.user.name}</h1>
                    <p className="mt-2 text-sm text-muted">{session.user.email}</p>
                </div>
                <SignOutButton />
            </div>

            <h2 className="mt-16 border-b border-line pb-4 text-xs uppercase tracking-[0.2em] text-muted">
                {dict.account.orders}
            </h2>

            {orders.length === 0 ? (
                <div className="mt-8">
                    <p className="text-muted">{dict.account.none}</p>
                    <Link href="/products" className="mt-4 inline-block underline underline-offset-4">
                        {dict.account.start}
                    </Link>
                </div>
            ) : (
                <ul className="divide-y divide-line">
                    {orders.map((o) => (
                        <li key={o.id} className="py-6">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <p className="text-sm text-muted">
                                    {dateFmt.format(new Date(o.createdAt))} · <span>{dict.account.status[o.status]}</span>
                                </p>
                                <p className="text-sm">{formatPrice(o.totalCents, o.currency, lang)}</p>
                            </div>
                            <ul className="mt-3 space-y-1 text-sm">
                                {o.items.map((i, n) => (
                                    <li key={`${i.sku}-${n}`}>
                                        {fmt("{name}{size} × {qty}", { name: i.name, size: sizeSuffix(i.size) + (i.options.length ? ` (${i.options.map((o) => dict.options[o] ?? o).join(", ")})` : ""), qty: i.qty })}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}