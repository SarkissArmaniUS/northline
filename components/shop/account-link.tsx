"use client";

import Link from "@/i18n/link";
import { useDict } from "@/i18n/locale-provider";
import { authClient } from "@/components/auth/auth-client";

export function AccountLink() {
    const dict = useDict();
    const { data: session, isPending } = authClient.useSession();
    if (isPending) return <span className="inline-block w-14" aria-hidden />;

    return (
        <Link
            href={session ? "/account" : "/login"}
            className="text-sm text-muted transition-colors hover:text-ink"
        >
            {session ? dict.nav.account : dict.nav.signIn}
        </Link>
    );
}