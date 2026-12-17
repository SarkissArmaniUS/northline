"use client";

import Link from "@/i18n/link";
import { useDict } from "@/i18n/locale-provider";

export function Footer() {
    const dict = useDict();

    return (
        <footer className="border-t border-line">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
                <div className="md:col-span-2">
                    <p className="font-display text-3xl">Northline</p>
                    <p className="mt-3 max-w-xs text-sm text-muted">{dict.site.tagline}</p>
                </div>
                <div className="text-sm">
                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">{dict.footer.shop}</p>
                    <ul className="space-y-2">
                        <li><Link href="/products" className="hover:text-accent">{dict.footer.allProducts}</Link></li>
                        <li><Link href="/cart" className="hover:text-accent">{dict.footer.cart}</Link></li>
                    </ul>
                </div>
                <div className="text-sm">
                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">{dict.footer.account}</p>
                    <ul className="space-y-2">
                        <li><Link href="/login" className="hover:text-accent">{dict.footer.signIn}</Link></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-line py-6 text-center text-xs text-muted">{dict.footer.disclaimer}</div>
        </footer>
    );
}
