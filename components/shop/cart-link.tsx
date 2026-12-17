"use client";

import Link from "@/i18n/link";
import { useDict } from "@/i18n/locale-provider";
import { motion, useReducedMotion } from "framer-motion";
import { useCart } from "@/components/cart/use-cart";

export function CartLink() {
    const dict = useDict();
    const { count } = useCart();
    const reduce = useReducedMotion();

    return (
        <Link href="/cart" className="text-sm transition-colors hover:text-accent">
            {dict.nav.cart} (
            <motion.span
                key={count}
                className="inline-block"
                initial={reduce ? false : { y: -6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
            >
                {count}
            </motion.span>
            )
        </Link>
    );
}