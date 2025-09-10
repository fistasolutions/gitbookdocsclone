import Image from "next/image";
import { ArrowRight } from "lucide-react";

type FeatureCardProps = {
    background: string;
    icon: string;
    iconAlt: string;
    title: string;
    description: string;
    buttonText: string;
};

type CardGridProps = {
    features: FeatureCardProps[];
};

export default function ThreeColumnCards({ features }: CardGridProps) {
    return (
        <div className="mx-auto max-w-7xl px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
                <div
                    key={idx}
                    className="relative flex flex-col justify-end p-6 border border-white/20 rounded-[10px] overflow-hidden shadow-md"
                >
                    {/* Background Image */}
                    <Image
                        src={feature.background}
                        alt={feature.title}
                        fill
                        className="absolute inset-0 object-cover"
                    />

                    {/* Gradient overlay so text is readable */}
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

                    {/* Foreground content */}
                    <div className="relative z-10 flex flex-col space-y-4">
                        {/* GIF Icon */}
                        <Image
                            src={feature.icon}
                            alt={feature.iconAlt}
                            width={48}
                            height={48}
                            className="rounded-md"
                        />

                        {/* Heading */}
                        <h3 className="text-xl font-semibold text-white">
                            {feature.title}
                        </h3>

                        {/* Paragraph */}
                        <p className="text-sm text-gray-200 leading-relaxed">
                            {feature.description}
                        </p>

                        {/* Button */}
                        <button className="inline-flex items-center gap-2 self-start rounded-md bg-white/80 px-4 py-2 text-gray-900 font-medium hover:bg-white transition">
                            {feature.buttonText}
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}