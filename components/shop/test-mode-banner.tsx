import { getDict } from "@/i18n/server";
import { CopyCardButton } from "./copy-card-button";

export async function TestModeBanner() {
    const { locale, dict } = await getDict();

    return (
        <div className="border-b border-line bg-paper-2 text-sm">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2">
                <p className="text-muted">
                    <span className="text-ink">{dict.banner.label}</span> {dict.banner.text}{" "}
                    <span className="font-mono text-ink">4242 4242 4242 4242</span>, {dict.banner.text2}
                </p>
                <div className="flex items-center gap-4">
                    <CopyCardButton />
                    <form method="post" action="/api/demo-checkout">
                        <input type="hidden" name="locale" value={locale} />
                        <button
                            type="submit"
                            className="bg-ink px-4 py-1.5 text-paper transition-colors hover:bg-accent hover:text-ink"
                        >
                            {dict.banner.tryPurchase}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
