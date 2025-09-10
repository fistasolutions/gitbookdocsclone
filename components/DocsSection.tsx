import Card from "@/components/Card";

export default function DocsSection() {
    return (
        <section className="mx-auto max-w-7xl px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Card 1 */}
            <Card
                logo="/7-Boxlang.svg"
                logoAlt="BoxLang Logo"
                description="BoxLang is a modern dynamic JVM language that can be deployed on multiple runtimes: operating system (Windows/Mac/*nix/Embedded), web server, lambda, iOS, android, web assembly, and more."
                buttonText="View the docs"
                preview="/Boxlang-img.png"
                previewAlt="BoxLang Docs"
            />

            {/* Card 2 */}
            <Card
                logo="/6-snyk.svg"
                logoAlt="Snyk Logo"
                description="Snyk helps developers secure apps with dependency scanning, container security, and automated code analysis."
                buttonText="Snyk Docs"
                preview="/Sync-img.png"
                previewAlt="Snyk Docs"
            />
            <Card
                logo="/5-whereBy.svg"
                logoAlt="BoxLang Logo"
                description="BoxLang is a modern dynamic JVM language that can be deployed across runtimes: Windows, Mac, Linux, Embedded, iOS, WebAssembly, and more."
                buttonText="Whereby docs"
                preview="/whereBy-img.png"
                previewAlt="BoxLang Docs"
            />

            {/* Card 4 */}
            <Card
                logo="/2-rason.svg"
                logoAlt="Snyk Logo"
                description="Snyk helps developers secure apps with dependency scanning, container security, and automated code analysis."
                buttonText="Rayon docs"
                preview="/Rayon-img.png"
                previewAlt="Snyk Docs"
            />
            <Card
                logo="/4-fleunt.svg"
                logoAlt="BoxLang Logo"
                description="BoxLang is a modern dynamic JVM language that can be deployed across runtimes: Windows, Mac, Linux, Embedded, iOS, WebAssembly, and more."
                buttonText="Fluent Bit docs"
                preview="/Fluent-img.jpg"
                previewAlt="BoxLang Docs"
            />

            {/* Card 6 */}
            <Card
                logo="/3-NordVPN.svg"
                logoAlt="Snyk Logo"
                description="Snyk helps developers secure apps with dependency scanning, container security, and automated code analysis."
                buttonText="Nord VPN docs"
                preview="/NordVPN-img.png"
                previewAlt="Snyk Docs"
            />
        </section>
    );
}
