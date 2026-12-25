"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { optionsTotal } from "@/server/modules/products/options";

type Value = {
    available: string[];
    selected: string[];
    toggle: (key: string) => void;
    unitCents: number;
};

const Ctx = createContext<Value | null>(null);

// Shares the chosen extras between the price, the size picker and the route strip
export function OptionsProvider({
    basePriceCents,
    available,
    children,
}: {
    basePriceCents: number;
    available: string[];
    children: ReactNode;
}) {
    const [selected, setSelected] = useState<string[]>([]);
    const toggle = (key: string) =>
        setSelected((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));

    return (
        <Ctx.Provider value={{ available, selected, toggle, unitCents: basePriceCents + optionsTotal(selected) }}>
            {children}
        </Ctx.Provider>
    );
}

export function useProductOptions(): Value | null {
    return useContext(Ctx);
}
