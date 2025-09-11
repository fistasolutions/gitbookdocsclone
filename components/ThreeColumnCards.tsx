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
        <div className="mx-auto max-w-5xl px-6 py-12 grid grid-cols-1 md:grid-cols-3">
            {features.map((feature, idx) => (
                <div
                    key={idx}
                    className={`
                        relative flex flex-col h-[460px] p-6 border border-white/10 overflow-hidden shadow-md
                        ${idx === 0 ? 'rounded-[10px] md:rounded-l-[10px] md:rounded-r-none' : ''}
                        ${idx === 1 ? 'rounded-[10px] md:rounded-none md:-ml-[1px]' : ''}
                        ${idx === 2 ? 'rounded-[10px] md:rounded-r-[10px] md:rounded-l-none md:-ml-[1px]' : ''}
                        ${idx > 0 ? 'mt-4 md:mt-0' : ''}
                    `}
                >
                    {/* Background Image - Fixed z-index */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={feature.background}
                            alt={feature.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* Gradient overlay - Added gradient background */}
                    <div className="absolute inset-0 z-[1]" />

                    {/* Foreground content */}
                    <div className="relative z-10 flex flex-col h-full">
                        {/* GIF Icon - Fixed positioning */}
                        <div className="mb-25">
                            <Image
                                src={feature.icon}
                                alt={feature.iconAlt}
                                width={48}
                                height={48}
                                className="rounded-md"
                            />
                        </div>

                        {/* Content wrapper with flex-grow */}
                        <div className="flex flex-col flex-grow">
                            {/* Heading */}
                            <h3 className="text-xl whitespace-pre-line font-semibold text-white mb-4">
                                {feature.title}
                            </h3>

                            {/* Paragraph */}
                            <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-line mb-6 flex-grow">
                                {feature.description}
                            </p>

                            {/* Button - Always at bottom */}
                            <button className="inline-flex items-center gap-2 self-start rounded-md bg-white/80 px-4 py-2 text-gray-900 font-medium hover:bg-white transition">
                                {feature.buttonText}
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}