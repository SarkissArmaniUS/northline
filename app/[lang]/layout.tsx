import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, LOCALES, OG_LOCALE } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { LocaleProvider } from "@/i18n/locale-provider";
import "../globals.css";

const interTight = Inter_Tight({
    variable: "--font-inter-tight",
    subsets: ["latin"],
});

export const dynamicParams = false;

export function generateStaticParams() {
    return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};

    return {
        metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
        title: { default: "Northline", template: "%s | Northline" },
        description: dictionaries[lang].site.description,
        openGraph: { siteName: "Northline", type: "website", locale: OG_LOCALE[lang] },
    };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();

    return (
        <html lang={lang} className={`${interTight.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col">
                <LocaleProvider locale={lang} dict={dictionaries[lang]}>
                    {children}
                </LocaleProvider>
            </body>
        </html>
    );
}
