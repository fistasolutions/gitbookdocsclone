import Image from "next/image";
import { ArrowRight } from "lucide-react";

type DocsCardProps = {
    logo: string;
    logoAlt: string;
    description: string;
    buttonText: string;
    preview: string;
    previewAlt: string;
};

export default function DocsCard({
    logo,
    logoAlt,
    description,
    buttonText,
    preview,
    previewAlt,
}: DocsCardProps) {
    return (
        <div className="rounded-2xl bg-white/5 backdrop-blur-md shadow-xl ring-1 ring-white/10 overflow-hidden transition hover:scale-[1.01] duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 md:p-12">
                {/* Left Column */}
                <div className="flex flex-col justify-between space-y-6">
                    {/* Logo */}
                    <Image
                        src={logo}
                        alt={logoAlt}
                        width={150}
                        height={40}
                        className="h-auto w-auto"
                    />

                    {/* Paragraph */}
                    <p className="text-base text-gray-300 leading-relaxed">
                        {description}
                    </p>

                    {/* Button */}
                    <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-100 px-6 py-3 text-gray-900 font-medium hover:bg-gray-200 transition">
                        {buttonText}
                        <ArrowRight className="h-4 w-4" />
                    </button>
                </div>

                {/* Right Column */}
                <div className="flex items-center justify-center">
                    <Image
                        src={preview}
                        alt={previewAlt}
                        width={500}
                        height={350}
                        className="rounded-lg object-cover w-full h-full"
                    />
                </div>
            </div>
        </div>
    );
}
