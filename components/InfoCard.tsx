import Image from "next/image";

type Feature = {
    icon: string;
    iconAlt: string;
    title: string;
    description: string;
};

type CardProps = {
    image: string;
    imageAlt: string;
    heading: string;
    description: string;
    features: Feature[];
};

export default function InfoCard({
    image,
    imageAlt,
    heading,
    description,
    features,
}: CardProps) {
    return (
        <div className="mx-auto max-w-7xl rounded-2xl bg-white/3 backdrop-blur-md shadow-lg ring-1 ring-white/10 overflow-hidden p-8 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left Column */}
                <div className="flex flex-col items-start space-y-6">
                    <Image
                        src={image}
                        alt={imageAlt}
                        width={300}
                        height={300}
                        className="rounded-md w-full h-full"
                    />
                    <h2 className="text-2xl font-semibold text-white">{heading}</h2>
                    <p className="text-gray-300 leading-relaxed">{description}</p>
                </div>

                {/* Right Column */}
                <div className="flex flex-col space-y-8">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="flex items-start  space-x-4 bg-white/5 rounded-lg p-5 hover:bg-white/3 transition"
                        >
                            {/* Gif/Icon */}
                            <Image
                                src={feature.icon}
                                alt={feature.iconAlt}
                                width={48}
                                height={48}
                                className="rounded-md"
                            />

                            {/* Content */}
                            <div>
                                <h3 className="text-lg font-semibold text-white">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-300 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}