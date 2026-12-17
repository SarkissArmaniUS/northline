"use client";

import NextLink from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { AccountLink } from "./account-link";
import { CartLink } from "./cart-link";
import Link from "@/i18n/link";
import { LOCALES, localizePath, stripLocale } from "@/i18n/config";
import { useDict, useLocale } from "@/i18n/locale-provider";

const links = [
    { href: "/products", key: "shop" },
    { href: "/collections/running", key: "running" },
    { href: "/collections/lifestyle", key: "lifestyle" },
    { href: "/#route", key: "route" },
] as const;

function isActive(pathname: string, href: string) {
    if (href === "/products") return pathname.startsWith("/products");
    if (href.startsWith("/collections")) return pathname === href;
    return false;
}

const activeClass = "underline decoration-accent decoration-2 underline-offset-8";

/** Reads the query string; must sit inside a Suspense boundary. */
function LanguageSwitcherWithQuery() {
    const search = useSearchParams().toString();
    return <LanguageSwitcher query={search ? `?${search}` : ""} />;
}

function LanguageSwitcher({ query = "" }: { query?: string }) {
    const locale = useLocale();
    const dict = useDict();
    const { path } = stripLocale(usePathname());

    return (
        <ul aria-label={dict.nav.language} className="flex gap-2 text-xs uppercase tracking-wide">
            {LOCALES.map((l) => (
                <li key={l}>
                    <NextLink
                        href={localizePath(l, path) + query}
                        hrefLang={l}
                        lang={l}
                        aria-current={l === locale ? "true" : undefined}
                        className={l === locale ? "text-ink" : "text-muted transition-colors hover:text-accent"}
                    >
                        {l}
                    </NextLink>
                </li>
            ))}
        </ul>
    );
}

export function Header() {
    const [open, setOpen] = useState(false);
    const dict = useDict();
    const pathname = stripLocale(usePathname()).path;

    return (
        <MotionConfig reducedMotion="user">
            <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
                <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-6">
                    <div className="flex items-center">
                        <nav aria-label={dict.nav.main} className="hidden gap-6 text-xs uppercase tracking-wide md:flex">
                            {links.map((l) => (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    aria-current={isActive(pathname, l.href) ? "page" : undefined}
                                    className={`transition-colors hover:text-accent ${isActive(pathname, l.href) ? activeClass : ""}`}
                                >
                                    {dict.nav[l.key]}
                                </Link>
                            ))}
                        </nav>
                        <button
                            type="button"
                            className="text-sm md:hidden"
                            aria-expanded={open}
                            aria-controls="mobile-nav"
                            onClick={() => setOpen((o) => !o)}
                        >
                            {open ? dict.nav.close : dict.nav.menu}
                        </button>
                    </div>

                    <Link href="/" onClick={() => setOpen(false)} className="font-display text-2xl uppercase md:text-3xl">
                        Northline
                    </Link>

                    <div className="flex items-center justify-end gap-5">
                        <div className="hidden md:block">
                            <Suspense fallback={<LanguageSwitcher />}>
                                <LanguageSwitcherWithQuery />
                            </Suspense>
                        </div>
                        <AccountLink />
                        <CartLink />
                    </div>
                </div>

                <AnimatePresence initial={false}>
                    {open && (
                        <motion.nav
                            id="mobile-nav"
                            aria-label={dict.nav.mobile}
                            className="overflow-hidden border-t border-line md:hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                        >
                            <ul className="mx-auto max-w-7xl px-6 py-4">
                                {links.map((l) => (
                                    <li key={l.href}>
                                        <Link
                                            href={l.href}
                                            onClick={() => setOpen(false)}
                                            aria-current={isActive(pathname, l.href) ? "page" : undefined}
                                            className="block py-3 font-display text-4xl uppercase"
                                        >
                                            {dict.nav[l.key]}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <div className="mx-auto max-w-7xl px-6 pb-5">
                                <Suspense fallback={<LanguageSwitcher />}>
                                    <LanguageSwitcherWithQuery />
                                </Suspense>
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </header>
        </MotionConfig>
    );
}
