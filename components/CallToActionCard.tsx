import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import { url } from "inspector";
import LogoCarousel from "./LogoCarousel";

type CompanyLogo = {
    src: string;
    alt: string;
    width?: number;
    height?: number;
};

type CallToActionCardProps = {
    logo: string;
    logoAlt: string;
    heading: string;
    description: string;
    demoButtonText: string;
    ctaButtonText: string;
    companyLogos: CompanyLogo[];
};

export default function CallToActionCard({
    logo,
    logoAlt,
    heading,
    description,
    demoButtonText,
    ctaButtonText,
    companyLogos,
}: CallToActionCardProps) {
    return (
        <div className="relative bg-gray-900 py-16">

            {/* Background pattern */}
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gray-800/50 flex items-center justify-center">
                <div className="flex space-x-8 opacity-30">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="w-8 h-6 border border-gray-600 rounded-sm" />
                    ))}
                </div>
            </div>

            <div className="relative z-10 mx-auto max-w-5xl rounded-2xl" style={{ "background": "url(/bg-gradient.svg)" }}>
                {/* Main Card */}
                <div className="rounded-2xl p-6 text-center">
                    {/* Center Logo */}
                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 border-2 rounded-lg flex items-center justify-center">
                            <Image
                                src={logo}
                                alt={logoAlt}
                                width={32}
                                height={32}
                                className="text-black"
                            />
                        </div>
                    </div>

                    {/* Heading */}
                    <h2 className="text-4xl font-bold text-black mb-4">
                        {heading}
                    </h2>

                    {/* Paragraph */}
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        {description}
                    </p>

                    {/* Two Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                        {/* Demo Button */}
                        <button className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg text-black font-medium hover:bg-gray-50 transition-colors">
                            <FileText className="w-4 h-4" />
                            {demoButtonText}
                        </button>

                        {/* CTA Button */}
                        <button className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors">
                            {ctaButtonText}
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Company Logos Row */}
                    <div className="flex flex-wrap justify-center items-center gap-10">
                        {companyLogos.map((company, index) => (
                            <div key={index} className="flex items-center justify-center">
                                <Image
                                    src={company.src}
                                    alt={company.alt}
                                    width={company.width || 90}
                                    height={company.height || 40}
                                    className=""
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <p className="text-center mt-7 text-white text-lg font-medium mx-auto max-w-7xl px-6 py-2">
                Trusted by leading technical product teams
            </p>
            <LogoCarousel />
        </div>

    );
}
