"use client";

import { useRouter } from "next/navigation";
import { authClient } from "./auth-client";
import { useDict } from "@/i18n/locale-provider";
import { localizePath } from "@/i18n/config";
import { useLocale } from "@/i18n/locale-provider";

export function SignOutButton() {
    const router = useRouter();
    const dict = useDict();
    const locale = useLocale();
    return (
        <button
            type="button"
            onClick={async () => {
                await authClient.signOut();
                router.push(localizePath(locale, "/"));
                router.refresh();
            }}
            className="text-sm text-muted underline underline-offset-4 hover:text-accent"
        >
            {dict.auth.signOut}
        </button>
    );
}