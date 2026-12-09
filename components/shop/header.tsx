"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { AccountLink } from "./account-link";
import { CartLink } from "./cart-link";

const links = [
    { href: "/products", label: "Shop" },
    { href: "/collections/running", label: "Running" },
    { href: "/collections/lifestyle", label: "Lifestyle" },
    { href: "/#route", label: "Route" },
];

function isActive(pathname: string, href: string) {
    if (href === "/products") return pathname.startsWith("/products");
    if (href.startsWith("/collections")) return pathname === href;
    return false;
}

const activeClass = "underline decoration-accent decoration-2 underline-offset-8";

export function Header() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    return (
        <MotionConfig reducedMotion="user">
            <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
                <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-6">
                    <div className="flex items-center">
                        <nav aria-label="Main" className="hidden gap-6 text-xs uppercase tracking-wide md:flex">
                            {links.map((l) => (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    aria-current={isActive(pathname, l.href) ? "page" : undefined}
                                    className={`transition-colors hover:text-accent ${isActive(pathname, l.href) ? activeClass : ""}`}
                                >
                                    {l.label}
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
                            {open ? "Close" : "Menu"}
                        </button>
                    </div>

                    <Link href="/" onClick={() => setOpen(false)} className="font-display text-2xl uppercase md:text-3xl">
                        Northline
                    </Link>

                    <div className="flex items-center justify-end gap-5">
                        <AccountLink />
                        <CartLink />
                    </div>
                </div>

                <AnimatePresence initial={false}>
                    {open && (
                        <motion.nav
                            id="mobile-nav"
                            aria-label="Mobile"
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
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </header>
        </MotionConfig>
    );
}

// "use client";
//
// import Link from "next/link";
// import { useState } from "react";
// import { AnimatePresence, MotionConfig, motion } from "framer-motion";
// import { AccountLink } from "./account-link";
// import { CartLink } from "./cart-link";
//
// const links = [
//     { href: "/products", label: "Shop" },
//     { href: "/products?category=running", label: "Running" },
//     { href: "/products?category=lifestyle", label: "Lifestyle" },
//     { href: "/#route", label: "Route" },
// ];
//
// export function Header() {
//     const [open, setOpen] = useState(false);
//
//     return (
//         <MotionConfig reducedMotion="user">
//             <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
//                 <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-6">
//                     <div className="flex items-center">
//                         <nav aria-label="Main" className="hidden gap-6 text-xs uppercase tracking-wide md:flex">
//                             {links.map((l) => (
//                                 <Link key={l.href} href={l.href} className="transition-colors hover:text-accent">
//                                     {l.label}
//                                 </Link>
//                             ))}
//                         </nav>
//                         <button
//                             type="button"
//                             className="text-sm md:hidden"
//                             aria-expanded={open}
//                             aria-controls="mobile-nav"
//                             onClick={() => setOpen((o) => !o)}
//                         >
//                             {open ? "Close" : "Menu"}
//                         </button>
//                     </div>
//
//                     <Link href="/" onClick={() => setOpen(false)} className="font-display text-2xl uppercase md:text-3xl">
//                         Northline
//                     </Link>
//
//                     <div className="flex items-center justify-end gap-5">
//                         <AccountLink />
//                         <CartLink />
//                     </div>
//                 </div>
//
//                 <AnimatePresence initial={false}>
//                     {open && (
//                         <motion.nav
//                             id="mobile-nav"
//                             aria-label="Mobile"
//                             className="overflow-hidden border-t border-line md:hidden"
//                             initial={{ height: 0, opacity: 0 }}
//                             animate={{ height: "auto", opacity: 1 }}
//                             exit={{ height: 0, opacity: 0 }}
//                             transition={{ duration: 0.25 }}
//                         >
//                             <ul className="mx-auto max-w-7xl px-6 py-4">
//                                 {links.map((l) => (
//                                     <li key={l.href}>
//                                         <Link
//                                             href={l.href}
//                                             onClick={() => setOpen(false)}
//                                             className="block py-3 font-display text-4xl uppercase"
//                                         >
//                                             {l.label}
//                                         </Link>
//                                     </li>
//                                 ))}
//                             </ul>
//                         </motion.nav>
//                     )}
//                 </AnimatePresence>
//             </header>
//         </MotionConfig>
//     );
// }