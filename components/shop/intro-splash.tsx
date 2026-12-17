export function IntroSplash() {
    return (
        <div
            aria-hidden
            className="intro-overlay fixed inset-0 z-[100] flex items-center justify-center bg-paper"
        >
            <div className="px-6">
                <div className="intro-word font-display text-[clamp(2.5rem,11vw,9rem)] uppercase leading-none text-ink">
                    Northline
                </div>
                <div className="intro-line mt-3 h-1 w-full bg-accent" />
            </div>
        </div>
    );
}
