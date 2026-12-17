import { lang } from "next/root-params";
import { DEFAULT_LOCALE, hasLocale, type Locale } from "./config";
import { dictionaries } from "./dictionaries";

/** Current locale in any Server Component (reads the [lang] root param). */
export async function getLocale(): Promise<Locale> {
    const value = await lang();
    return value && hasLocale(value) ? value : DEFAULT_LOCALE;
}

export async function getDict() {
    const locale = await getLocale();
    return { locale, dict: dictionaries[locale] };
}
