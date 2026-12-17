"use client";

import { createContext, useContext } from "react";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries";

type Value = { locale: Locale; dict: Dictionary };
const LocaleContext = createContext<Value | null>(null);

export function LocaleProvider({ locale, dict, children }: Value & { children: React.ReactNode }) {
    return <LocaleContext.Provider value={{ locale, dict }}>{children}</LocaleContext.Provider>;
}

function useLocaleContext(): Value {
    const ctx = useContext(LocaleContext);
    if (!ctx) throw new Error("LocaleProvider is missing");
    return ctx;
}

export const useLocale = () => useLocaleContext().locale;
export const useDict = () => useLocaleContext().dict;
