import { Header } from "@/components/shop/header";
import { Footer } from "@/components/shop/footer";
import { IntroSplash } from "@/components/shop/intro-splash";
import { TestModeBanner } from "@/components/shop/test-mode-banner";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <IntroSplash />
            <TestModeBanner />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </>
    );
}