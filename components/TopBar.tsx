import Link from "next/link";

type TopBarProps = {
    message?: string;
    linkText?: string;
    href?: string;
    className?: string;
};

export default function TopBar({
    message = "Explore our adaptive content demo site and test GitBook Assistant’s powerful features",
    linkText = "Visit the demo site",
    href = "#",
    className = "",
}: TopBarProps) {
    return (
        <div
            className={[
                "w-full text-white sticky top-0 z-40",
                className,
            ].join(" ")}
            style={{
                background:
                    "radial-gradient(47% 572% at 102.9% 128.8%, rgb(157, 212, 255) 0%, rgb(255, 124, 203) 36%, rgb(157, 84, 190) 100%)",
                opacity: 1,
            }}
        >
            <div className="mx-auto max-w-7xl px-4">
                <div className="flex h-10 items-center justify-center gap-3 text-sm">
                    {/* Gradient orb */}
                    <img src="/topbar-logo.webp" alt="GitBook Logo"
                        className="h-5 w-auto"
                    />
                    <span className="text-white/95">
                        <span className="hidden sm:inline" style={{ "font": "14px" }}>{message} </span>
                        <Link
                            href={href}
                            className="underline underline-offset-2 decoration-white/60 hover:decoration-white font-medium"
                        >
                            {linkText}
                        </Link>
                    </span>
                </div>
            </div>
        </div>
    );
}
